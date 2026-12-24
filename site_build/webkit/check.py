#!/usr/bin/env python3
"""Safari と同じ系統のエンジン（WebKitGTK）で、スマホの幅の見え方と改行を確かめる。

  準備（1回だけ）: apt-get install -y webkit2gtk-driver xvfb
  python3 check.py shots <ページ,…> [幅] [高さ]   上から下まで撮る → qa/webkit/<ページ>_<番号>.jpg（1枚に4画面）
  python3 check.py lines <ページ,…> [幅,…]        改行の点検（行の頭の「。」、最後の行が1〜3文字、カタカナの途中）
  ページ: index dealer clinic ec moving recruit top car tool inquiry
"""
import base64, json, os, subprocess, sys, time, urllib.error, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'qa', 'webkit'); os.makedirs(OUT, exist_ok=True)
WD, SV, DP = 4466, 4470, ':77'
PAGE = {'index': '/samples/', 'top': '/', 'check': '/check/', 'car': '/lp/car/', 'tool': '/tool/', 'inquiry': '/inquiry/'}


def rq(m, path, body=None):
    r = urllib.request.Request(f'http://127.0.0.1:{WD}{path}', method=m, data=json.dumps(body or {}).encode() if m == 'POST' else None, headers={'content-type': 'application/json'})
    try:
        return json.loads(urllib.request.urlopen(r, timeout=180).read())['value']
    except urllib.error.HTTPError as e:
        raise SystemExit('エラー ' + e.read().decode()[:500])


class WebKit:
    def __init__(self, w, h):
        env = {k: v for k, v in os.environ.items() if not k.lower().endswith('_proxy')}
        env.update(DISPLAY=DP, LIBGL_ALWAYS_SOFTWARE='1', WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1', GDK_BACKEND='x11', NO_AT_BRIDGE='1')
        q = dict(stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); self.p = [subprocess.Popen(['Xvfb', DP, '-screen', '0', '2200x1400x24', '+extension', 'GLX'], **q), subprocess.Popen(['node', os.path.join(HERE, 'serve.js'), str(SV)], **q)]
        time.sleep(1.2); self.p.append(subprocess.Popen(['WebKitWebDriver', f'--port={WD}'], env=env, **q)); time.sleep(1.2)
        mb = next(p for p in ['/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', '/usr/lib/x86_64-linux-gnu/webkitgtk-6.0/MiniBrowser'] if os.path.exists(p))
        v = rq('POST', '/session', {'capabilities': {'alwaysMatch': {'webkitgtk:browserOptions': {'binary': mb, 'args': ['--automation']}}}}); self.id = v['sessionId']; self.ver = v['capabilities'].get('browserVersion'); rq('POST', f'/session/{self.id}/window/rect', {'x': 0, 'y': 0, 'width': w, 'height': h})

    def go(self, u): rq('POST', f'/session/{self.id}/url', {'url': u})
    def js(self, c, *a): return rq('POST', f'/session/{self.id}/execute/sync', {'script': c, 'args': list(a)})
    def shot(self, f): open(f, 'wb').write(base64.b64decode(rq('GET', f'/session/{self.id}/screenshot')))

    def end(self):
        try: rq('DELETE', f'/session/{self.id}')
        except BaseException: pass
        for p in reversed(self.p): p.terminate()


def frames(w, page, ws, h=664):
    w.go('about:blank'); w.go(f'http://127.0.0.1:{SV}/__m?u={PAGE.get(page, f"/samples/{page}/")}?t=1&w={",".join(map(str, ws))}&h={h}'); time.sleep(5 + len(ws) * 0.7)


def shots(pages, W, H):
    from PIL import Image
    N = 4; w = WebKit(W * N + 10 * (N - 1), H + 60)
    try:
        for g in pages:
            frames(w, g, [W] * N, H); T, sw, er = w.js('const c=document.querySelector("iframe").contentWindow,d=c.document.documentElement;return [d.scrollHeight,d.scrollWidth,c.__E]'); print(f'{g}  高さ{T}  幅{sw}/{W}  {er or ""}', flush=True); ys = list(range(0, max(1, T - H + 1), H - 130)) + [T - H]
            for k in range(0, len(ys), N):
                part = ys[k:k + N]; w.js('const y=arguments[0];document.querySelectorAll("iframe").forEach((e,i)=>{if(y[i]!==undefined)e.contentWindow.scrollTo(0,y[i])})', part); time.sleep(1.1)
                for sim in ('s.simulate(1.8)', 's.render()'):
                    w.js('document.querySelectorAll("iframe").forEach((e)=>{for(const s of e.contentWindow.__lp3dStages||[]){const r=s.canvas.getBoundingClientRect();if(r.bottom>0&&r.top<e.contentWindow.innerHeight)try{' + sim + '}catch(x){}}for(const a of e.contentDocument.getAnimations())try{if(a.effect.getComputedTiming().endTime<5000)a.finish()}catch(x){}})'); time.sleep(.3)
                f = os.path.join(OUT, f'{g}_{k // N}.png'); w.shot(f); Image.open(f).convert('RGB').crop((0, 0, W * len(part) + 10 * (len(part) - 1), H)).save(f.replace('.png', '.jpg'), quality=84); os.unlink(f)
    finally: w.end()


def lines(pages, ws):
    src = open(os.path.join(HERE, '..', 'phone.js'), encoding='utf-8').read(); i = src.index('function lines() {'); fn = src[i:src.index("srv.listen(0, '127.0.0.1'", i)]; w = WebKit(sum(ws) + 10 * len(ws), 760)
    try:
        for g in pages:
            frames(w, g, ws)
            for k, W in enumerate(ws):
                r, sw = w.js('const c=document.querySelectorAll("iframe")[arguments[1]].contentWindow;return [c.eval("("+arguments[0]+")()"),c.document.documentElement.scrollWidth]', fn, k); print(f'== {g} {W}  {len(r)}' + ('' if sw <= W else f'  横にはみ出し {sw}')); [print('   ' + x[:170]) for x in r]
            sys.stdout.flush()
    finally: w.end()


if __name__ == '__main__':
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    pg = sys.argv[2].split(',')
    if sys.argv[1] == 'shots': shots(pg, int(sys.argv[3]) if len(sys.argv) > 3 else 390, int(sys.argv[4]) if len(sys.argv) > 4 else 664)
    else: lines(pg, [int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else '390,360').split(',')])

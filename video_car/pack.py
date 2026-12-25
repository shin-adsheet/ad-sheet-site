# ページに置く形にする（軽くして、番号をつけて、carlp/assets/ へ）： python3 pack.py [仮]
#   先に stills.py・ad.py・all.sh で out/ と out/page/ を作っておく。動画がまだない所は、「仮」をつけると絵1枚の動画で代用する
import os, sys, subprocess
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/out/page/'; W = O + 'web/'; os.makedirs(W, exist_ok=True); tmp = '仮' in sys.argv; put = []
def img(n, src, size=None, q=84):
    i = Image.open(src); i = i.convert('RGBA' if i.mode in ('RGBA', 'LA', 'P') else 'RGB')
    if size: i = i.resize(size, Image.LANCZOS)
    f = W + n + '.webp'; i.save(f, quality=q, method=6); put.extend([n, f])
def vid(n, src, still, size, crf, rate):
    f = W + n + '.mp4'; vf = f'scale={size[0]}:{size[1]}:flags=lanczos,format=yuv420p'; v = ['-c:v', 'libx264', '-preset', 'medium', '-crf', str(crf), '-maxrate', rate, '-bufsize', '3000k', '-g', '60', '-profile:v', 'high', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', '-an', f]
    if os.path.exists(src): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-vf', vf] + v, check=True)
    elif tmp: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '30', '-i', still, '-vf', vf + ',loop=-1:1,trim=duration=2'] + v, check=True)
    else: raise SystemExit('ない：' + src)
    put.extend([n, f])
for n in ('i1', 'i2', 'i3'): img(n, O + n + '.png', q=82)
img('seat', O + 'seat.png', q=88); img('end_s', O + 'end_s.png', q=82); img('end_p', O + 'end_p.png', q=80); img('side', D + '/../samples/dealer/assets/side.webp', (280, 118), 90); put.extend(['pit', D + '/../carlp/assets/pit.webp'])
vid('hero', O + 'hero_src.mp4', O + 'hero.png', (960, 800), 24, '1100k'); img('hero_po', O + 'hero.png', q=82); vid('hero_pc', O + 'hero_pc_src.mp4', O + 'hero_pc.png', (1440, 702), 25, '1500k'); img('hero_pc_po', O + 'hero_pc.png', (1440, 702), 80)
for k, s in (('v', (432, 768)), ('s', (560, 560)), ('h', (720, 404))): vid('ad_' + k, O + f'ad_{k}_src.mp4', O + f'ad_{k}.png', s, 25, '900k'); img(f'ad_{k}_po', O + f'ad_{k}.png', s, 82)
m = D + '/out/web.mp4'; put.extend(['movie', m if os.path.exists(m) else W + 'hero.mp4']); img('movie_po', D + '/out/poster.jpg', (864, 1080), 82) if os.path.exists(D + '/out/poster.jpg') else img('movie_po', O + 'hero.png', (864, 1080))
subprocess.run([sys.executable, D + '/../carlp/parts/put.py'] + put + ['js3d', D + '/../lp3d/dist/carlp3d.js'], check=True)

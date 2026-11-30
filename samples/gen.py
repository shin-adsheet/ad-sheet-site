# Main.src.html の __B_key__ を /_blob/<id> に置き換えて Main.dc.html を作る
import json, re, sys, os
for slug in sys.argv[1:]:
    d=f'/home/claude/work/samples/{slug}'
    bl=json.load(open(f'{d}/blobs.json')) if os.path.exists(f'{d}/blobs.json') else {}
    s=open(f'{d}/project/Main.src.html',encoding='utf-8').read()
    out=re.sub(r'__B_([a-zA-Z0-9_]+?)__',lambda m:'/_blob/'+bl[m.group(1)][0],s)
    assert '__B_' not in out
    open(f'{d}/project/Main.dc.html','w',encoding='utf-8').write(out)
    print('gen',slug,len(out))

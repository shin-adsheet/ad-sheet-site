#!/usr/bin/env python3
"""画像を読む部品（ort・det・rec を gzip したもの）を、1つの .wasm の中にまとめる。
.wasm の「カスタムセクション」に入れるので、WebAssembly.Module.customSections で取り出せる。
  python3 ocr_pack.py ort.gz det.gz rec.gz parts.wasm"""
import sys
def leb(n):
    o = b''
    while True:
        b = n & 127; n >>= 7; o += bytes([b | (128 if n else 0)])
        if not n: return o
out = b'\0asm\1\0\0\0'
for name, path in zip(('ort', 'det', 'rec'), sys.argv[1:4]):
    body = leb(len(name)) + name.encode() + open(path, 'rb').read(); out += b'\0' + leb(len(body)) + body
open(sys.argv[4], 'wb').write(out); print(len(out), 'bytes')

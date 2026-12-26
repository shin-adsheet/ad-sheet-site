/* 入れたファイルを読む部分。Excel（.xlsx）、ZIP、CSV、テキストを、このページの中だけで開く */
const Files = (() => {
  const u16 = (v, i) => v.getUint16(i, true), u32 = (v, i) => v.getUint32(i, true);
  const inflate = async (u, how) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream(how))).arrayBuffer());

  /* ZIP の中のファイルを、名前つきで取り出す（Excel も中身は ZIP） */
  async function unzip(buf, want) {
    const v = new DataView(buf), n = v.byteLength; let e = -1;
    for (let i = n - 22; i >= 0 && i > n - 66000; i--) if (u32(v, i) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('zip');
    let p = u32(v, e + 16); const count = u16(v, e + 10), out = {};
    for (let k = 0; k < count && u32(v, p) === 0x02014b50; k++) {
      const flag = u16(v, p + 8), how = u16(v, p + 10), size = u32(v, p + 20), nl = u16(v, p + 28), xl = u16(v, p + 30), cl = u16(v, p + 32), at = u32(v, p + 42);
      const raw = new Uint8Array(buf, p + 46, nl), name = flag & 0x800 ? new TextDecoder().decode(raw) : decode(raw);
      if (!name.endsWith('/') && want(name)) {
        if (flag & 1) throw new Error('lock');
        const s = at + 30 + u16(v, at + 26) + u16(v, at + 28), body = new Uint8Array(buf, s, size);
        out[name] = how === 8 ? await inflate(body, 'deflate-raw') : body.slice();
      }
      p += 46 + nl + xl + cl;
    }
    return out;
  }

  /* 文字の種類（UTF-8、UTF-16、Shift_JIS）を見分けて文字に直す */
  function decode(u) {
    if (u[0] === 0xff && u[1] === 0xfe) return new TextDecoder('utf-16le').decode(u);
    if (u[0] === 0xfe && u[1] === 0xff) return new TextDecoder('utf-16be').decode(u);
    if (u.length > 8 && u[1] === 0 && u[3] === 0 && u[5] === 0) return new TextDecoder('utf-16le').decode(u);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(u); } catch { return new TextDecoder('shift_jis').decode(u); }
  }

  const DATE_ID = n => (n >= 14 && n <= 22) || (n >= 27 && n <= 36) || (n >= 50 && n <= 58);
  const serial = (n, d1904) => { const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n + (d1904 ? 1462 : 0)) * 86400000); return `${d.getUTCFullYear()}/${d.getUTCMonth() + 1}/${d.getUTCDate()}`; };

  /* Excel を [{name, rows}] にする。隠れているシートは読まない */
  async function xlsx(buf) {
    const z = await unzip(buf, n => /^xl\/(?:workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|styles\.xml|worksheets\/[^/]+\.xml)$/i.test(n));
    const xml = n => { const u = z[n]; return u && new DOMParser().parseFromString(new TextDecoder().decode(u), 'application/xml'); };
    const all = (e, t) => (e ? [...e.getElementsByTagNameNS('*', t)] : []), wb = xml('xl/workbook.xml');
    if (!wb) throw new Error('xlsx');
    const text = e => all(e, 't').filter(t => { for (let p = t.parentNode; p && p !== e; p = p.parentNode) if (p.localName === 'rPh') return false; return true; }).map(t => t.textContent).join('');
    const strs = all(xml('xl/sharedStrings.xml'), 'si').map(text), st = xml('xl/styles.xml');
    const custom = {}; all(st, 'numFmt').forEach(f => { custom[f.getAttribute('numFmtId')] = f.getAttribute('formatCode') || ''; });
    const isDate = all(all(st, 'cellXfs')[0], 'xf').map(x => { const id = +x.getAttribute('numFmtId'), c = custom[id]; return c != null ? /[yd年日]|m+\/|\/m/i.test(c.replace(/\[[^\]]*\]|"[^"]*"|\\./g, m => (/["年月日]/.test(m) ? m.replace(/[^年月日]/g, '') : ''))) : DATE_ID(id); });
    const d1904 = all(wb, 'workbookPr').some(p => /^(?:1|true)$/.test(p.getAttribute('date1904') || '')), rel = {};
    all(xml('xl/_rels/workbook.xml.rels'), 'Relationship').forEach(r => { rel[r.getAttribute('Id')] = r.getAttribute('Target').replace(/^\/?(?:xl\/)?/, 'xl/'); });
    const col = r => { let c = 0; for (const h of r) { const k = h.charCodeAt(0) - 64; if (k < 1 || k > 26) break; c = c * 26 + k; } return c - 1; };
    return all(wb, 'sheet').filter(s => !/hidden/i.test(s.getAttribute('state') || '')).map(s => {
      const id = s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id'), rows = [];
      all(xml(rel[id]), 'row').forEach(r => {
        const row = []; let at = 0;
        [...r.children].forEach(c => {
          if (c.localName !== 'c') return;
          const ref = c.getAttribute('r'), i = ref ? col(ref) : at, t = c.getAttribute('t'), v = all(c, 'v')[0], x = v ? v.textContent : ''; at = i + 1;
          row[i] = t === 's' ? strs[+x] || '' : t === 'inlineStr' ? text(c) : t === 'b' ? (x === '1' ? 'TRUE' : 'FALSE') : t === 'e' ? '' : t === 'd' ? x.slice(0, 10).replace(/-/g, '/') : !t || t === 'n' ? (x !== '' && isDate[+c.getAttribute('s')] ? serial(+x, d1904) : x) : x;
        });
        rows.push(Array.from(row, x => (x == null ? '' : x)));
      });
      return { name: s.getAttribute('name') || '', rows };
    }).filter(s => s.rows.some(r => r.some(c => c.trim())));
  }

  const IMG = /\.(?:png|jpe?g|webp|gif|bmp|avif|heic|heif)$/i, MOV = /\.(?:mp4|m4v|mov|webm)$/i, TXT = /\.(?:csv|tsv|txt)$/i;
  const type = f => (/^image\//.test(f.type) || IMG.test(f.name) ? 'pic' : /^video\//.test(f.type) || MOV.test(f.name) ? 'mov' : 'doc');

  /* ファイルを1つ開いて、[{name, text|rows|pic|mov}] にする */
  async function open(f, deep) {
    const base = f.name.split('/').pop();
    if (type(f) === 'pic') return [{ name: base, pic: f }];
    if (type(f) === 'mov') return [{ name: base, mov: f }];
    let buf = await f.arrayBuffer(), u = new Uint8Array(buf);
    if (u[0] === 0x1f && u[1] === 0x8b) { u = await inflate(u, 'gzip'); buf = u.buffer; }
    if (u[0] === 0x50 && u[1] === 0x4b) {
      let bad; const s = await xlsx(buf).catch(e => { bad = e; return null; });
      if (s) return s.map((x, i, a) => ({ name: a.length > 1 ? `${base}（${x.name}）` : base, rows: x.rows }));
      if (/lock/.test(bad && bad.message)) throw new Error('パスワードのかかったファイルは開けません。');
      if (deep) return [];
      const z = await unzip(buf, n => !/(?:^|\/)(?:__MACOSX|\.)/.test(n) && (IMG.test(n) || MOV.test(n) || TXT.test(n) || /\.xlsx$/i.test(n))).catch(e => { throw new Error(/lock/.test(e.message) ? 'パスワードのかかったZIPは開けません。' : 'このZIPは開けませんでした。'); });
      const out = []; for (const [n, b] of Object.entries(z)) out.push(...await open(new File([b], n.split('/').pop()), true));
      if (!out.length) throw new Error('CSV・Excel・画像・動画が、このZIPの中に見つかりませんでした。');
      return out;
    }
    if (u[0] === 0xd0 && u[1] === 0xcf) throw new Error('古い形式のExcel（.xls）か、パスワードのかかったExcelです。.xlsx か CSV で保存し直すと読めます。');
    if (u[0] === 0x25 && u[1] === 0x50 && u[2] === 0x44) throw new Error('PDFは読めません。広告の画面を画像で保存して入れてください。');
    const t = decode(u); if ((t.slice(0, 2000).match(/[\u0000-\u0008\ufffd]/g) || []).length > 8) throw new Error('読み方の分からないファイルです。CSV・Excel・画像・動画を入れてください。');
    return [{ name: base, text: t }];
  }
  return { open, xlsx, unzip, decode, type };
})();

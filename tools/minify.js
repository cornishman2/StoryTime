// V3.18: the published page's scripts are minified, so the engine is hard to read or borrow.
// Global names (functions the page's buttons call, and KIT_LITTLE between the two scripts) are kept.
const { minify } = require('terser'), fs = require('fs');
(async () => {
    const f = process.argv[2]; let h = fs.readFileSync(f, 'utf8'); const parts = []; let i = 0;
    const re = /<script>([\s\S]*?)<\/script>/g; let m, out = '', last = 0;
    while ((m = re.exec(h))) {
        const r = await minify(m[1], { toplevel: false, compress: { passes: 1 }, mangle: true, format: { comments: false, ascii_only: false } });
        out += h.slice(last, m.index) + '<script>' + r.code + '</script>'; last = re.lastIndex;
    }
    out += h.slice(last); fs.writeFileSync(f, out);
    console.log('minified', h.length, '->', out.length);
})().catch(e => { console.error('MINIFY FAILED', e); process.exit(1); });

// V3.18: the published page's scripts are minified, so the engine is hard to read or borrow.
// Global names (functions the page's buttons call, and KIT_LITTLE between the scripts) are kept.
// V4.240: story-1.js ... story-N.js are minified whole, one file at a time.
const { minify } = require('terser'), fs = require('fs');
const opts = { toplevel: false, compress: { passes: 1 }, mangle: true, format: { comments: false, ascii_only: false } };
(async () => {
    for (const f of process.argv.slice(2)) {
        let h = fs.readFileSync(f, 'utf8');
        if (f.endsWith('.js')) {
            const r = await minify(h, opts);
            fs.writeFileSync(f, r.code);
            console.log('minified', f, h.length, '->', r.code.length);
            continue;
        }
        const re = /<script>([\s\S]*?)<\/script>/g; let m, out = '', last = 0;
        while ((m = re.exec(h))) {
            const r = await minify(m[1], opts);
            out += h.slice(last, m.index) + '<script>' + r.code + '</script>'; last = re.lastIndex;
        }
        out += h.slice(last); fs.writeFileSync(f, out);
        console.log('minified', f, h.length, '->', out.length);
    }
})().catch(e => { console.error('MINIFY FAILED', e); process.exit(1); });

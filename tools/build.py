import sys, os, json, re
HERE=os.path.dirname(os.path.abspath(__file__)); S=lambda f: os.path.join(HERE,'src',f)
# put app_main.js into app.html (the old splice step)
a=open(S('app_main.js')).read(); h2=open(S('app.html')).read(); x=h2.index("<script>\n'use strict';"); y=h2.index("</script>",x)
h2=h2[:x]+"<script>\n"+a+h2[y:]; open(S('app.html'),'w').write(h2)
V=re.search(r"APP_VERSION = '([0-9.]+)'",a).group(1)
out=os.path.join(HERE,'out','current'); os.makedirs(out,exist_ok=True)
# V4.240: the story data lives in tools/src/kit/kit-1.js ... kit-N.js and is
# published as story-1.js ... story-N.js beside index.html, because the one
# big file outgrew what can be pushed to GitHub in a single piece. The page
# loads them in order before the engine; the service worker caches them all,
# so the app still works with no signal. The ?v= version keeps a phone from
# mixing this version's page with the last version's story files.
import glob
chunks=sorted(glob.glob(S('kit/kit-*.js')),key=lambda p:int(re.search(r'kit-(\d+)\.js$',p).group(1)))
assert chunks, 'no kit chunks in tools/src/kit/'
story_files=[]
for i,chunk in enumerate(chunks,1):
    name=f'story-{i}.js'; story_files.append(name)
    open(os.path.join(out,name),'w').write(open(chunk).read())
h=open(S('app.html')).read()
h=h.replace('/*VERSION*/',V).replace('/*CLASSICS*/',open(S('classics.js')).read())
assert f"APP_VERSION = '{V}'" in h and '/*VERSION*/' not in h
for name in story_files: assert f'{name}?v={V}' in h, name+' not loaded by app.html'
open(f'{out}/index.html','w').write(h)
# the readable copy, for us (not published): story data inlined, one file
dev=re.sub(r'<script src="story-\d+\.js\?v=[^"]*"></script>\n','',h)
dev=dev.replace('<script>\n', '<script>\n'+'\n'.join(open(c).read() for c in chunks)+'\n', 1)
open(f'{out}/index.dev.html','w').write(dev)
import subprocess
if not os.path.isdir(os.path.join(HERE,'node_modules','terser')): subprocess.run(['npm','install','--no-save','--silent','terser@5'],cwd=HERE,check=True)
subprocess.run(['node',os.path.join(HERE,'minify.js'),f'{out}/index.html']+[os.path.join(out,n) for n in story_files],check=True)   # V3.18: the published page and story files are minified
cache='storytime-cache-v'+V.replace('.','-')
files_js=', '.join(["'./'","'./index.html'"]+[f"'./{n}?v={V}'" for n in story_files]+["'./manifest.json'","'./icon-192.png'","'./icon-512.png'","'./icon-maskable-512.png'","'./privacy.html'"])
sw=f"""// Story Fairy service worker: keeps the app working with no signal.
const CACHE = '{cache}';
const FILES = [{files_js}];
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, {{cache:'reload'}}).then(r => {{ if (!r.ok) throw new Error(f); return c.put(f, r); }})))).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  if (e.request.mode === 'navigate') {{
    // Newest page when there's signal, the saved copy when there isn't.
    e.respondWith(fetch(e.request.url, {{cache:'reload'}}).then(r => {{ const c = r.clone(); caches.open(CACHE).then(x => x.put('./index.html', c)); return r; }}).catch(() => caches.match('./index.html')));
    return;
  }}
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
}});
"""
open(f'{out}/sw.js','w').write(sw)
import shutil; shutil.copy(os.path.join(HERE,'..','manifest.json'), f'{out}/manifest.json')   # V3.26: the manifest is kept at the top of the repository, ready for the Play Store
from PIL import Image, ImageDraw
def icon(n):
    s=n*4; im=Image.new('RGB',(s,s)); d=ImageDraw.Draw(im)
    for y in range(s):  # night-sky gradient
        t=y/s; d.line([(0,y),(s,y)],fill=(int(12+30*t),int(18+16*t),int(48+44*t)))
    import random; random.seed(3)
    for _ in range(26):
        x,y=random.randint(int(s*.12),int(s*.88)),random.randint(int(s*.12),int(s*.88)); r=random.choice([s//160,s//120,s//90])
        d.ellipse([x-r,y-r,x+r,y+r],fill=(255,244,214))
    import math
    def star(cx, cy, r, inner, pts_n, fill):   # a star: 5 points for the wand, 4 for the sparkles
        pts = [(cx + (r if i % 2 == 0 else r * inner) * math.cos(-math.pi / 2 + i * math.pi / pts_n), cy + (r if i % 2 == 0 else r * inner) * math.sin(-math.pi / 2 + i * math.pi / pts_n)) for i in range(pts_n * 2)]
        d.polygon(pts, fill=fill)
    # Story Fairy: a magic wand, with a golden star on the tip and a trail of sparkles
    x0, y0, x1, y1, w = s*.30, s*.76, s*.585, s*.445, s*.042
    ang = math.atan2(y1 - y0, x1 - x0); nx, ny = -math.sin(ang) * w / 2, math.cos(ang) * w / 2
    d.polygon([(x0+nx, y0+ny), (x1+nx, y1+ny), (x1-nx, y1-ny), (x0-nx, y0-ny)], fill=(250, 240, 222))
    d.ellipse([x0-w/2, y0-w/2, x0+w/2, y0+w/2], fill=(250, 240, 222))
    gx, gy = x0 + (x1-x0)*.12, y0 + (y1-y0)*.12   # a little gold band on the handle
    d.polygon([(gx+nx*1.25, gy+ny*1.25), (gx+(x1-x0)*.08+nx*1.25, gy+(y1-y0)*.08+ny*1.25), (gx+(x1-x0)*.08-nx*1.25, gy+(y1-y0)*.08-ny*1.25), (gx-nx*1.25, gy-ny*1.25)], fill=(255, 210, 122))
    star(s*.63, s*.395, s*.155, .45, 5, (255, 210, 122))      # the star on the tip
    star(s*.63, s*.405, s*.07, .45, 5, (255, 236, 170))       # its bright centre
    for (fx, fy, fr) in [(.40, .30, .05), (.27, .43, .034), (.50, .19, .036), (.80, .22, .03), (.79, .58, .028)]:
        star(s*fx, s*fy, s*fr, .28, 4, (255, 244, 214))       # sparkles
    for (fx, fy, fr) in [(.33, .36, .011), (.45, .245, .01), (.21, .52, .009), (.72, .16, .009)]:
        d.ellipse([s*fx-s*fr, s*fy-s*fr, s*fx+s*fr, s*fy+s*fr], fill=(255, 236, 170))
    im.resize((n,n),Image.LANCZOS).save(f'{out}/icon-{n}.png')
icon(192); icon(512)
print('built',out, len(h))

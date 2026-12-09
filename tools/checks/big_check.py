import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out','current')
from playwright.sync_api import sync_playwright
import http.server, threading, functools, json
srv=http.server.ThreadingHTTPServer(('127.0.0.1',9675),functools.partial(http.server.SimpleHTTPRequestHandler,directory=OUT))
srv.RequestHandlerClass.log_message=lambda *a:None
threading.Thread(target=srv.serve_forever,daemon=True).start()
res=[]
def ck(n,ok,info=''): res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ')+n, info if not ok else '')
KIDS=[{'id':'k1','name':'Frankie','pron':'she','pet':{'name':'Biscuit','kind':'puppy','pron':'he'},'limit':0,'powers':['strong','fly'],'worry':'dark','friends':[{'name':'Maisie','pron':'she'},{'name':'Flora','pron':'she'}]},
      {'id':'k2','name':'Flora','pron':'she','pet':{'name':'','kind':'puppy','pron':'he'},'limit':0,'powers':['magic','singing'],'worry':None,'friends':[{'name':'maisie','pron':'she'},{'name':'Tom','pron':'he'}]}]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':400,'height':860}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://127.0.0.1:9675/index.html'); pg.evaluate(f"localStorage.setItem('st_settings', JSON.stringify({{children:{json.dumps(KIDS)},papa:{{name:'Papa',pron:'he'}}}}))"); pg.reload(); pg.wait_for_timeout(600); J=pg.evaluate
    J("pickChildren(['k1','k2'])")
    ck('no duplicate friends (Maisie once, Flora skipped as she is a child)', J("palsAll().map(f=>f.name)")==['Maisie','Tom'], J("palsAll()"))
    out=J(r"""(()=>{
      S.charMods={'hero:dragon':{mood:'gloomy',looks:['tall','scruffy','red'],best:'patient'},'friend:puppy':{mood:'clumsy',looks:['tiny','freckles'],best:'funny'},'friend:kitten':{looks:['glasses']},'hero:hedgehog':{mood:'silly',best:'listener'}};
      charsAll(); S.chars.push({id:'cb',name:'Bramble',type:'animal',species:'badger',pron:'he',place:'forest',house:'',quirk:'',spell:false,mood:'wise',looks:['round','beard','green'],best:'clever'});
      const samples={alone:[]}; const kit=KIT_LITTLE, bad=[], lens={tiny:[],short:[],medium:[],long:[]}; let n=0;
      const heroSets=[['char:cb'],['kid:k1','kid:k2','char:cb'],['dragon'],['knight'],['hedgehog'],['kid:k1','hedgehog'],['kid:k1','kid:k2','wolfy'],['kid:k1','kid:k2','wolfy','char:c_grumble'],['kid:k1','kid:k2','char:c_grumble'],['kid:k1','dragon'],['char:c_spider','wolfy'],['kid:k1','kid:k2','pal:maisie','buttercup'],['kid:k1','kid:k2','char:c_grumble'],['kid:k1','kid:k2'],['char:c_grumble'],['char:c_spider'],['char:c_grumble2'],['kid:k1'],['kid:k2','kid:k1','pal:maisie'],['pal:tom'],['dragon'],['wolfy'],['buttercup'],['robot'],[]];
      const ends=Object.keys(kit.endingsList), trans=[null,null,'none','secret','secret',...Object.keys(kit.transport)], confs=['none',...Object.keys(kit.conflicts)];
      const R=a=>a[Math.floor(Math.random()*a.length)];
      for (let r=0;r<4000;r++){
        const o={heroes:R(heroSets), place:R(Object.keys(kit.places)), problem:R(Object.keys(kit.problems)), transport:R(trans), conflict:R(confs),
                 naughty:R(['none','witch','witch',...Object.keys(kit.naughty)]), ending:R([null,...ends]), power:R([null,null,'none',...Object.keys(kit.powers)]),
                 worry:R(['stubborn','stubborn',null,'none',...Object.keys(kit.worries)]), papa:Math.random()<.4, quirk:R([null,null,'stubborn','chatterbox','clumsy','loud','pockets','nosy','daydreamer','slowcoach','bossy']), friend:R([null,null,null,null,'pony','hedgehog','char:cb','puppy','kitten',null,'puppy','fairy','pal:tom','pal:maisie','pet:k1','char:c_grumble','char:c_spider','char:c_grumble2']), themes:R([[],[],R(Object.keys(kit.themes)).split(),[R(Object.keys(kit.themes)),R(Object.keys(kit.themes))].filter((v,i,a)=>a.indexOf(v)===i)]), length:R(['tiny','short','medium','long']), season:R([null,null,...Object.keys(kit.seasons)]), join:R([null,null,...Object.keys(kit.joins)]), object:R([null,null,...Object.keys(kit.objects)]), tell:R([null,null,...Object.keys(kit.tellings)]), asks:R([false,true]), joinOwn:R(['','Wiggle and giggle, off we go','Ready, steady, GO!'])};
        choice=Object.assign({},choice,o);
        const s=buildStory(o); n++; const t=s.paras.join(' '), seg=s.segs, P=s.plan, group=P.heroes.length>1;
        const idx=k=>seg.findIndex(x=>x.startsWith(k)); const B=m=>bad.push(m+' | '+JSON.stringify({h:P.heroes,pl:P.place,pr:P.problem,tr:P.transport,c:P.conflict,e:P.ending}));
        const papaOK=o.papa&&!castInfo(o).companion&&castInfo(o).humans<=3;   // V4.87: Laurence's cast rules - a chosen grown-up legally stays home when a companion comes or three people are already in, so the Papa assertions below apply only where he could have come (castInfo is the app's own rule, so the check and the picker can never disagree)
        if (/[^.]\.\.(?!\.)|\.\.\.\./.test(t)) B('double stop: '+t.match(/.{20}[^.]\.\.(?!\.).{5}/)); if (/,,|, *\./.test(t)) B('punctuation: '+t.match(/.{30}(,,|, *\.).{10}/)[0]); if (/[{}]/.test(t)) B('token: '+t.match(/.{20}[{}].{20}/)[0]);
        let m=t.replace(/: [a-z]+! it went/g,'').match(/.{15}(?<!\.)[.!?] [a-z].{10}/); if (m) B('lower: '+m[0]);
        m=t.match(/.{25}\bto[.!?"]/); if (m) B('ends with to: '+m[0]);
        m=t.match(/\b(They|they) (was|has|is|wasn't|doesn't)\b.{0,20}/); if (m) B('grammar: '+m[0]);
        if (group) { m=t.match(new RegExp('(?:'+P.heroes.slice(0,-1).join(', ')+' and '+P.heroes[P.heroes.length-1]+') (was|has|is)\\b.{0,20}')); if (m) B('group grammar: '+m[0]);
                     if (P.heroes.every(h=>['Frankie','Flora','Maisie','Tom'].includes(h)) && /\b(a little girl|a little boy)\b/.test(t)) B('singular hero words');
                     P.heroes.forEach(h=>{ const c=(t.match(new RegExp('\\b'+h+'\\b','g'))||[]).length; if (c<2) B('hero only '+c+' times: '+h); }); }
        if (!P.heroes.every(h=>t.includes(h))) B('a hero is missing');
        if (P.friend && !t.includes(P.friend)) B('friend missing');
        if (!o.friend && P.friend) B('a friend came that nobody chose: '+P.friend);
        if (/§/.test(t)) B('friend left behind: '+t.match(/.{40}§.{10}/)[0]);
        if (s.paras.some(x=>!x.trim())) B('empty paragraph');
        if (!o.papa && /\bPapa\b/.test(t)) B('Papa came without being chosen');
        if (papaOK && !/\bPapa\b/.test(t)) B('Papa chosen but missing');
        if (P.keeper && P.transport!=='secret') B('gatekeeper without the Secret Way');
        if (o.transport!=='secret' && P.transport==='secret') B('Secret Way not chosen');
        if (papaOK && P.transport && P.transport!=='secret' && !/Papa (came too|was coming too)|Papa, the grown-up who|Papa was the grown-up who lived with/.test(t)) B('Papa not introduced');   // V3.35: the new introduction   // V4.89: the introduction is Laurence's fourth-pass text - the grown-up who lived with the children (papaCame's own paragraph, or papaIntro's clause at the gates)
        if (!o.friend && /\b(Sparkle|Biscuit|Pip|Bramble|Grumble)\b/.test(t) && !P.heroes.join().match(/Sparkle|Biscuit|Pip|Bramble|Grumble/) && P.helper!=='Bramble' && P.helper!=='Grumble') B('storybook friend named: '+t.match(/.{30}\b(Sparkle|Biscuit|Pip|Bramble|Grumble)\b.{10}/)[0]);
        if (!o.friend && P.heroes.length===1 && /\b(each other|together they|hand in hand)\b/.test(t)) samples.alone.push(t.match(/.{60}\b(each other|together they|hand in hand)\b.{20}/)[0]);
        const last=s.paras[s.paras.length-1], prev=s.paras[s.paras.length-2]||'';
        if (P.ending==='happily') { if (!t.includes('happily ever after') || last==='And they all lived happily ever after.') B('happily ending wrong'); }
        else if (!/sleep|dream/.test(last)) B('does not end asleep: '+last.slice(0,60));
        // you go home the way you came
        const ts=seg.filter(x=>x.startsWith('tset.')), th=seg.filter(x=>x.startsWith('thome.'));
        if (P.transport) { if (ts.length!==1 || th.length!==1 || ts[0].slice(5)!==th[0].slice(6)) B('journey home differs'); if (seg.some(x=>x.startsWith('arrive.'))) B('arrive text with transport'); }
        else if (ts.length||th.length) B('transport without choosing');
        // nothing happens twice
        const E=kit.endingsList[P.ending];
        if (E.festive && seg.some(x=>x.startsWith('party#'))) B('celebration and festive ending');
        if (P.ending==='party' && (t.match(/time for a party|party went on/g)||[]).length>1) B('two parties');
        // order: problem, then resolved before the ending
        const sv0=0, sv=idx('solve.'), en=idx('end.'), ho=Math.max(idx('thome.'), idx('home#'));
        if (P.conflict) { const a=idx('cstart.'), z=idx('cmend.'); if (!(a>=0 && z>a && (en<0 || z<en))) B('conflict not mended before the end'); }
        if (P.worry) { const a=idx('wintro.'), w=idx('wwob.'), z=idx('wover.'); const gs = P.worry.key==='giveup'&&P.conflict==='struggle'; const ok = a>=0 && (w<0 ? (gs ? z>a : o.length==='tiny' && z<0) : (a<w && w<z)); if (!ok) B('worry order'); }
        if (en>=0 && en<sv) B('ending before solve');
        if (P.transport && en>=0 && ho>=0 && ho<en) B('went home before the ending scene');
        if (P.naughty==='witch') { const w=idx('nwon.'); const after=s.paras.slice(w+1).join(' '); if (/wicked witch/.test(after)) B('still wicked after the spell broke'); if (!/Willow/.test(t)) B('Willow never revealed'); }
        (P.themes||[]).forEach(k=>{ if (((KIT_LITTLE.themes[k]||{}).acts||[]).length && !seg.some(x=>x.startsWith('theme.'+k))) B('theme missing '+k); }); if (false && (P.themes||[]).length && !seg.includes('techo') && !seg.some(x=>/^(wover|send)\./.test(x))) B('theme echo missing');   // V3.37: one lesson paragraph
        if (P.place==='giantland' && !['Rumble','Grumble'].includes(P.helper) && !(P.heroes.concat(P.friend).includes('Rumble') && P.heroes.concat(P.friend).includes('Grumble'))) B('giant not the helper in Giant Land: '+P.helper);
        const G=kit.gates[P.place];
        if (P.transport==='secret') {
          if (!/secret way/.test(t)) B('no secret way'); if (!t.includes('Everybody push!')) B('no push');
          const kp=(charsAll().find(c=>c.gate&&c.place===P.place)||G.keeper).name; if (!t.includes(kp)) B('no keeper '+kp);
          if (!/chanted/.test(t)) B('no chant'); if (papaOK && !/Papa tripped over/.test(t) && !/tripped (over|and)\b(?! things)/.test(t) && !(P.quirk && P.quirk.key==='clumsy') && o.quirk!=='clumsy') B('Papa did not trip'); if (papaOK && !/used to be a Wizard/.test(t)) B('Papa not introduced');   // V4.83: the gate introduction is Laurence's Wizard lines now - "always a hero" is retired from story text (class 99 guards the retirement), so this rule asserts the new introduction in its place
          const changes = G.change && ((o.heroes.length? o.heroes : ['kid:k1']).some(id=>/^(kid|pal):/.test(id)) || o.papa); if (changes && !/something magical began/.test(t)) B('no change'); if (changes && !/turned back into (themselves|herself|himself)/.test(t)) B('no change back');
          if (P.place==='fairyland' && (t.match(/Carn Marth/g)||[]).length<2) B('Carn Marth not there and back');
          if (P.place==='space' && ((o.heroes.length?o.heroes:['kid:k1']).some(id=>/^(kid|pal):/.test(id))||o.papa) && !/Martian/.test(t)) B('no Martians');
          if (t.indexOf('something magical began')>t.search(/turned back into (themselves|herself|himself)/)) B('change order');
        } else if (P.transport) {
          if (t.includes('chanted a welcome')) B('keeper welcome without the Secret Way'); if (/Papa tripped over/.test(t)) B('Papa trip without Papa');
          if (/something magical began/.test(t) && !/turned back into (themselves|herself|himself)/.test(t)) B('changed but not back');
        } else if (/chanted (a welcome|, just as)|something magical began/.test(t)) B('gate stuff with no journey');
        if (P.powers && P.powers.some(q=>q.key==='water') && ['desert','moon','space'].includes(P.place) && /dived into/.test(t)) B('dived into water in a dry place');
        
        if (/\{species\}|undefined|null\b/.test(t)) B('leftover: '+(t.match(/.{30}(\{species\}|undefined|null\b).{10}/)||[''])[0]);
        if (P.heroes[0]==='Ember' && P.heroes.length===1 && o.length!=='tiny' && !/tall and scruffy|tall, scruffy/.test(t)) B('dragon looks missing');
        if (/\b(in|over|through|to) under the sea\b/.test(t)) B('under the sea grammar: '+t.match(/.{20}\b(in|over|through|to) under the sea.{5}/)[0]);
        { const SE=kit.seasons[P.season];
          if (o.season && P.season!==o.season && !['christmas','easter'].includes(P.problem) && !(o.season==='bonfire' && ['northpole','sea','moon','space','planet'].includes(P.place)) && KIT_LITTLE.seasons[o.season]) B('season not used');
          if (SE && !SE.intro.some(x=>seg.includes('sintro.'+P.season+'#'+SE.intro.indexOf(x)))) B('no season intro');
          if (SE && !seg.some(x=>x.startsWith('send.'+P.season))) B('no season end');
          if (SE && o.length!=='tiny' && ((SE.touch||[]).length || (SE.touchAt||{})[P.place]) && !seg.some(x=>x.startsWith('stouch.'+P.season))) B('no season touch');
          if (!SE && P.problem!=='birthday' && !['christmas','easter'].includes(P.problem) && /Christmas|Halloween|birthday|Bonfire Night/.test(t) && !/Father Christmas|reindeer/.test('')) { if (/Christmas Eve|Happy Halloween|Bonfire Night|birthday!/.test(t)) B('season text with no season'); }
          const jl = P.join; const cnt = jl ? t.split('"'+jl+'"').length-1 : 0;
          if (o.join && !jl) B('join chosen but missing');
          if (jl && cnt < (o.length==='medium'||o.length==='long' ? 4 : 3)) B('join said only '+cnt+' times');
          if (!o.join && /special words/.test(t)) B('special words with no join');
          if (o.join==='own' && o.joinOwn && jl!==(/[.!?]$/.test(o.joinOwn)?o.joinOwn:o.joinOwn+'!')) B('own words wrong: '+jl);
          if (/,,|, ,|years old [a-z]|house on her back [a-z]/.test(t)) B('helper comma: '+(t.match(/.{30}(,,|, ,|years old [a-z]|on her back [a-z]).{10}/)||[''])[0]);
        }
        { const TL=kit.tellings[P.tell], qs=s.paras.filter(x=>/^🤔/.test(x)).length, want=2;   /* V2.12: one length for every story */
          if (o.tell && P.tell!==o.tell) B('tell not used');
          if (TL && !TL.ai && !seg.some(x=>x.startsWith('tllate.'+P.tell))) B('no telling moment');
          if ((!TL || TL.ai) && seg.some(x=>x.startsWith('tl'))) B('telling moment without telling');
          s.paras.filter(x=>/^🤔/.test(x)).forEach(x=>{ const L=x.split('\n'); if (L.length!==5 || !/^• Or some(one|thing) else\?$/.test(L[4])) B('question answers: '+JSON.stringify(x));
            if (/Who do you think could help/.test(x) && !L.includes('• '+P.helper+'?')) B('real helper not an answer: '+JSON.stringify(x));
            if (new Set(L).size!==L.length) B('answer twice: '+JSON.stringify(x)); });
          if (o.asks && qs!==want) B('questions: '+qs+' want '+want+' ('+o.length+')');
          if (!o.asks && /🤔/.test(t)) B('question with asks off');
          if (s.paras.some(x=>/🤔/.test(x) && !/^🤔/.test(x))) B('question not its own paragraph');
          if (o.asks && !s.paras.slice(-5).some(x=>/^🤔/.test(x)) && !/special words one last time/.test(s.paras[s.paras.length-2])) B('end question not near the end');
        }
        s.paras.forEach(x=>{ const m=x.replace(/: [a-z]+! it went/g,'').match(/(^|[^.][.!?] )[a-z][a-z]+/); if (m && !/^• /m.test(x)) B('lower-case start: '+x.slice(Math.max(0,x.indexOf(m[0])-30), x.indexOf(m[0])+40)); });
        if (/Mr Parkin the park keeper, with a jingly bunch of keys [a-z]|Patch, a rag doll with button eyes and a kind, stitched smile [a-z]|Blip, a friendly Wobbler with one big eye and a jelly-wobbly body [a-z]/.test(t)) B('helper comma missing');
        if (/undefined|null|NaN/.test(t)) B('undefined: '+t.match(/.{30}(undefined|null|NaN).{20}/)[0]);
        if (false && kit.places[P.place] && kit.places[P.place].hello && s.segs.filter(x=>x.startsWith('hello.')).length!==1) B('hello not once');
        if (P.place==='faraway' && (!/the Land of /i.test(t) || !P.land || !s.segs.some(x=>x.startsWith('there.faraway')))) B('faraway not named or described');
        if (o.transport!=='none' && !s.segs.some(x=>x.startsWith('tset.')) && !s.segs.some(x=>x.startsWith('arrive.'))) B('no journey');   // V3.31: a storybook hero who lives there already has no journey
        if (o.transport==='none' && NEAR_PLACES.includes(P.place) && s.segs.some(x=>x.startsWith('tset.'))) B('journey when none chosen');   // V3.66: a faraway place always has a journey
        if (P.transport && P.transport!=='secret' && !s.segs.some(x=>x.startsWith('tset.')&&x)) B('no setoff');
        if (P.transport && P.transport!=='secret' && !/(They|She|He|It) (were|was) off to|All the way to|all the way to/.test(t)) B('destination not said');
        if (/Albert the Albatross/.test(t) && P.transport!=='secret') B('Albert without the globe');
        if (/Off they [a-z]+[^.]*\. Off they went/.test(t)) B('off they twice');
        if (/On the way home, |said [A-Z][a-z]+ on the way home/.test(t.slice(0, t.search(/turned back into (themselves|herself|himself)/)>0?t.indexOf('turned back into themselves'):0))) {}
        { const wo=s.segs.findIndex(x=>x.startsWith('wover.')), hm=s.segs.findIndex(x=>x.startsWith('thome.')||x==='home'); if (wo>=0 && hm>=0 && wo>hm) B('growing-through after going home'); }
        if (/folding their arms|digging their heels/.test(t)) B('one stubborn line for two');
        if (o.object && P.problem==='treasure' && P.object!==o.object && extrasOf(o)<=MAX_EXTRAS && !((kit.objects[o.object].clash||[]).includes(P.problem))) B('object not used');   // V3.62: beyond two extras it is set aside on purpose   // V3.37: set aside, and Make says so   // V4.88: the object is the Treasure Hunt's alone (Laurence) - outside it, an object choice is set aside by rule, and this assertion follows the rule
        if (P.object && P.problem!=='treasure') B('object outside the treasure hunt');
        if (P.object && !seg.includes('ofind.'+P.object)) B('object not found in the story');   // V4.88: in the Treasure Hunt the object is found with the treasure - never brought (no ohave), never used (no ouse)
        if (P.object && seg.some(x=>x.startsWith('ouse.'+P.object)||x.startsWith('orace.')||x.startsWith('ohave.'))) B('object brought or used');
        if (P.object==='beans' && P.problem==='bean' && o.problem!=='bean') B('beans twice');
        if (/\{|\}/.test(t)) B('token left: '+t.match(/.{20}[{}].{20}/)[0]);
        if (/\bhim best hat\b|\bhe hat\b/.test(t)) B('hat pronoun: '+t.match(/.{40}(\bhim best hat\b|\bhe hat\b).{20}/)[0]);
        if (P.place==='sea' && P.transport==='secret' && ((o.heroes.length?o.heroes:['kid:k1']).some(id=>/^(kid|pal):/.test(id))||o.papa) && !/merfolk|a mermaid|a merman/.test(t)) B('no merfolk under the sea');
        if (P.place!=='fairyland' && /\b(?<!worry )(shrank|began to shrink)\b|as small as (a )?ladybirds?/.test(t)) B('size change outside Fairy Land');   // V3.57 (Laurence)
        const PEOPLE=['Frankie','Flora','Maisie','Tom'], chars=P.heroes.filter(x=>!PEOPLE.includes(x)), kidsIn=P.heroes.filter(x=>PEOPLE.includes(x));
        if (P.heroes.includes('Wolfy') && kidsIn.length) { const t2=s.paras.join(' '); const iw=t2.indexOf('Wolfy said goodnight, and went off to a cosy kennel'); if (iw<0) B('Wolfy did not go to his kennel'); if (/Wolfy[^.]*said goodnight, and set off/.test(t2)) B('Wolfy left separately'); const ih=Math.max(t2.lastIndexOf('home again'),t2.lastIndexOf('drove slowly home'),t2.lastIndexOf('got home')); }
        if (chars.length && P.heroes.length>1) { if (!/This story is about|said goodnight, and set off/.test(t)) B('mixed: no join/leave'); 
            if (kidsIn.length) { const last=s.paras.slice(-2).join(' '); chars.forEach(c=>{ if (new RegExp('\\b'+c+'\\b').test(last.replace(/[^.]*said goodnight, and (went off|set off)[^.]*\./g,'')) && !/happily/.test(last)) B('character in bed: '+c+' | '+last.slice(0,80)); }); } }
        if (/I can TALK/.test(t) && /(said|asked|barked|mewed|hooted) (Mittens|Daisy|Sparkle|Hootie|Barnaby|Rose)\b[^]*I can TALK/.test(t)) B('animal spoke before learning: '+t.slice(0,t.indexOf('I can TALK')).match(/.{40}(said|asked|barked|mewed|hooted) (Mittens|Daisy|Sparkle|Hootie|Barnaby|Rose)\b.{30}/g).slice(-1)[0]);
        if (P.place==='witchland' && P.problem!=='storm' && /\b(storm|stormy|rain|raining|rainy)\b/i.test(t.replace(/rain stopped, the storm clouds/,'')) && !/rain stopped/.test(t)) B('Witch Land rain never stops');
        if (P.place==='fairyland' && P.problem==='storm' && o.problem!=='storm') B('random storm in sunny Fairyland');
        
        if (o.transport==='tunnel' && o.place && o.place!=='fairyland' && P.transport==='tunnel') B('tunnel to wrong place');
        if (/\bGrumble\b[^.]*tummy/.test(t)) B('Grumble has the tummy');
        if (P.place==='fairyland' && P.heroes.includes('Buttercup') && P.helper==='Buttercup') B('Buttercup helps herself');
        if (/\{X\}|\{x?he\}/.test(t)) B('raw char token');
        if ((t.match(/Mr Buttons/g)||[]).length && P.problem!=='teddy') B('stray teddy');
        if (P.place==='desert' && P.season!=='snow' && /\bsnow/i.test(t) && !/snowman|snowflake/.test('')) { if (/\bsnow\b/i.test(t)) B('snow in the desert'); }
        lens[o.length].push(t.split(/\s+/).length);
      }
      const av=k=>Math.round(lens[k].reduce((a,b)=>a+b,0)/Math.max(1,lens[k].length));
      const kinds={}; bad.forEach(b=>{const k=b.split(/[:|]/)[0].trim(); kinds[k]=(kinds[k]||0)+1}); return {pt:bad.filter(x=>/did not trip/.test(x)).slice(0,4), kinds, alone:samples.alone.slice(0,8), nalone:samples.alone.length, n, bad:[...new Set(bad)].slice(0,15), nbad:bad.length, avg:[av('tiny'),av('short'),av('medium'),av('long')]};
    })()""")
    print(out['kinds']); print('\n'.join(x for x in bad_all if 'did not trip' in x)) if (bad_all:=out.get('pt')) else None; print('\n'.join(out['alone']), out['nalone'])
    print('  stories:', out['n'], ' average words short/medium/long:', out['avg'])
    ck('4,000 random stories: every consistency rule holds', not out['bad'], '\n   '+'\n   '.join(out['bad'])+f"\n   ({out['nbad']} problems)")
    ck('no page errors', not errs, errs[:3])
    print(sum(res),'/',len(res)); b.close()

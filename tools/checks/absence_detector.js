// Absence detector (class 7): an introduction is UNUSED if its distinctive
// thing/trait never returns in any later paragraph (payoff/return search).
// Taste items are counted separately: flagged, never faults.
const fs=require('fs');
const CATS=[
 // opening person traits (kit.person.traits)
 ['trait-stubborn',/could be stubborn/,/stubborn|overtired/],
 ['trait-cross-hungry',/got cross very quickly/,/\bcross\b|hungry/],
 ['trait-noisy',/could be very noisy/,/noisy|noise was|laughing/],
 ['trait-waiting',/did not like waiting/,/wait(ed|ing)?\b/],
 ['trait-in-charge',/liked to be in charge/,/took charge|in charge|told .* what to do/],
 ['trait-shy',/felt shy with new people/,/\bshy\b|never stopped talking|talked and talked/],
 ['trait-not-listen',/did not always listen/,/not listening|wandered off|was not listening|listened/],
 ['trait-dawdled',/sometimes dawdled/,/dawdl|noticed .* first|noticed it first/],
 ['trait-silly-bath',/very silly sometimes, especially at bath time/,/bath|silly/],
 ['trait-questions',/asked questions about everything/,/question|asked .* why/i],
 ['trait-clouds',/walked into things, looking up/,/clouds|looking up|looked up/],
 ['trait-carried',/carried too much at once/,/carried|wobbl/],
 ['trait-sang-wrong',/sang the wrong words/,/wrong words|sang .* loudly|remembered every song/],
 ['trait-tidy',/tidy (child|children)|was tidy|were tidy/,/tidy|looked after .* things|unhappy.*lost|very unhappy/],
 ['trait-towers',/knocking .* towers down/,/tower/],
 // friend abouts
 ['sparkle-horn',/silver horn that glowed/,/horn/],
 ['sparkle-rainbows',/tiny rainbows sprang up/,/rainbow/],
 ['sparkle-mane',/mane of every colour/,/mane/],
 ['daisy-nose-tail',/cold, wet nose, and a tail/,/wet nose|tail .* wag|wagged .* tail/],
 ['mittens-purr',/purr like a tiny engine/,/purr/],
 ['barnaby-bowtie',/patched-up ear and a red bow tie/,/bow tie|patched/],
 ['hootie-eyes',/big round eyes that could see in the dark/,/see in the dark|big round eyes/],
 ['rose-teacup',/no taller than a teacup/,/teacup|pointy red hat/],
 ['clover-star',/white star on .* nose/,/white star|clip-clop/],
 ['spike-eyes',/tiny black eyes that twinkled like currants/,/currant|twinkled/],
 // hero traits
 ['wolfy-nose',/nose that could sniff out anything/,/sniff/],
 ['wolfy-tail',/waggy tail/,/waggy|wagged .* tail/],
 ['wolfy-puddles-tickles',/muddy puddles and tummy tickles/,/puddle|tickle/],
 ['dragon-smoke',/puffed out little clouds of smoke/,/smoke|toast and honey/],
 ['bunny-ears',/fluffiest ears/,/fluffy ears|nose .* twitch|twitching/],
 ['hedgehog-curl',/curled up into a tight, prickly ball/,/curled up|snuffl/],
 ['robot-lights',/lights flashed all the colours/,/lights flashed|rainbow/],
 ['robot-count-stars',/could count stars, and mend toys/,/count.*stars|mend.*toy/],
 ['knight-clank',/armour that was a little bit too big/,/clank|armour/],
 ['knight-polite',/always polite, and always kind/,/polite|kind/],
 ['bunny-carrots',/always shared .* carrots/,/carrot|hop/],
 ['buttercup-sparkles',/trail of golden sparkles/,/sparkle/],
 ['pirate-pickle',/parrot, Pickle/,/Pickle|Ahoy/],
 // home / life stock
 ['charity-shop',/Animal Hospital charity shop/,/charity|sofa that was for sale|snoring in public|two toys/],
 ['red-door',/red front door/,/red .* door/],
 ['bunk-beds',/bunk beds/,/bunk|made a camp|van night/],
 // Gina (counting = taste flag)
 ['TASTE-gina-homework',/spotted mistakes in children.s homework/,/homework/],
 ['dress-colour-kind',/always wore a (?:black|light-coloured) dress|black dress/,(?:black|light-coloured) dress|same dress/,true],
 ['gina-rings',/fancy rings/,/counted them|turned one round|From a friend/,true],
 ['gina-jackets',/leather jacket/,/leather jacket|elephants.*teapot|teapot.*elephant/,true],
 // taste flags
 ['TASTE-gina-counting',/very clever, especially when counting/,/count(ing|ed|s)?\b|spotted mistakes in counting/],
 ['TASTE-hawthorn-berries',/hawthorn/,/hawthorn|dark red berries|\bberries\b/],
];
function detect(story){
 const paras=story.paras||[];const out=[];
 for(const [name,intro,payoff,samePara] of CATS){
  const i=paras.findIndex(p=>intro.test(p));if(i<0)continue;
  const later=(samePara?paras[i].slice(paras[i].search(intro)+10):'')+'\n'+paras.slice(i+1).join('\n');
  out.push({name,introPara:i+1,used:payoff.test(later),taste:name.startsWith('TASTE-')});
 }
 return out;
}
const STOP=new Set('little called lived cosy house loved explore adventures tonight today going story children Frankie Flora Evie Noah Papa Mama Gina Sparkle Wolfy looked looking something wonderful because through before after their there where which would could should about every always never sometimes really very'.toLowerCase().split(' '));
function hapax(story){
 const paras=story.paras||[];const first=new Map();const counts=new Map();
 paras.forEach((p,i)=>{for(const w of p.toLowerCase().match(/[a-z][a-z'-]{5,}/g)||[]){counts.set(w,(counts.get(w)||0)+1);if(!first.has(w))first.set(w,i);}});
 const out=[];for(const [w,i] of first)if(i<5&&counts.get(w)===1&&!STOP.has(w))out.push(w);
 return out;
}
function summarise(stories,label){
 const agg={};let faults=0,taste=0,intros=0,storiesWithFault=0;const hap=new Map();
 for(const s of stories){if(s.error)continue;let sf=false;
  for(const d of detect(s)){intros++;agg[d.name]=agg[d.name]||{intro:0,unused:0,byAdv:{}};agg[d.name].intro++;
   if(!d.used){agg[d.name].unused++;agg[d.name].byAdv[s.adventure]=(agg[d.name].byAdv[s.adventure]||0)+1;
    if(d.taste)taste++;else{faults++;sf=true;}}}
  if(sf)storiesWithFault++;
  for(const w of hapax(s))hap.set(w,(hap.get(w)||0)+1);}
 console.log(`\n== ${label}: ${stories.length} stories, intros ${intros}, UNUSED(fault) ${faults}, taste-flagged ${taste}, stories with >=1 fault ${storiesWithFault}`);
 for(const [n,a] of Object.entries(agg).sort((x,y)=>y[1].unused-x[1].unused))
  if(a.unused)console.log(`${n}: unused ${a.unused}/${a.intro}  ${JSON.stringify(a.byAdv)}`);
 console.log('hapax top:',[...hap.entries()].sort((a,b)=>b[1]-a[1]).slice(0,25).map(([w,c])=>w+':'+c).join(' '));
 return {faults,taste,intros,storiesWithFault,agg};
}
if(require.main===module){
 const data=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const r1=summarise(data.batch,'dense batch');const r2=summarise(data.targeted,'targeted');
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify({batch:r1,targeted:r2},null,1));
}
module.exports={detect,hapax,summarise,CATS};

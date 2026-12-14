// Class 8 detector: friend furniture / body capability.
// A friend story faults if: no fitted work, gathering/crawling/clapping/holding
// without the means, absent at the find, or no goodbye/thanks in the close.
const NAMES={unicorn:'Sparkle',puppy:'Daisy',kitten:'Mittens',teddy:'Barnaby',owl:'Hootie',fairy:'Rose',pony:'Clover',hedgehog:'Spike'};
const FIND={
 teddy:/gave (him|her|it) back|Mr Buttons waved|found Mr Buttons|there (he|it) was|Sam gave/i,
 treasure:/pulled it out|wooden chest|chocolate coins|found the lot/i,
 duckling:/Mummy Duck gathered|That's Mummy Duck|got your mummy back/i,
 lullaby:/last lost note, drifting|found themselves back|Curled up there/i,
 trick:/Splash!|fell off the bridge/i,
 den:/den was finished/i,
 alien:/spaceship zoomed|Goodbye, Pling|Home safe/i};
const WORK_TEXT=/stamped (her|his) hooves|dragged .* with (her|his) teeth|carried .* across (her|his) back|leaned (her|his) shoulder|put (her|his) (little )?paws|perched .* talons|tiny hands|soft (arms|paws)|nose against|sniffed|snuffled|purred and purred|hooted|pixie dust|pixie whistle|held the walls|held the little spaceship|steadied the little spaceship|listened .* ears|ears up, listening|watched the ripples|fluttered ahead|sat very still, and looked|bounced and wagged|bounced up and down|stamped one hoof|thumped (her|his) tail|patted one little paw|counted on (her|his) (soft paws|tiny fingers)|nodded (her|his) head for every|twitched (her|his) nose for every|patted (her|his) little paws|flapped (her|his) wings/i;
function sentences(s){const out=[];s.paras.forEach((p,i)=>p.split(/(?<=[.!?])\s+/).forEach(t=>out.push({i,t})));return out;}
function detect(s){
 const name=NAMES[s.friend]; if(!name||s.error)return[];
 const faults=[];const sents=sentences(s);const text=s.paras.join(' ');
 const hasSkill=(s.segs||[]).some(x=>/^(skill|fhelp)\./.test(x));
 const workSents=sents.filter(x=>x.t.includes(name)&&WORK_TEXT.test(x.t));
 if(!hasSkill&&!workSents.length)faults.push({kind:'noWork',ex:'no skill/fhelp seg, no fitted work sentence'});
 for(const {t} of sents){
  if(!t.includes(name))continue;
  if(/\bgathered\b/.test(t)&&/sticks|branches|rocks|armful|driftwood|breadsticks|wafers|towels|tapestries|curtains|palm|broom handles|curtain poles/.test(t)&&!/soft arms|tiny hands|teeth|mouth|paws|talons|across (her|his) back/.test(t))
    faults.push({kind:'gather',ex:t});
  if(['unicorn','pony','owl','fairy'].includes(s.friend)&&/\b(crawled|tiptoed)\b/.test(t)&&new RegExp(name+'[^.]*\\b(crawled|tiptoed)\\b|\\b(crawled|tiptoed)\\b[^.]*'+name).test(t)&&!/close behind/.test(t))
    faults.push({kind:'crawl',ex:t});
  if(/\bclapped\b/.test(t)&&!/tiny hands|soft paws/.test(t))
    faults.push({kind:'clap',ex:t});
  if(new RegExp(name+' held (the walls|the little spaceship)').test(t)&&!/shoulder|paws|talons|tiny hands|soft arms|nose/.test(t))
    faults.push({kind:'hold',ex:t});
  if(new RegExp(name+' picked the little spaceship up').test(t)&&!/mouth|talons|tiny hands|soft arms|back/.test(t))
    faults.push({kind:'hold',ex:t});
 }
 // group clapping that includes the friend by pronoun/everyone
 for(const {t} of sents){
  if(/^(They|Everyone|Everybody) (laughed and )?clapped\b/.test(t.trim()))
    faults.push({kind:'clapGroup',ex:t});
 }
 const fi=s.paras.findIndex(p=>FIND[s.adventure]&&FIND[s.adventure].test(p));
 if(fi>=0&&!s.paras.slice(fi,fi+2).some(p=>p.includes(name)))
   faults.push({kind:'absentAtFind',ex:'find para '+(fi+1)+': '+s.paras[fi].slice(0,140)});
 const tail=s.paras.slice(Math.floor(s.paras.length*2/3)).join(' ');
 const thanked=new RegExp('Thank you for coming, '+name+'|Goodnight, '+name+'|Goodbye, '+name).test(tail);
 const accounted=new RegExp(name+' (said one last goodnight|waved goodbye|curled up|settled|snuggled)').test(tail);
 if(!thanked&&!accounted)faults.push({kind:'noGoodbye',ex:'no thank/goodnight/bed/wave in close'});
 if(!thanked)faults.push({kind:'noThanks',ex:'friend never thanked/goodnighted by name'});
 return faults;
}
function summarise(rows,label){
 const counts={};let stories=0;const ex={};
 for(const s of rows){const f=detect(s);if(f.length)stories++;
  for(const x of f){counts[x.kind]=(counts[x.kind]||0)+1;(ex[x.kind]=ex[x.kind]||[]).push(s.adventure+'/'+s.friend+': '+x.ex);}}
 console.log(label,rows.length,'stories with faults',stories,counts);
 for(const k of Object.keys(ex)){console.log('--',k);[...new Set(ex[k])].slice(0,5).forEach(x=>console.log('  ',x.slice(0,220)));}
 return counts;
}
if(require.main===module){
 const fs=require('fs');const d=JSON.parse(fs.readFileSync(process.argv[2]||'before.json','utf8'));
 summarise((d.friendBatch||d.targeted||[]).filter(s=>!s.error&&s.friend),'friendBatch');
 for(const adv of Object.keys(FIND))summarise((d.friendBatch||[]).filter(s=>!s.error&&s.adventure===adv),' '+adv);
}
module.exports={detect,summarise,NAMES};

// Story Fairy coverage check (V3.36, Muse's plan): stratified batches over the risky pairs, each story tested
// against the invariants found so far. Run: python3 tools/checks/pagecheck.py tools/checks/coverage_check.js out.json
()=>{const kit=KIT_LITTLE,R=a=>a[Math.floor(Math.random()*a.length)];
const C={},EX={},add=(k,x)=>{C[k]=(C[k]||0)+1;if(!EX[k])EX[k]=x};const B={};let n=0;
S.children[0].friends=[{name:'Rachel',pron:'she'}];
const HEROES=[['kid:k1'],['kid:k1','kid:k2'],['wolfy'],['bunny'],['hedgehog'],['dragon'],['robot'],['knight'],['pirate'],['buttercup'],['kid:k1','wolfy'],['wolfy','bunny']];
const ANIMAL=['wolfy','bunny','hedgehog','dragon'],FRIENDS=[null,'none','pal:rachel','puppy','kitten','unicorn'];
const W=Object.keys(kit.worries),PL=Object.keys(kit.places),PR=Object.keys(kit.problems),SE=Object.keys(kit.seasons),TR=[null,'none','secret',...Object.keys(kit.transport)];
const NA=Object.keys(kit.naughty),CO=Object.keys(kit.conflicts),INDOOR=kit.indoorPlaces||[];
const papaP=S.children.find(c=>c.along);
function run(batch,o,joke){
  if(papaP){papaP.joke=joke!==false;}S.papaJoke=joke!==false;
  let s;try{s=buildStory(Object.assign(CHOICE0(),o))}catch(e){add('0 page error',batch+': '+e.message);return}
  n++;B[batch]=(B[batch]||0)+1;const P=s.paras,T=P.join(' '),sg=s.segs||[],pl=s.plan||{};
  const tag=k=>batch+' '+JSON.stringify(o).slice(0,150)+' :: '+k;
  // I1 nobody changes size or form twice
  (pl.heroes||[]).concat(pl.friend?[pl.friend]:[]).concat(o.papa&&pl.papa?[pl.papa]:[]).forEach(nm=>{
    const back=T.search(/turned back into themselves|back to (their|his|her) (usual|own) size|grew to (their|his|her)/);const pre=back>0?T.slice(0,back):T;
    const re=new RegExp('[^.!?]*\\b'+nm+'\\b[^.!?]*\\b(shrank|turned into (one of|a|an|little)|was as small as)\\b[^.!?]*[.!?]','g');const m=pre.match(re)||[];
    if(m.length>1)add('I1 size or form changed twice',tag(nm+': '+m.map(x=>x.trim().slice(0,90)).join(' | ')));});
  // I9 the garden: every member of the party is the same size
  if(pl.place==='garden'&&o.transport!=='none'&&!/everyone began to shrink/.test(T)){
    const party=(pl.heroes||[]).concat(pl.friend?[pl.friend]:[]).concat(o.papa&&pl.papa?[pl.papa]:[]);
    party.forEach(nm=>{if((pl.heroes||[]).length===1&&nm===pl.heroes[0]&&/\b(He|She) shrank\b|was as small as a ladybird/.test(T))return;if(!new RegExp('\\b'+nm+'\\b[^.!?]*(shrank|garden folk|as small as)|(shrank|garden folk)[^.!?]*\\b'+nm+'\\b').test(T)&&!new RegExp('And [^.]*\\b'+nm+'\\b[^.]* shrank too').test(T))add('I9 garden party not all small',tag(nm));});}
  // I2 the helper is met once
  {const hs=pl.helper,full=hs&&kit.places[pl.place]&&kit.places[pl.place].helper;if(full&&full!==hs&&T.split(full).length>2)add('I2 helper introduced twice',tag(full));
   const hi=sg.findIndex(x=>/^helper\./.test(x));if(hs&&hi>0){const before=P.slice(0,hi).join(' ');if(before.includes(hs)&&/\b(came to see|came along|came by|arrived|appeared)\b/.test(P[hi])&&P[hi].indexOf(hs)<40&&/^(stouch|sintro)/.test(sg[P.findIndex(t=>t.includes(hs))]||''))add('I2 helper met in the season, arrives again',tag(P[hi].slice(0,90)));}}
  // I3 a named friend who came along has a goodnight or a way home
  if(o.friend==='pal:rachel'&&T.includes('Rachel')&&!P.slice(-2).some(t=>t.includes('Rachel')))add('I3 friend disappears at the end',tag(P.slice(-1)[0].slice(0,90)));
  // I14 the grown-up who came along says goodnight
  if(o.papa&&pl.papa&&P.slice(0,-2).some(t=>t.includes(pl.papa))&&!P.slice(-2).some(t=>t.includes(pl.papa)))add('I14 grown-up disappears at the end',tag(P.slice(-1)[0].slice(0,90)));
  // I4 an animal hero has no child-only things
  if(o.heroes.length===1&&ANIMAL.includes(o.heroes[0])){const m=T.match(/[^.!?]*\b(bedroom|pyjamas|brushed (his|her) teeth|gone upstairs|tidy room|looked out of the window|peeped in through the window|kiss out of the window|his shoes|her shoes)\b[^.!?]*[.!?]/);if(m&&!/out of the window, (he|she|they) saw/.test(m[0]))add('I4 animal hero given child things',tag(m[0].trim().slice(0,120)));
    const s2=T.match(/[^.!?]*\bsocks\b[^.!?]*[.!?]/);if(s2&&!/tiny socks|bed socks/.test(s2[0]))add('I4 animal hero given child things',tag(s2[0].trim().slice(0,120)));}
  // I5 keeping going never comes after the answer
  {const cm=sg.findIndex(x=>x==='cmend.struggle'||/^cmend\.struggle/.test(x)),so=sg.findIndex(x=>/^solve\./.test(x));if(cm>=0&&so>=0&&cm>so)add('I5 encouragement after the answer',tag(''));}
  // I6 the grown-up's introduction has its own paragraph and says who they are
  {const pi=P.findIndex(t=>/had come to spend the evening with/.test(t));if(pi>=0&&!P[pi].startsWith(pl.papa))add('I6 grown-up introduction glued on',tag(P[pi].slice(0,90)));
   if(o.papa&&pl.papa&&T.includes(pl.papa)&&!/grown-up who always came along|was coming too|came too|was there too/.test(T))add('I6 grown-up never introduced',tag(''));}
  // I8 no outdoor leftovers indoors
  if(INDOOR.includes(pl.place)){const m=T.match(/[^.!?]*\b(steep hill|under a pebble|sleepy snail|on her branch|a fallen log)\b[^.!?]*[.!?]/);if(m)add('I8 outdoors, indoors',tag(m[0].trim().slice(0,110)));}
  // I13 a group of heroes takes 'were', not 'was'
  {const hs=pl.heroes||[];if(hs.length>1){const m=T.match(new RegExp('[^.!?"]*(?:'+hs.slice(0,-1).join(', ')+' and '+hs[hs.length-1]+') (was|has|is)\\b[^.!?]*'));if(m)add('I13 group grammar',tag(m[0].trim().slice(0,100)));}}
  // I11 small repeats in the ending
  for(let j=1;j<P.length;j++)if(/^Back home,/.test(P[j])&&/^Back home,/.test(P[j-1]))add('I11 Back home twice',tag(''));
  if(/Then everything was quiet\./.test(T)&&T.split(/Everything was quiet\./).length>1)add('I11 quiet twice',tag(''));
  // I12 a storybook hero never flies to the place they live
  if(pl.transport&&o.heroes.length===1&&!o.heroes[0].startsWith('kid:')){const h=heroesAll()[o.heroes[0]],pw=String((kit.places[pl.place]||{}).place||'').replace(/^the /i,'').toLowerCase();if(h&&pw&&String(h.home||'').toLowerCase().includes(pw)&&sg.some(x=>/^tset\./.test(x)))add('I12 travels to their own home',tag(pl.place));}
  // I15 (V3.43) no unnamed crowd serving an extra
  if(/everyone else had gone very quiet|everyone else was far too busy/.test(T))add('I15 unnamed crowd',tag(''));
  // I16 (V3.43) no clothes, stitches or warm hands for a robot; no clothes for a fairy
  if(o.heroes.length===1&&o.heroes[0]==='robot'&&/hats and scarves|warm their hands|got a stitch|warm (his|her|their) hands on/.test(T))add('I16 body for a machine',tag(''));
  if(o.heroes.length===1&&o.heroes[0]==='buttercup'&&/hats and scarves and mittens/.test(T))add('I16 clothes for a fairy',tag(''));
  // I17 (V3.43) nobody alone is "everyone"
  if(o.heroes.length===1&&!o.papa&&(!o.friend||o.friend==='none')&&/everyone began to shrink/.test(T))add('I17 solo everyone',tag(''));
  // I18 (V3.45) no invented crowd for the bossy pieces in a small party
  {const party=o.heroes.length+(o.papa?1:0)+(o.friend&&o.friend!=='none'?1:0);if(party<=3&&/You carry this\. You carry that|Everybody else, stand here|"You look there,"/.test(T))add('I18 bossy crowd',tag(''));}
  // I19 (V3.45) no heartbeats or pockets for a robot; no pockets for an animal
  if(o.heroes.length===1&&o.heroes[0]==='robot'&&/heart went thump|heartbeats|pockets/.test(T))add('I19 body for a machine',tag(''));
  if(o.heroes.length===1&&ANIMAL.includes(o.heroes[0])&&/\bpockets\b/.test(T))add('I19 pockets for an animal',tag((T.match(/[^.]*\bpockets\b[^.]*/)||[''])[0].slice(0,100)));
}
const N=6;
// A: hero kind x worry
HEROES.forEach(h=>W.forEach(w=>{for(let r=0;r<N;r++)run('A kind x worry',{heroes:h,worry:w,friend:R(FRIENDS)})}));
// B: the grown-up, joke on and off, with every way of travelling
[true,false].forEach(j=>TR.forEach(t=>{for(let r=0;r<N*2;r++)run('B grown-up x joke x travel',{heroes:R(HEROES),papa:true,transport:t},j)}));
// C: the garden x hero kind x friend x travel
HEROES.forEach(h=>FRIENDS.forEach(f=>{for(let r=0;r<N;r++)run('C garden x kind x friend',{heroes:h,friend:f,place:'garden',transport:R(TR),papa:Math.random()<.4})}));
// D: season x adventure (the helper)
SE.forEach(se=>PR.forEach(p=>{for(let r=0;r<2;r++)run('D season x adventure',{heroes:R(HEROES),season:se,problem:p})}));
// E: indoor place x adventure
INDOOR.forEach(pl=>PR.forEach(p=>{for(let r=0;r<3;r++)run('E indoors x adventure',{heroes:R(HEROES),place:pl,problem:p})}));
// F: storybook hero x every place
HEROES.filter(h=>h.length===1&&!h[0].startsWith('kid:')).forEach(h=>PL.forEach(pl=>{for(let r=0;r<2;r++)run('F storybook hero x place',{heroes:h,place:pl,transport:R(TR),friend:R(FRIENDS)})}));
// G: naughty one x conflict
NA.forEach(na=>CO.forEach(co=>{for(let r=0;r<3;r++)run('G naughty x conflict',{heroes:R(HEROES),naughty:na,conflict:co,friend:R(FRIENDS.slice(2))})}));
return {stories:n,batches:B,faults:C,examples:EX}}

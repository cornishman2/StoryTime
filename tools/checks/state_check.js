// Story Fairy state check (V2.49): the fault classes from the state and dataflow audit.
// Run: python3 tools/checks/pagecheck.py tools/checks/state_check.js out.json
()=>{const kit=KIT_LITTLE,R=a=>a[Math.floor(Math.random()*a.length)],ks=Object.keys(kit.problems);
// declared orders: [must come first, must come after], per adventure
const ORDER={lullaby:[[/a lullaby needs four/,/the last lost note, drifting away/],[/a lullaby needs four/,/The last note had slipped away/],[/a lullaby needs four/,/One more note is out there/]]};
const SETTLE={lullaby:/sang the last line sitting down/};
const LIVELY=/time for a party|lit up with fireworks|danced a slow, happy dance|music began/;
const DAY=/\b(sun (is|was) (shining|high|blazing)|midday|noon|morning sun|bright morning|sunny afternoon)\b/i;
const C={},EX={},add=(k,x)=>{C[k]=(C[k]||0)+1;if(!EX[k])EX[k]=x};const guard={};let n=0;
for(let i=0;i<4000;i++){const k=R(ks),Q=kit.problems[k];const o={heroes:i%2?['kid:k1','kid:k2']:['kid:k1'],place:R(Object.keys(kit.places)),problem:k,transport:R([null,'none',...Object.keys(kit.transport)]),naughty:R(['none',...Object.keys(kit.naughty)]),conflict:R(['none',...Object.keys(kit.conflicts)]),quirk:R([null,...Object.keys(kit.quirks||{})]),worry:R([null,...Object.keys(kit.worries)]),power:R([null,...Object.keys(kit.powers)]),ending:R([null,...Object.keys(kit.endingsList)]),papa:Math.random()<.4,friend:R([null,'pony','puppy','owl','kitten','hedgehog']),themes:[],asks:false};
let s;try{s=buildStory(o)}catch(e){add('page error',k+': '+e.message);continue}n++;const P=s.paras,sg=s.segs||(s.plan&&s.plan.segs)||[],f=re=>P.findIndex(t=>re.test(t)),at=j=>k+' ['+(sg[j]||'?')+'] '+String(P[j]).slice(0,140);
(ORDER[k]||[]).forEach(([a,b])=>{const ia=f(a),ib=f(b);if(ib>=0&&(ia<0||ib<ia))add('1 goal used before it is introduced',at(ib))});
if(Q.step){const sks=[Q.step,...(Q.steps||[])].map(x=>String(x).toLowerCase().replace(/^(a|an|some|the) /,'').slice(0,20));P.forEach((t,j)=>{if(j&&/wanted to stop/.test(t)&&sks.some(x=>P[j-1].toLowerCase().includes(x)))add('2 feeling overtaken by a hopeful find',at(j))})}
if(SETTLE[k]){const st=f(SETTLE[k]);if(st>=0)for(let j=st+1;j<P.length;j++)if(LIVELY.test(P[j])){add('3 lively after settled',at(j));break}}
P.forEach((t,j)=>{if(DAY.test(t))add('4 daytime in an evening story',at(j));if(/\b(said|whispered) it out loud\b/.test(t)&&!/"/.test(t))add('5 worry said but not spoken',at(j))});
const w=sg.findIndex(x=>/^nwon/.test(x)),h=sg.findIndex(x=>/^nhelp/.test(x)),m=sg.findIndex(x=>/^nmeet/.test(x));if(h>=0&&w>=0&&h<w)add('6 naughty helps before being won over',at(h));if(m>=0&&w>=0&&m>w)add('6 naughty met after being won over',at(m));
const ci=sg.findIndex(x=>/^cstart/.test(x)&&!/struggle/.test(x)),mi=sg.findIndex(x=>/^cmend/.test(x));if(ci>=0&&mi>ci+1&&!/birthday/.test(k))add('6 something happens while fallen out',at(ci+1));
if(k==='tries'){const a=f(/That was two tries/),b=f(/third try|Third time lucky/);for(let j=a+1;a>=0&&j<b;j++)if(/\b(tried|reach(ed)? (up|for)|jump(ed)? up|climb(ed)? up)\b/i.test(P[j])&&!/one more try|next try|give up|Two tries already|try, try, try/i.test(P[j]))add('1 an extra try spoils the count',at(j))}
if(k==='easter'){const sv=P.filter(t=>/only the golden one is (still hiding|left)/.test(t)).length;if(sv>1)add('1 the count made twice (hero moment spent)',k);if(P.some(t=>/has found all seven painted ones/.test(t))&&sv)add('1 the count given away by the start',k)}
if(k==='oops'){const cf=f(/[WI]e? ?hid it|We hid it|I hid it/);if(f(/somewhere high/)>=0&&P.slice(cf>=0?cf:0).some(t=>/in plain sight, where everyone/.test(t)))add('1 searched high, then found high',k);const cl=f(/a clue to where the hat was hidden/);if(cl>=0&&!P.slice(cl+1).some(t=>/remembered the clue/.test(t)))add('8 a find nobody uses (dangling)',k);for(let j=0;cf>=0&&j<cf;j++)if(/(found|there was|there it was)[^.]{0,30}\bthe hat\b/i.test(P[j])&&!/wasn't|nowhere|not there|couldn't|clue|feather/.test(P[j]))add('1 the hat found before owning up',at(j))}
if(k==='echo'&&P.some(t=>/Twice is a place talking|Two echoes mean a hollow|One answer is a wall\. What/.test(t)))add('9 a helper sends the conclusion (HERO)',k);if(k==='echo'&&!P.some(t=>/Once is a wall|One answer is a wall," said|That's a place, talking/.test(t)))add('9 the child never draws the conclusion (HERO)',k);
if(Q.helperKnown){guard[k]=guard[k]||[0,0];guard[k][0]++;if(sg.some(x=>/#known$/.test(x)))guard[k][1]++}}
Object.entries(guard).forEach(([k,[a,b]])=>{if(a>20&&b/a>.9)add('7 a guard that guards nothing',k+': fires in '+Math.round(100*b/a)+'%')});
return {stories:n,faults:C,examples:EX}}

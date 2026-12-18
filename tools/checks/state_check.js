// Story Fairy state check (V2.49): the fault classes from the state and dataflow audit.
// Run: python3 tools/checks/pagecheck.py tools/checks/state_check.js out.json
()=>{const kit=KIT_LITTLE,R=a=>a[Math.floor(Math.random()*a.length)],ks=Object.keys(kit.problems);
// declared orders: [must come first, must come after], per adventure
const ORDER={lullaby:[[/a lullaby needs four/,/the last lost note, drifting away/],[/a lullaby needs four/,/The last note had slipped away/],[/a lullaby needs four/,/One more note is out there/]]};
const SETTLE={lullaby:/sang the last line sitting down/};
const LIVELY=/time for a party|lit up with fireworks|danced a slow, happy dance|music began/;
const DAY=/\b(sun (is|was) (shining|high|blazing)|midday|noon|morning sun|bright morning|sunny afternoon|in the sun)\b/i;   // V4.24: 'in the sun' added - journey and place description pieces carried daytime stock phrases ("cities shining in the sun") that the verb forms missed (junior campaign, loop 1)
const C={},EX={},add=(k,x)=>{C[k]=(C[k]||0)+1;if(!EX[k])EX[k]=x};const guard={};let n=0;
for(let i=0;i<4000;i++){const k=R(ks),Q=kit.problems[k];const o={heroes:i%2?['kid:k1','kid:k2']:['kid:k1'],place:R(Object.keys(kit.places)),problem:k,transport:R([null,'none',...Object.keys(kit.transport)]),naughty:R(['none',...Object.keys(kit.naughty)]),conflict:R(['none',...Object.keys(kit.conflicts)]),quirk:R([null,...Object.keys(kit.quirks||{})]),worry:R([null,...Object.keys(kit.worries)]),power:R([null,...Object.keys(kit.powers)]),ending:R([null,...Object.keys(kit.endingsList)]),season:R([null,null,...Object.keys(kit.seasons||{})]),papa:Math.random()<.4,friend:R([null,'pony','puppy','owl','kitten','hedgehog']),themes:[],asks:Math.random()<.5};
let s;try{s=buildStory(o)}catch(e){add('page error',k+': '+e.message);continue}n++;const P=s.paras,sg=s.segs||(s.plan&&s.plan.segs)||[],f=re=>P.findIndex(t=>re.test(t)),at=j=>k+' ['+(sg[j]||'?')+'] '+String(P[j]).slice(0,140);
const bk=(s.plan||{}).problem||k;   // V4.73: the BUILT story's adventure - a parked adventure's request is set aside by the engine and a live one is built, so an absence class keyed on the request would fire on stories that are not that adventure at all. Classes 9's echo pair and conclusion block read bk, so a parked adventure's absence classes sleep with it, as the presence-guarded classes of the older parked adventures already do.
{ // 165 (global template pass): solo plural leakage, presence tags in the seven finished adventures, announced magic, the visiting grown-up, stale listener options, and lively endings after the lullaby's sleep song are extinct classes.
const pl165=s.plan||{},T165=P.join(' '),seven165=['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(bk);
if(seven165&&/\bwas still with (them|him|her)\.|\bkept close beside (them|him|her)\./.test(T165))add('165 a presence tag stands in a finished adventure',k);
if(/magic would happen|magic had happened|had come to spend the (evening|day) with/.test(T165))add('165 magic announced, or the grown-up visiting instead of living with them',k);
if(bk==='lullaby'&&pl165.ending&&kit.endingsList[pl165.ending]&&kit.endingsList[pl165.ending].festive)add('165 a festive ending lands after the lullaby sleep song',k);
P.forEach((t165,j165)=>{if(/^🤔 What do you think will happen next/.test(t165)&&/Someone kind will come and help|Something magic will happen|They will all work it out|will save the day/.test(t165))add('165 a stale ask-next option stands',at(j165));
if(/^🤔 What was your favourite/.test(t165)&&/Turning into/.test(t165)&&!/turned into/.test(P.filter(x165=>!/^🤔/.test(x165)).join(' ')))add('165 the favourite question offers a turning that never happened',at(j165))});
if((pl165.heroes||[]).length===1&&!pl165.papa&&!pl165.friend&&/"Will you come with us\?" asked|Thank you for helping us|Their friend [^.]*watching for (her|him)\b|\b(she|he) went together\b|"We are going to (build a den|watch for the first star)/.test(T165))add('165 solo plural leakage',k)}
{ // 201: V4.152 - class 9 sentences over 18 words: in the seven finished adventures no story sentence runs over 18 words; one idea to a sentence. Refrain/chant words stand as written and their carriers are separate sentences, so there is no whole-sentence exemption; listener questions are not story sentences.
const seven201=['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(bk);
if(seven201)P.forEach((t201,j201)=>{if(/^🤔/.test(t201))return;t201.split(/(?<=[.!?])["”']?\s+/).forEach(sent201=>{const w201=(sent201.match(/[A-Za-z0-9'’-]+/g)||[]).length;if(w201>22)add('201 a sentence over 22 words ('+w201+')',at(j201)+': '+sent201.slice(0,110))})})}
{ // 202: V4.153 - class 10 subject-verb: the verb fits its subject (she was, they were, was armfuls never, the palm trees are, one bike was, two children were). Mr Buttons is one bear and the by-phrase map inversion is sound; neither is a fault.
const SV202=/\{[A-Za-z]+\}|\b(he|she|it|I) were\b|\b(they|we|you) was\b|\b(he|she|it) are\b|\b(they|we|you) is\b|\b(he|she|it) have\b|\b(they|we|I) has\b|\b(everyone|nobody|someone|everybody|somebody) (were|are)\b|\bwas (armfuls|the best pieces|some (more|pretty) [a-z]+s)\b|\btrees is\b|\bbike were\b|\b[A-Z][a-z]+ and [A-Z][a-z]+ (was|is|has)\b/;
P.forEach((t202,j202)=>{if(/^🤔/.test(t202))return;const m202=t202.match(SV202);if(m202)add('202 subject-verb: '+m202[0],at(j202))})}
{ // 203: V4.154 - faults1 (structured test 2 residue classes): trait/home returns at their own beat, one to a paragraph, never on a goodbye; a signpost sign never names a place the tour already showed and the promise is never visited later; Sam is present at the teddy find and dance; Clem talks only on the magic beach and never in the beach teddy; the lead-back ends at the vehicle arrived by.
const pl203=s.plan||{},T203=P.join(' ');
P.forEach((t203,j203)=>{const m203=t203.match(/One sign said ([^.]+)\. The other sign said ([^.]+)\./);if(m203)[m203[1],m203[2]].forEach((sg203,x203)=>{if(/^(Mr Buttons|Mummy|Lost Note|Treasure|Home)$/.test(sg203))return;const low203=sg203.toLowerCase();if(P.slice(0,j203).some(q203=>/(First came|Then came|Last came|showed .* around|showed them|best place for a den)/.test(q203)&&q203.toLowerCase().includes(low203)))add('203 a sign names a toured place: '+sg203,at(j203));if(x203===1&&P.slice(j203+1).some(q203=>!/^🤔/.test(q203)&&!/signs had swapped round/.test(q203)&&q203.toLowerCase().includes(low203)))add('203 the promise sign is visited later: '+sg203,at(j203))})});
if(bk==='teddy'){const f203=P.findIndex(t203=>/giving Mr Buttons a great big hug|gave (?:him|it|Mr Buttons) back|Sam gave/.test(t203));if(f203>=0&&!/\bSam\b/.test(P[f203]))add('203 Sam absent at the find',at(f203));const b203=P.findIndex(t203=>/"Goodbye, Sam,"/.test(t203));P.forEach((t203,j203)=>{if(f203>=0&&j203>f203&&(b203<0||j203<b203)&&/\b(danced|dancing)\b/.test(t203)&&!/\bSam\b/.test(t203))add('203 Sam absent at the dance',at(j203))})}
if(/said Clem|Clem said|Clem showed|Clem led/.test(T203)){if(bk==='teddy'&&pl203.place==='beach')add('203 Clem speaks in the beach teddy',k);else if(!/magic beach/.test(T203))add('203 Clem talks outside the magic beach',k)}
const veh203={rocket:/silver rocket/,carpet:/magic carpet/,balloon:/hot-air balloon/,car:/little red car/,tractor:/big green tractor/,boat:/motor boat|the boat/,broom:/broomstick/,bike:/\bbikes?\b/,train:/little station|steam train/,horse:/Chestnut/,plane:/little blue plane/,hovercraft:/orange hovercraft/,submarine:/yellow submarine/};
P.forEach((t203,j203)=>{if(!/led .* back/.test(t203))return;const d203=(t203.match(/led [^.]* back [^.]*\./)||[''])[0];Object.entries(veh203).forEach(([v203,re203])=>{if(re203.test(d203)&&v203!==pl203.transport)add('203 lead-back to a vehicle never arrived by: '+v203+' came by '+pl203.transport,at(j203))})});
const ret203=/got overtired and a little bit stubborn|felt cross, just for a minute|made a great noisy cheer|never stopped talking, quite happily|sang one wrong word|put everything back tidy|bunk beds were waiting|red front door would shut|charity-shop toys were waiting/g;
P.forEach((t203,j203)=>{const n203=(t203.match(ret203)||[]).length;const journey203=/carried (?:them|him|her) (?:slowly )?home|all the way home|chugged home|sailed home|motored home|pedalled .* home|went (?:slowly )?home|back through|back along/.test(t203);if(n203>1&&!(journey203&&n203===2))add('203 returns stacked in one paragraph',at(j203));if(n203&&/"Goodbye," said/.test(t203))add('203 a return jammed on a goodbye',at(j203))})}
{ // 204: V4.155 - research A: one fitted failed try before the find/solve in each of the seven adventures, ending on a hook, plus one earlier search-paragraph hook; no Sam/wish-jar/refrain/click/goodnight spent in the try, and the close still slows (goodnight last is guarded elsewhere).
const tries204={teddy:null, // V4.163 bolted tries deleted in teddy
treasure:/Too heavy for one/,duckling:/Hurrying muddles everything/,lullaby:/The last note is a sleepy note/,trick:/A bow was not enough|Counting stones was too easy/,den:/Wibble, wobble went the den/,alien:/Antennae dance/};
const solves204={teddy:/giving (?:Mr Buttons|Ellie) a great big hug/,treasure:/pulled it out together/,duckling:/had an idea\. "The footprints go this way/,lullaby:/cosiest place/,trick:/clapped and clapped|stomped and stomped|clap him on|bet you cannot count/,den:/fell down flat/,alien:/big red button shone/};
if(tries204[bk]){const ti204=P.findIndex(t204=>tries204[bk].test(t204)),si204=P.findIndex(t204=>solves204[bk].test(t204));
if(ti204<0)add('204 no failed try',k);else{if(si204>=0&&ti204>si204)add('204 failed try after the find/solve',at(ti204));if(!/\?$/.test(P[ti204].trim()))add('204 failed try does not end on a hook',at(ti204));if(/\bSam\b|wish jar|clicked (?:his|her|their) fingers|Goodnight/.test(P[ti204]))add('204 failed try spends a later thing',at(ti204));if(P.filter(t204=>tries204[bk].test(t204)).length>1)add('204 failed try stands twice',at(ti204))}}}
{ // 205: V4.156 - research B: two planted rich words per telling, introduced in a fitted scene and repeated in a different paragraph, and one echo line mirroring the opening, changed by the adventure, before the goodnight cluster with the goodnight last and the Easy never explained.
const words205={teddy:[],treasure:['shimmering'],duckling:['downy','rippling'],lullaby:['melody','drowsy'],trick:['patient','gleeful'],den:['sturdy','shelter'],alien:['luminous','voyage']};
const changed205={teddy:/exploring had meant (?:chanting very loudly|tiptoeing) and following the footprints/,treasure:/exploring had meant pulling together/,duckling:/exploring had meant going slowly/,lullaby:/exploring had meant listening for the last note/,trick:/exploring had meant being patient, then clever/,den:/exploring had meant building bit by bit/,alien:/exploring had meant catching starlight in a jar/};
if(words205[bk]){let li205=P.length-1;while(li205>0&&/^🤔/.test(P[li205]))li205--;
for(const w205 of words205[bk]){const hits205=P.filter(t205=>new RegExp('\\b'+w205+'\\b','i').test(t205)).length;if(hits205<2)add('205 rich word not repeated in contexts: '+w205,k)}
const last205=P[li205]||'',open205=P[0]||'';
if(bk!=='treasure'){if(/loved to explore/.test(open205)?!/still loved to explore\./.test(last205):!/was just the same\./.test(last205))add('205 echo does not mirror the opening',at(li205));
if(!changed205[bk].test(last205))add('205 echo not changed by the adventure',at(li205));}   // V4.170: Laurence cut the treasure echo (still-love-to-explore to keepsake tune) and the keepsake rich word with it
const ei205=last205.search(/still loved to explore\.|was just the same\./),ci205=last205.search(/had a warm drink|brushed (?:their|his|her) teeth|goodnight cuddle|tucked up|eyes were closed|mumbled|Where did the magic come|fast asleep|fell asleep|Sweet dreams|happily ever after|called an Easy/);
if(ei205>=0&&ci205>=0&&ei205>ci205)add('205 echo inside the goodnight cluster',at(li205));
if(/Easy (?:means|meant)|called an Easy because/.test(P.join(' ')))add('205 the Easy explained',at(li205))}}
{ // 206: V4.157 - research C: length watch and read-aloud grading are a tool/report (tools/checks/researchC_detector.js), never story shortening by force - quality before length stands, so length raises flags for the grader, not faults here. This guard holds only the hard read-aloud breaks and the parent note: no tongue-twister cluster of five distinct same-cluster words, no stumble repeat, no duplicated scene, sentence-length variation not flat, and the parent note carries one fitted recall/distancing prompt saved for tomorrow's reread, never mentions an Easy, and never leaks into the paragraphs (grown-up eyes only: not read aloud, not recorded, not saved with the story text).
const seven206=['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(bk);
if(seven206){const paras206=P.filter(t206=>!/^🤔/.test(t206)),lens206=[];
paras206.forEach((t206,j206)=>{for(const sent206 of (t206.replace(/\b(Mr|Mrs|Ms|Dr|St)\./g,'$1\u0001').match(/[^.!?]+[.!?]+["'”]?/g)||[t206])){const ws206=(sent206.match(/[A-Za-z0-9'’-]+/g)||[]).map(y206=>y206.toLowerCase());lens206.push(ws206.length);
for(let k206=1;k206<ws206.length;k206++)if(ws206[k206]===ws206[k206-1]&&['the','and','to','of','a','an','in','is','it'].includes(ws206[k206]))add('206 stumble repeat: '+ws206[k206],at(j206));
const cl206={};for(const y206 of new Set(ws206)){if(y206.length<4)continue;const m206=y206.match(/^(sh|ch|th|st|sp|sk|sc|sl|sm|sn|sw|tr|dr|br|cr|fr|gr|pr|cl|fl|gl|pl|bl)/);if(m206)cl206[m206[1]]=(cl206[m206[1]]||0)+1}
if(Math.max(0,...Object.values(cl206))>=5)add('206 tongue-twister cluster',at(j206)+': '+sent206.slice(0,110))}});
const mean206=lens206.reduce((a206,b206)=>a206+b206,0)/Math.max(1,lens206.length),sd206=Math.sqrt(lens206.reduce((a206,b206)=>a206+(b206-mean206)**2,0)/Math.max(1,lens206.length));
if(sd206<2)add('206 flat sentence-length variation sd '+sd206.toFixed(2),k);
const stop206=new Set('the and was were with then they them that this from into over under she he her his had has have been would could there their what when where which while about after before'.split(' '));
const sets206=paras206.map(t206=>new Set((t206.match(/[A-Za-z0-9'’-]+/g)||[]).map(y206=>y206.toLowerCase()).filter(y206=>y206.length>3&&!stop206.has(y206))));
for(let i206=0;i206<paras206.length;i206++)for(let j206=i206+1;j206<paras206.length;j206++){const a206=sets206[i206],b206=sets206[j206];if(a206.size<15||b206.size<15)continue;let inter206=0;for(const y206 of a206)if(b206.has(y206))inter206++;if(inter206/(a206.size+b206.size-inter206)>0.55)add('206 duplicated scene p'+(i206+1)+'/p'+(j206+1),k)}
if(typeof parentNote==='function'){const note206=parentNote(s);
if(!/Save questions for tomorrow\. If you read it again then, ask: "/.test(note206))add('206 parent note has no tomorrow prompt',k+': '+note206.slice(0,120));
if(/\bEasy\b/.test(note206))add('206 parent note mentions an Easy',k);
const q206=(note206.match(/ask: "([^"]+)"/)||[])[1];if(q206&&paras206.join(' ').includes(q206))add('206 tomorrow prompt leaked into the story',k);
if(/Save questions for tomorrow/.test(paras206.join(' ')))add('206 parent note leaked into the story',k)}}}

{ // 169: V4.120 - Laurence's deferred festive lullaby ending: sleep stands, the chosen celebration is named as they fall asleep and deferred to another day; a grown-up along promises in the same unheard whisper as the magic answer; no grown-up, no guide is dragged into the bedroom to promise; the goodnight stays last.
const pl169=s.plan||{},T169=P.join(' '),def169=pl169.deferredEnding||'';
if(def169){const words169={party:/Oh, we didn't have the party\?/,dance:/Oh, we didn't have the dance\?/,gifts:/Oh, we didn't swap our presents\?/,picnic:/Oh, we didn't have the picnic\?/,fireworks:/Oh, we didn't have the fireworks\?/,singsong:/Oh, we didn't have the sing-song\?/}[def169];
if(bk!=='lullaby'||pl169.ending!=='sleep')add('169 a deferred festive ending is not a sleeping lullaby',k);
if(!words169||(T169.match(/Oh, we didn't/g)||[]).length!==1||!words169.test(T169))add('169 the chosen celebration is not named once as they fall asleep',k+': '+def169);
const at169=T169.search(/Oh, we didn't/),second169=/Can we have (it|them) another day\?/.test(T169),wantSecond169=(pl169.heroes||[]).length>1||!!pl169.papa||!!pl169.friend;
if(second169!==wantSecond169)add('169 the another-day line does not follow the cast',k+': heroes '+(pl169.heroes||[]).join(',')+' papa '+pl169.papa+' friend '+pl169.friend);
if(pl169.papa){const promise169=T169.indexOf('We just have to decide which.'),whisper169=T169.search(/Perhaps it came from a (wizard|fairy|witch|lizard|dairy|sandwich)\./);
if(!(promise169>at169&&whisper169>promise169&&/did not hear (him|her)\. (They were|He was|She was) already fast asleep\./.test(T169)))add('169 the grown-up promise and magic whisper are not one unheard answer',k)}
else if(/We just have to decide which/.test(T169))add('169 a promise is made with no grown-up along',k);
if(!/(Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?$/.test(P[P.length-1]||''))add('169 the goodnight is not last',k)}
else if(/Oh, we didn't have the (party|dance|picnic|fireworks|sing-song)\?|Oh, we didn't swap our presents\?|We just have to decide which/.test(T169))add('169 a deferred celebration is named where none was chosen',k)}
{ // 170: V4.121 - nobody does another's promised job. Where the guide promised to show the party around, the tour is the guide's alone; the grown-up who came along leads the way there and looks after the children, and never tours, shows them around, or points out the sights first (Laurence, 2026-12-12: "Papa gives them a tour, but they are going there for the owl to give them a tour"). Joining the guide's tour is not conducting it: the wax grown-up mishearing the guide's place-names, and pointing at a child for the Mike line, stand.
const pl170=s.plan||{},T170=P.join(' '),seven170=['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(bk);
if(seven170&&pl170.papa){const esc170=String(pl170.papa).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
if(new RegExp('\\b'+esc170+' (knew [^.]* well, and showed|showed [^.]* around|showed [^.]* best places|pointed (out|along)|took [^.]* to the (cave under|still lake|sunny glade))').test(T170))add('170 the grown-up gives the guide\'s promised tour',k);
if(bk==='lullaby'&&pl170.place==='forest'&&(!/Old Owl showed [^.]* around the forest\. First came /.test(T170)||!/Then Old Owl showed [^.]* cosy hollow/.test(T170)))add('170 Old Owl does not give the full forest tour with a grown-up along',k)}}
{ // 171: V4.122 - opening variants from life (Laurence, 2026-12-12: fed up with the red door). One home plan per story for people-children: lane house, front/back bedroom with bunk or single beds and the grown-up in the other bedroom, a camp on the floor tonight, the big white van slept in instead, staying-with-the-grown-up charity-shop days, the red door one rare variant. Tonight's bedroom and bed agree from first line to goodnight; van and charity need the grown-up along; camp and van rest where a friend travels; a solo child never has bunk beds; the red door stands only where it was drawn.
const pl171=s.plan||{},T171=P.join(' '),open171=P.slice(0,3).join(' '),close171=P.slice(-2).join(' '),hk171=pl171.home||'';
if(hk171){const room171=(open171.match(/slept in the (front|back) bedroom/)||[])[1];
if((hk171==='bedrooms'||hk171==='camp')&&!room171)add('171 the bedroom plan names no bedroom at the opening',k);
if(hk171==='camp'&&(/camp on the floor/.test(open171)||!/made a camp on the (front|back) bedroom floor, just for fun/.test(close171)||(pl171.ending==='sleep'&&!new RegExp('camp on the '+room171+' bedroom floor').test(close171))||new RegExp('camp on the '+(room171==='front'?'back':'front')+' bedroom floor').test(close171)||pl171.friend))add('171 the camp is not planted, landed in, or rests with a friend',k);
if(hk171==='bedrooms'&&(/camp on the (front|back) bedroom floor|beds? in the big white van/.test(close171)))add('171 the bedrooms close lands in a camp or van',k);
if(hk171==='van'&&(!/Tonight was a van night/.test(open171)||!/big white van/.test(close171)||!pl171.papa||pl171.friend))add('171 the van night is not planted, landed in, or honestly cast',k);
if(hk171==='charity'&&(!/Animal Hospital charity shop/.test(open171)||!/two toys/.test(open171)||!/gently snoring in public/.test(open171)||!pl171.papa))add('171 the charity-shop memory is incomplete or has no grown-up',k);
if((pl171.heroes||[]).length===1&&/bunk beds/.test(open171))add('171 a solo child has bunk beds',k);
if(hk171!=='reddoor'&&/red front door/.test(T171))add('171 the red door stands where it was not drawn',k);
if(hk171==='reddoor'&&!/red front door/.test(open171))add('171 the red-door variant names no red door',k)}}
{ // 172: V4.123 - Nicola's den fault classes (Laurence, 2026-12-12). Honest clock (snow all day, evening now; the snowman built and waved goodnight to, never furniture); no ordinary vehicle inside a magical land (edge, door, whole party named through and back to the waiting vehicle; the den guide met as arranged at the door); den tour of wonder before materials in every place, site named before the signpost choice; a taught song sung at every appearance; no presents materialising (found in the place, fitted to place and season); no announced narrator conclusion.
const pl172=s.plan||{},T172=P.join(' '),magic172=['fairyland','giantland','witchland','pudding','faraway','dino'].includes(pl172.place),ord172=pl172.transport&&!['secret','carpet','broom'].includes(pl172.transport);
if(/had a present ready|present ready too/.test(T172))add('172 a present materialises ready-made',k);
if(/, and it was\./.test(T172))add('172 an announced narrator conclusion stands',k);
if(pl172.season==='snow'&&(!/snowed all day|Snow had fallen all day/.test(T172)||!/goodnight to the snowman/.test(T172)||/daisy chain/.test(T172)))add('172 the snow clock, snowman or gift is dishonest',k);
if(pl172.place==='pudding'&&/daisy chain/.test(T172))add('172 a daisy chain stands in Pudding Land',k);
if(magic172&&ord172&&(!/went through, one by one/.test(T172)||!/went back through/.test(T172)))add('172 an ordinary vehicle enters a magical land with no threshold seen',k);
if(bk==='den'){P.forEach((t172,j172)=>{if(/Bit by bit, and side by side/.test(t172)&&!/sang/.test(t172))add('172 the den song is said or whispered, not sung',at(j172))});
const g172=P.findIndex(t=>/gathered (long|big|fresh|soft|plenty)/.test(t)),tour172=P.findIndex(t=>/showed .* around|started .* tour|tour of the forest/.test(t));
if(g172>=0&&(tour172<0||tour172>g172))add('172 den materials gathered before the tour of wonder',k);
if(pl172.place!=='forest'){const sp172=P.findIndex(t=>/signpost/i.test(t)),site172=P.findIndex(t=>/best place for a den/.test(t));if(sp172>=0&&(site172<0||site172>sp172))add('172 the den signpost choice stands before the site is named',k)}
if(magic172&&ord172&&pl172.helper&&!/was waiting beside it\. [A-Z][a-z]+ was waiting just as/.test(T172))add('172 the den guide is not met as arranged at the door',k)}
{if(/wandered off down/.test(T172)&&(!/noticed at once/.test(T172)||!/had not gone far/.test(T172)||!/head was full of/.test(T172)||!/was not listening/.test(T172)))add('173 signpost wander without curiosity, noticing or quick return',k)}
{ // 174: V4.125 - realistic children, BUT negates, and the second child's Encore answer (Laurence, 2026-12-12).
if(/was always kind, always curious, and always ready for fun/.test(T172))add('174 the one-dimensional angel line stands',k);
if(/(could be stubborn sometimes|got cross very quickly|could be very noisy|did not like waiting|liked to be in charge|felt shy with new people|did not always listen)/.test(T172)&&!/\. But /.test(T172))add('174 a child fault stands with no But to negate it',k);
const enc174=T172.indexOf('"Encore!"'),yeah174=T172.indexOf('"Yeah, more!"');
if(enc174>=0&&(pl172.heroes||[]).length>1&&!(yeah174>enc174))add('174 the second child does not answer the Encore',k);
if((pl172.heroes||[]).length<2&&yeah174>=0)add('174 a solo child is given a second Encore voice',k)}
{ // 175: V4.126 - the lullaby tour plants the Bird (Laurence, 2026-12-12: "it builds up towards building a den. Then suddenly it is about the lullaby bird"). The premise promises her song, the guide's tour shows her song reaching every stop, her home at the cosiest place and her perch, and only then the silence; the cosiest place never stands bare as a den site, and the start does not re-explain the song.
if(bk==='lullaby'){const tour175=P.findIndex(t=>/showed .* around/.test(t)),home175=P.findIndex(t=>/That is the Lullaby Bird's home/.test(t)),sil175=P.findIndex(t=>/[Tt]here was no song at all/.test(t));
if(!/would hear the Lullaby Bird sing .* to sleep/.test(T172))add('175 the premise does not promise the Lullaby Bird\'s song',k);
if(tour175<0||!/Her song reaches every one of them/.test(P[tour175])||home175<0||!/There sat the Lullaby Bird herself/.test(P[home175])||!/Every night, she sings from there/.test(P[home175]))add('175 the tour does not plant the Bird herself, her song, her home and her perch',tour175>=0?at(tour175):k);
if(sil175>=0&&(tour175<0||tour175>sil175||home175>sil175))add('175 the silence comes before the tour plants the Bird',k);
if(tour175>=0&&/cosiest place/.test(P[tour175]))add('175 the cosiest place is announced on the tour, unearned',at(tour175));
if(home175>=0&&/cosiest place/.test(P[home175]))add('175 the cosiest place is announced at the home, unearned',at(home175));
P.forEach((t175,j175)=>{if(/cosiest place/.test(t175)&&!/Lullaby Bird/.test(t175))add('175 the cosiest place stands bare, a den site with no Bird',at(j175))});
if(/Every night, the Lullaby Bird sang a song|led (them|him|her) to find her/.test(T172))add('175 the start re-explains the song, or switches abruptly to the Bird',k)}}
{ // 178: V4.129 - Laurence's lullaby reader notes (2026-12-12): every tour stop's wonder told; the Bird met at the perch the tour planted (the whispering tree in a faraway land, pirates and puddings); looking around, seeing a path and deciding, to a signpost naming Lost Note and the promise place; the first three notes searched and listened for; the datum heard, heading back the way they came, the child naming the cosiest place; the home comforting the note; the guide leading back to the transport they came by, named, goodbye there. Fault classes killed: another friend with no first friend, the cosiest place announced twice before the solve, notes found with no searching shown, senses crossed after listening, a sparkly branch or path from nowhere.
if(bk==='lullaby'){const pl178=s.plan||{},T178=T172;
if(/another friend|I saw the last note|sparkly branch/.test(T178))add('178 another friend, a seen note after listening, or a sparkly branch stands',k);
const tour178=P.findIndex(t=>/showed .* around/.test(t));
if(tour178<0||!/First came /.test(P[tour178])||!/Then came /.test(P[tour178])||!/Last came /.test(P[tour178])||P[tour178].length<220)add('178 a tour stop stands bare, its wonder untold',tour178>=0?at(tour178):k);
if(pl178.place==='faraway'&&(!/whispering tree/.test(T178)||!/secrets, and stories about pirates and puddings/.test(T178)||!/hollow in the whispering tree/.test(T178)))add('178 the faraway whispering tree, its stories or its hollow is missing',k);
if(!/looked all around/.test(T178)||!/saw the [^.]* ahead/.test(T178)||!/Let's follow that path/.test(T178)||!/One sign said Lost Note\. The other sign said /.test(T178)||!/"Lost Note!" said/.test(T178))add('178 the path is not looked for, seen and decided on, or the arms do not name the search',k);
if(!/looked all round/.test(T178)||!/listened very hard/.test(T178)||(T178.match(/Very faintly came/g)||[]).length!==3)add('178 the first three notes are found with no searching shown',k);
if(!/stopped and listened/.test(T178)||!/heard (the last note|it) go/.test(T178)||!/heading back the way we came/.test(T178)||!/That is the cosiest place/.test(T178))add('178 the datum is not heard heading back, or the child does not name the cosiest place',k);
if((T178.match(/cosiest place/g)||[]).length!==1)add('178 the cosiest place is named '+(T178.match(/cosiest place/g)||[]).length+' times, not once in the solve',k);
if(!/telling the lost note that everything would be alright in the morning/.test(T178))add('178 the home does not comfort the lost note',k);
const veh178={train:/to the steam train/,balloon:/to the hot-air balloon/,bike:/to the bikes?\b/,car:/to the little red car/,horse:/to Chestnut/,tractor:/to the big green tractor/,boat:/to the (?:motor )?boat/,rocket:/to the silver rocket/,plane:/to the little blue plane/,hovercraft:/to the bright orange hovercraft/,submarine:/to the little yellow submarine/,carpet:/to the magic carpet/,broom:/to the broomstick/,secret:/to the Secret Way|to the (leaf|back) door/}[pl178.transport];
const lead178=P.findIndex(t=>/When it was time to set off for home/.test(t));
if(veh178&&pl178.place!=='garden'&&!(lead178>=0&&veh178.test(P[lead178])&&/Goodbye,/.test(P[lead178])))add('178 the lead-back does not end at the transport they came by, goodbye there',lead178>=0?at(lead178):k);
if(/always kind, always curious, and always ready for fun/.test(T178))add('178 the one-dimensional angel line stands',k)}}
{ // 176: V4.127 - life stock (Laurence, 2026-12-12): small dangers on the way with the grown-up earning the looking-after, lost things travelling into the future at the rushed leaving (an Easy where Papa is along, never explained), Friday-swimming ears shouting rhyme families, and the Magic Diary read as Dairy. Occasional, fitted to place/transport/cast or resting; never in the guide's tour or the solve.
const pl176=s.plan||{},T176=P.join(' '),life176=pl176.life||'';
if(/easy come/i.test(T176))add('176 the Easy is explained',k);
if(life176&&!pl176.papa)add('176 a life beat stands with no grown-up along',k);
if(life176.startsWith('danger:')&&pl176.transport&&pl176.transport!=='bike')add('176 a danger stands on a vehicle journey',k+': '+pl176.transport);
if((life176.startsWith('lost:')||life176.startsWith('swim:'))&&pl176.place==='garden')add('176 a leaving beat stands for the garden',k);
if(life176.startsWith('swim:')&&((pl176.heroes||[]).length<2||bk==='duckling'||!/swam every Friday/.test(T176)||!/Pop! The water came out/.test(T176)))add('176 swim ears without two children, Friday swimming or the pop',k);
if(/"An Easy," said/.test(T176)&&pl176.papa!=='Papa')add('176 an Easy is named where Papa is not along',k);
if(/Why is it called an Easy/.test(T176)){const q176=T176.indexOf('Why is it called an Easy'),a176=T176.indexOf('did not answer',q176),l176=T176.indexOf('left the room',q176);
if(!life176.startsWith('lost:')||pl176.papa!=='Papa'||!(q176<a176&&a176<l176)||!/(Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?$/.test(P[P.length-1]||''))add('176 the Easy ending is misplaced, explained or not before the goodnight',k)}
if(life176.includes('cutknee')&&!(T176.indexOf('antiseptic cream')>=0&&T176.indexOf('antiseptic cream')<T176.indexOf('put on a plaster')))add('176 a cut knee without cream before plaster',k);
if(life176.includes('+shop')&&!/two boxes of plasters, not one/.test(T176))add('176 the shop errand does not buy two boxes',k);
if(life176.includes('+envy')&&!/I want one too/.test(T176))add('176 plaster envy stands without the wanting',k);
if(life176==='danger:snake'&&!/had not bitten anybody/.test(T176))add('176 the snake does not rest at a hiss',k);
if(pl176.diary&&(!/My Magic Diary/.test(T176)||!/My Magic Dairy/.test(T176)||!/didn't know you had cows/.test(T176)||bk==='duckling'||life176.startsWith('lost:')))add('176 the Magic Diary is incomplete, in the duckling, or crowds a lost thing',k)}
{ // 177: V4.128 - life stock part 3b (Laurence, 2026-12-12): children's worries shown at their cause and handled kindly (needing a wee, performing loved and hated, being boasted about, hating the food given, wanting a best friend answered by being chosen and choosing back); parents are people (mistakes mended, small sacrifice shown never announced, plans failing kindly, limited money); close variants (overtired and settled at last, the night visitor waking the deeply asleep grown-up and walked back or squeezed in, hidden regret after the children are asleep). Occasional, fitted to cast/place/transport or resting; the goodnight stays last, the whisper order honest, nobody asleep then answering without being woken first. The parent note is computed at render and never stands in the story text.
const pl177=s.plan||{},T177=P.join(' '),w177=pl177.worry128||'',par177=pl177.parent128||'',cl177=pl177.close128||'';
if((w177||par177||cl177)&&!pl177.papa)add('177 a part-3b beat stands with no grown-up along',k);
if(w177.includes('nopayoff'))add('177 a best friend is wanted and never answered by choosing',k);
if(w177==='bestfriend+payoff'){const a177=T177.indexOf('I wish I had a best friend'),b177=T177.indexOf('Will you be my friend?'),c177=T177.indexOf('And will you be mine?');if(!(a177>=0&&b177>a177&&c177>b177)||bk==='duckling'||bk==='alien')add('177 the best friend is handed over, not chosen and choosing back',k)}
if(w177.startsWith('toilet')&&(!/did not make a fuss/.test(T177)||!/Much better/.test(T177)))add('177 needing a wee is fussed over or left unrelieved',k);
if(w177==='toilet'&&pl177.transport&&pl177.transport!=='bike')add('177 a tree wee stands on a vehicle journey',k+': '+pl177.transport);
if(w177==='toilet-train'&&pl177.transport!=='train')add('177 a train toilet stands off the train',k);
if(w177==='toilet-car'&&pl177.transport!=='car')add('177 a layby wee stands out of the car',k);
if(w177==='performing'&&((pl177.heroes||[]).length<2||!/Nobody will make you/.test(T177)))add('177 performing is not loved by one, hated by another, and unforced',k);
if(w177==='boasted'&&!/I was showing off/.test(T177))add('177 boasting about a child is not stopped with a sorry',k);
if(w177==='food'&&!/You do not have to like everything/.test(T177))add('177 hated food is forced',k);
if(par177.startsWith('mistake')&&!/Grown-ups get lost too/.test(T177))add('177 a grown-up mistake is not mended with a sorry',k);
if(par177.startsWith('sacrifice')&&!/very small crumbs/.test(T177))add('177 a small sacrifice is announced or incomplete',k);
if(par177==='planfail'&&!/Bench hot chocolate/.test(T177))add('177 a failed plan does not end kindly',k);
if(par177==='money'&&!/counted .* coins/.test(T177))add('177 limited money is not shown small',k);
if(cl177){const wh177=T177.search(/Perhaps it came from a (wizard|fairy|witch|lizard|dairy|sandwich)/);
if(pl177.deferredEnding||/Why is it called an Easy/.test(T177)||pl177.ending==='happily')add('177 a close variant crowds a settled close',k);
if(wh177<0)add('177 a close variant stands with no whispered exchange',k);
if(cl177==='overtired'){const kk177=T177.indexOf('kicked the blanket right off');if(!(kk177>=0&&kk177<wh177)||!/did not get cross back/.test(T177))add('177 overtired kicking-off is misplaced or met with crossness',k)}
if(cl177.startsWith('visitor')){const sn177=T177.indexOf('snoring gently'),wk177=T177.indexOf('woke up slowly');if(!(/Hours later/.test(T177)&&sn177>wh177&&wk177>sn177))add('177 the night visitor does not wake the grown-up before any answer',k)}
if(cl177==='regret'){const st177=T177.indexOf('sat a little longer'),bt177=T177.indexOf('I shall do better');if(!(st177>wh177&&bt177>st177))add('177 hidden regret does not sit after sleep, before the goodnight',k)}
if(!/(Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?$/.test(P[P.length-1]||''))add('177 the goodnight is not last',k)}
if(/For the grown-up|not read aloud|Read Bertram like pantomime|wrong names with great confidence/.test(T177))add('177 the parent note stands inside the story text',k)}
{const sn172=T172.search(/\b(Papa|Mama|Gina) (was already snoring|was fast asleep|fell asleep|was already asleep)\b/),wh172=T172.indexOf('Perhaps it came from');if(sn172>=0&&wh172>=0&&sn172<wh172)add('172 the grown-up is asleep first and then answers',k)}
if(bk==='teddy'&&pl172.place!=='museum')P.forEach((t172,j172)=>{if(/Tiptoe, tiptoe/.test(t172)&&!/sang|singing/.test(t172))add('172 the tiptoe song is not sung',at(j172))})}
(ORDER[k]||[]).forEach(([a,b])=>{const ia=f(a),ib=f(b);if(ib>=0&&(ia<0||ib<ia))add('1 goal used before it is introduced',at(ib))});
if(Q.step){const sks=[Q.step,...(Q.steps||[])].map(x=>String(x).toLowerCase().replace(/^(a|an|some|the) /,'').slice(0,20));P.forEach((t,j)=>{if(j&&/wanted to stop/.test(t)&&sks.some(x=>P[j-1].toLowerCase().includes(x)))add('2 feeling overtaken by a hopeful find',at(j))})}
if(SETTLE[k]){const st=f(SETTLE[k]);if(st>=0)for(let j=st+1;j<P.length;j++)if(LIVELY.test(P[j])){add('3 lively after settled',at(j));break}}
P.forEach((t,j)=>{if(DAY.test(t))add('4 daytime in an evening story',at(j));if(/\b(said|whispered) it out loud\b/.test(t)&&!/"/.test(t))add('5 worry said but not spoken',at(j))});
const w=sg.findIndex(x=>/^nwon/.test(x)),h=sg.findIndex(x=>/^nhelp/.test(x)),m=sg.findIndex(x=>/^nmeet/.test(x));if(h>=0&&w>=0&&h<w)add('6 naughty helps before being won over',at(h));if(m>=0&&w>=0&&m>w)add('6 naughty met after being won over',at(m));
const ci=sg.findIndex(x=>/^cstart/.test(x)&&!/struggle/.test(x)),mi=sg.findIndex(x=>/^cmend/.test(x));if(ci>=0&&mi>ci+1&&!/birthday/.test(k))add('6 something happens while fallen out',at(ci+1));
if(k==='tries'){const a=f(/That was two tries/),b=f(/third try|Third time lucky/);for(let j=a+1;a>=0&&j<b;j++)if(/\b(tried|reach(ed)? (up|for)|jump(ed)? up|climb(ed)? up)\b/i.test(P[j])&&!/one more try|next try|give up|Two tries already|try, try, try/i.test(P[j]))add('1 an extra try spoils the count',at(j))}
if(k==='easter'){const sv=P.filter(t=>/only the golden one is (still hiding|left)/.test(t)).length;if(sv>1)add('1 the count made twice (hero moment spent)',k);if(P.some(t=>/has found all seven painted ones/.test(t))&&sv)add('1 the count given away by the start',k)}
if(k==='oops'){const cf=f(/[WI]e? ?hid it|We hid it|I hid it/);if(f(/somewhere high/)>=0&&P.slice(cf>=0?cf:0).some(t=>/in plain sight, where everyone/.test(t)))add('1 searched high, then found high',k);const cl=f(/a clue to where the hat was hidden/);if(cl>=0&&!P.slice(cl+1).some(t=>/remembered the clue/.test(t)))add('8 a find nobody uses (dangling)',k);for(let j=0;cf>=0&&j<cf;j++)if(/(found|there was|there it was)[^.]{0,30}\bthe hat\b/i.test(P[j])&&!/wasn't|nowhere|not there|couldn't|clue|feather/.test(P[j]))add('1 the hat found before owning up',at(j))}
if(bk==='echo'&&P.some(t=>/Twice is a place talking|Two echoes mean a hollow|One answer is a wall\. What/.test(t)))add('9 a helper sends the conclusion (HERO)',k);if(bk==='echo'&&!P.some(t=>/Once is a wall|One answer is a wall," said|That's a place, talking/.test(t)))add('9 the child never draws the conclusion (HERO)',k);
{const C9={comet:/It's the beginning, laid backwards/,shrinkgiant:/Toes down, heels up/,shadow:/A shadow is only a light with something standing in its way/,recipe:/Written, then dried!/,staircase:/The moths know!/,postbox:/Stepping stones made of days!/,upsidedown:/Then the map has to turn!/,bell:/Too high for grown-up ears, but not for grown-up skin!/,compass:/belong to whoever has been eating it!/};if(C9[bk]&&sg.some(x=>/#found$/.test(x))&&!P.some(t=>C9[bk].test(t)))add('9 the child never draws the conclusion (HERO)',k)}
{const hh=f(/lived happily ever after/),ho=P.findIndex(t=>/Home at last|Back home/.test(t));if(hh>=0&&ho>hh)add('10 happily ever after before home',at(hh));if(hh>=0&&/(Goodnight|Good night|Night night|Sweet dreams)[^"]*happily ever after/.test(P[hh]))add('10 happily ever after after a farewell',at(hh))}
{const ti=f(/^Then the (light began to thin|moon heaved itself over)\b/),sc=[].concat(Q.solve||[]).filter(z=>typeof z==='string').map(z=>z.split(/\{[^}]+\}/).sort((x,y)=>y.length-x.length)[0].slice(0,40)).filter(x=>x.length>12),si=ti<0?-1:P.findIndex((t,j)=>j>ti&&sc.some(c=>t.includes(c)));if(ti>=0&&si>=0&&si-ti-1>5)add('11 timer too early (more than 5 beats before the solve)',at(ti)+' beats='+(si-ti-1))}
{const EV={postbox:[/sack had a hole in the corner|read the address on a fallen letter/,/lying in a dotted line/],comet:[/I found the far end of your sparkle trail|brushing sparks off/,/stopped walking and started noticing/],shrinkgiant:[/studied the smallest print|looked at the (toe )?prints, and then looked all around/,/marching away in a great, confident line/]};if(EV[k]){const h=f(EV[k][0]),e=f(EV[k][1]);if(h>=0&&(e<0||h<e))add('12 a helper handles evidence before it is found',at(h))}}
if(k==='recipe'&&P.filter(t=>/(pointed straight to|found|there was) (a )?(smooth )?blank recipe page/.test(t)).length>1)add('1 the page found twice',k);
// V4.12: the cast ledger (Muse takeover, state-model correction). Presence is a state: everyone who enters must be accounted for at the close.
// 13: a travelling friend who is never farewelled, bedded or named near the end has vanished from the ledger
{const pl=s.plan||{},fn=pl.friend;if(fn){const fi=P.map((t,j)=>t.includes(fn)&&!/^🤔/.test(t)?j:-1).filter(x=>x>=0);if(fi.length){const tail=P.slice(-3).join(' ');if(!P.slice(fi[fi.length-1]).some(t=>t.includes(fn)&&/(waved goodbye|went on (his|her) way|curled up|snuggled|settled|goodnight in words|said goodnight|fell asleep|fast asleep)/.test(t)))add('13 friend vanishes at the close (no exit)',at(fi[fi.length-1]));const f0=fi[0];if(!/best friend|always came|coming too|came too|joined|was coming/.test(P[f0]))add('16 friend acts before entering',at(f0));}}}   // V4.13: the exit scan runs from her last mention, not a fixed last-4 window - listener questions and join-in beats lengthen the close, and a correctly placed exit was falling outside the window (Muse takeover)
// 14: a naughty one who was won over must be waved off, or still be present near the close (text-based: seg and para indices drift apart wherever glue is used)
{const pl=s.plan||{},nk=pl.naughty,nn=nk&&kit.naughty[nk]?(kit.naughty[nk].name||''):'';if(nn&&sg.some(x=>/^nwon/.test(x))){const li=P.map((t,j)=>t.includes(nn)?j:-1).filter(x=>x>=0).pop();if(li!=null&&li<P.length-3&&!P.some(t=>t.includes(nn)&&/(waved goodbye|went on (his|her) way)/.test(t)))add('14 won-over naughty one vanishes (no exit)',at(li));}}
// 17: a farewell is final - nobody waves goodbye twice
{const pl=s.plan||{},nk=pl.naughty,nn=nk&&kit.naughty[nk]?(kit.naughty[nk].name||''):'';if(nn&&P.filter(t=>t.includes(nn)&&/waved goodbye/.test(t)).length>1)add('17 a farewell said twice',k);}
// 18: a farewell is final in position too - the helper may not act or speak after her "Before going home" farewell (listener questions and the duckling goodbye crowd line do not count as acting)
{const pl=s.plan||{},hs2=pl.helper;if(hs2){const fw=P.findIndex(t=>/^Before going home, /.test(t)&&t.includes(hs2));if(fw>=0){const lh=P.map((t,j)=>j>fw&&t.includes(hs2)&&!/^🤔/.test(t)?j:-1).filter(x=>x>=0).pop();if(lh!=null)add('18 helper farewell before her last act (farewell out of position)',at(fw));}}}
// V4.14 (Step 5): journey and magic classes
// 19: the Secret Way gatekeeper travels with the party from the entrance; the same person may not be introduced again as the place's helper
{const pl=s.plan||{};if(pl.keeper&&pl.helper===pl.keeper&&P.some(t=>t.includes('Nearby lived '+pl.keeper)))add('19 gatekeeper introduced twice (as keeper and as helper)',k);}
// 20: two heroes do not share one body part
{const pl=s.plan||{};if((pl.heroes||[]).length>1&&P.some(t=>/\btheir (hand|paw|nose|foot|head)\b/.test(t)))add('20 two heroes share one body part',k);}
// 21: a power whose use piece is in the story must have been introduced
{const JUNIOR=['staircase','compass','bell','postbox','shrinkgiant','shadow','recipe','echo','upsidedown','clockwork','comet'];const pl=s.plan||{},fn=pl.friend;if(!JUNIOR.includes(k)&&fn&&['Spike','Daisy','Mittens'].includes(fn)&&pl.transport!=='secret'&&!P.some(t=>/began to talk/.test(t))&&P.some(t=>!/goodnight in words/.test(t)&&new RegExp('(said|asked|whispered) '+fn+'\\b|'+fn+' (said|asked|whispered)\\b').test(t)))add('23 a friend speaks with no talking ever established',k+': '+fn);}
// 25: an ending with a scene, once chosen, actually happens (its marker appears outside the listener questions)
{const pl=s.plan||{},E2=kit.endingsList[pl.ending];if(E2&&E2.scene){const M25={party:/party/,dance:/danc/,gifts:/gift|present|soft duck feather|pretty leaf/,picnic:/picnic/,fireworks:/firework/,singsong:/sing-song|the singing went on|sang .* again/,promise:/proper promise|I promise/};const body=P.filter(t=>!/^🤔/.test(t)).join(' ');if(M25[pl.ending]&&!M25[pl.ending].test(body))add('25 chosen ending scene missing',k+': '+pl.ending);}}
// 24: no production text in a story - version comments belong in code comments, never inside a piece string
{if(P.some(t=>/\/\/ V\d|\(Muse|\(Muse takeover\)/.test(t)))add('24 production note leaked into story text',k);}
// 22: two heroes do not share one joint either ("Evie and Noah's elbow")
{const pl=s.plan||{};if((pl.heroes||[]).length>1&&P.some(t=>/\band [A-Z][a-z]+'s (elbow|arm|leg|hand|foot|shoulder|head)\b/.test(t)))add('22 two heroes share one joint',k);}
// V4.17 (Phase 3, random round 1): interaction classes the single-step sweeps could not see
// 26 (V4.21 note; V4.100): the Secret Way keeper's goodbye, spoken in person at the entrance after the return (class 148), is part of the farewell itself, not a beat after it, and is excluded from the later-mention scan.
// 26: the helper may not be mentioned (outside listener questions) after ANY farewell form - the hug goodbye and the place goodnight exchange, not only the "Before going home" paragraph class 18 watches
{const pl=s.plan||{},hs2=pl.helper;if(hs2){const esc26=hs2.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),fw=P.findIndex(t=>t.includes(hs2)&&!/waved to the duckling/.test(t)&&(/^Before going home,/.test(t)||/time to say goodbye/.test(t)||new RegExp('(said goodbye to|waved to|said goodnight to) '+esc26+'\\b').test(t)||new RegExp('"Goodnight[^"]*," said '+esc26+'\\b').test(t)||new RegExp(esc26+' smiled\\. "Goodnight').test(t)));if(fw>=0){const lh=P.map((t,j)=>j>fw&&t.includes(hs2)&&!/^🤔/.test(t)&&!/"Goodnight|went back indoors|said goodbye to|waved goodbye|waving goodbye/.test(t)?j:-1).filter(x=>x>=0).pop();if(lh!=null)add('26 helper mentioned after her farewell (any form)',at(lh));}}}
// 27: the fireworks continuation wording presupposes a display already begun
{P.forEach((t,j)=>{if(/still the fireworks went on/.test(t)&&!P.slice(0,j).some(x=>/firework/i.test(x)))add('27 fireworks went on, but none had begun',at(j));})}
// 28: no long paragraph may appear twice (refrains and join-in lines are short or glued)
{const seen=new Set();P.forEach((t,j)=>{if(t.length>=80&&!/^🤔/.test(t)&&!/\n/.test(t)){if(seen.has(t))add('28 a long paragraph appears twice',at(j));else seen.add(t);}})}
// 29: a friend waved goodbye after she was already accounted for (goodnight in words, or back indoors with the party) is accounted for twice
{const pl=s.plan||{},fn=pl.friend;if(fn){const acc=P.map((t,j)=>t.includes(fn)&&(/goodnight in words/.test(t)||/went back indoors/.test(t))?j:-1).filter(x=>x>=0).pop(),wv=P.map((t,j)=>t.includes(fn)&&/waved goodbye, and went on/.test(t)?j:-1).filter(x=>x>=0).pop();if(acc!=null&&wv!=null&&acc<wv)add('29 friend accounted for twice (exit after her close)',at(wv));}}
// 30: the hero is bedded once, at the end - a "Home at last" paragraph may not follow a paragraph that already snuggled her down or put her to sleep (V4.18, Phase 3 random round 2)
{const ha=P.findIndex(t=>/Home at last/.test(t));if(ha>0&&P.slice(0,ha).some(t=>/snuggled down|fell (fast )?asleep|tucked up in|climbed into (his|her|their) bed/.test(t)))add('30 bedded before Home at last (bedded twice)',at(ha));}
// 31: a friend's waved-goodbye exit is final - she may not be named again afterwards, except by her bed line or in the duckling goodbye (V4.20, junior batch round 1: the exit landed before the helper's farewell, whose crowd waved and spoke with her)
{const pl=s.plan||{},fn=pl.friend;if(fn){const wv=P.map((t,j)=>t.includes(fn)&&/waved goodbye, and went on/.test(t)?j:-1).filter(x=>x>=0).pop();if(wv!=null){const lh=P.map((t,j)=>j>wv&&t.includes(fn)&&!/^🤔/.test(t)&&!/waved to the duckling/.test(t)&&!/settled down|curled up|snuggled|fell asleep|fast asleep/.test(t)?j:-1).filter(x=>x>=0).pop();if(lh!=null)add('31 friend named after her waved-goodbye exit',at(lh));}}}
// 32: a solo hero with nobody else along is 'her' or 'him', never 'them', in a presence tag (V4.20, junior batch round 1)
{const pl=s.plan||{};if((pl.heroes||[]).length===1&&!pl.papa&&!pl.friend&&P.some(t=>/was still with them\./.test(t)))add('32 solo hero called them in a presence tag',k);}
// 33: a helper whose name begins with a small letter ("the Queen") is still capitalised at the start of a sentence, including after a closing quote (V4.22, junior batch round 3)
{const pl=s.plan||{},hs2=pl.helper;if(hs2&&/^[a-z]/.test(hs2)&&P.some(t=>t.includes('." '+hs2)||t.includes('!" '+hs2)||t.includes('?" '+hs2)))add('33 small-named helper lower-case at a sentence start',k);}
// 34: the helper may not be named in NARRATION before her entry (her 'Nearby lived' seed) - a passing mention (a gate chant) is not an entry, and the crowd pass once expanded her into a journey crowd on the strength of one (V4.24, junior campaign loop 1). Quoted speech is stripped: a chant or a sign naming her is a mention, not a presence. No seed = the gatekeeper case (she enters at the gate); the class is silent there.
{const pl=s.plan||{},hn=pl.helper,si=hn?P.findIndex(t=>/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t)&&t.includes(hn)):-1;if(hn&&si>0){const esc=hn.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('\\b'+esc+'\\b');for(let j=0;j<si;j++){const narr=P[j].split(/"[^"]*"/).filter((_,q)=>q%2===0).join(' ');if(re.test(narr)&&!/had planned a trip to .* to see /.test(P[j])&&!/had planned a trip to .*were going to see/.test(P[j])&&!/had asked .* to come/.test(P[j])&&!/who knew about dens, had said/.test(P[j])&&!/were going to .* had asked/.test(P[j])&&!/had said (he|she) would show (them|him|her) how to do it/.test(P[j])&&!/had said (he|she) would be watching for (them|him|her)/.test(P[j])){add('34 helper named in narration before her seed',at(j));break}   // V4.77: one exemption - a planned visit names its purpose ("had planned a trip to the forest to see another friend Old Owl", Laurence's line): a plan is not a presence; she still acts only from her seed, and the crowd pass still keys on the seed   // V4.89: the exemption's second shape - the beach Treasure Hunt's planned trip now states its purpose in its own second sentence ("They were going to see their friend, Clem"), one idea per sentence (Laurence's fourth pass); the same licence, the same ground   // V4.92: the exemption's third shape - the den's premise names the promised teacher ("Their wise friend Old Owl had said he would show them how to do it", Laurence's design): a stated arrangement is not a presence, and the guide still acts only from his seed
}}}
// 35: a farewell may not be said twice - if the promise ending's hug scene farewelled the helper ('time to say goodbye' + 'big hug'), no later paragraph may say goodbye to her again; the V4.25 engine pass strikes the going-home paragraph's goodbye clause, and this class guards it (junior campaign loop 2).
{const pl=s.plan||{},hn=pl.helper;if(hn){const esc=hn.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),hug=P.findIndex(t=>t.includes(hn)&&/time to say goodbye/.test(t)&&/big hug/.test(t));if(hug>=0){const re=new RegExp('said goodbye to '+esc+'\\b');for(let j=hug+1;j<P.length;j++)if(re.test(P[j])){add('35 goodbye said twice after the hug farewell',at(j));break}}}}
// 36: the find paragraph may not pre-stage the powerStep - the adventure's perception (a smell, a ringing, a dancing) belongs to the pointing beats alone; if the find text itself names it, every friend or power beat that points at it afterwards stages the same perception as a second discovery (junior campaign loop 3: the recipe find ended with the lemony smell).
{const pl=s.plan||{},Q2=kit.problems[pl.problem];if(Q2&&Q2.powerStep&&(Q2.ages||[]).includes('junior')){const st=[Q2.step,...(Q2.steps||[])].filter(Boolean);for(let j=0;j<P.length;j++){if(st.some(x=>P[j].includes(x))&&P[j].includes(Q2.powerStep.split(',')[0])){add('36 find paragraph pre-stages the powerStep',at(j));break}}}}
// 37: an event opening is stated once, and it fixes the night - (a) at the garden (home), the season's place paragraph may not announce the occasion a second time ('In the garden, it was Bonfire Night...' after the Bonfire Night opening); (b) when a fixed-night occasion (Bonfire Night, Halloween, Christmas Eve) has opened the story, no paragraph may still begin with the vague 'One evening,'/'One night,' - it is Tonight (Laurence's reader feedback, 2026-12-07).
{const pl=s.plan||{},sn=pl.season;if(sn&&['bonfire','halloween'].includes(sn)&&pl.place==='garden'){const re=new RegExp('it was '+(sn==='bonfire'?'Bonfire Night':'Halloween'),'i');if(P.filter(t=>re.test(t)).length>1)add('37 event stated twice (garden place paragraph restates the opening)',k)}if(sn&&['bonfire','halloween','christmas'].includes(sn)&&P.some(t=>/^One (evening|night), /.test(t)))add('37 vague time phrase after a fixed-night opening (should be Tonight)',k)}
// 38: the helper seed may not promise help - 'Nearby lived X, who knew this place well. She came along to help.' lands before the story's problem exists (the crash, the loss, the muddle all come after), so the helper promises help with nothing yet wrong. The seed establishes her as nearby and knowing the place, and that she came along; the helping attaches when her pieces land (Laurence's reader feedback, 2026-12-07).
{const si=P.findIndex(t=>/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t));if(si>=0&&/came along to help|came to help/.test(P[si]))add('38 helper seed promises help before the problem',at(si))}
// 39: a produced need must be answered in kind - if a beat states a need (Pling: 'I am so hungry', a rumbling tummy), the response in the same beat may not answer a different need (a little rest, feeling braver: the comfort-for-fear answer). Hunger is answered with food, fear with comfort, tiredness with rest (Laurence's reader feedback, 2026-12-07).
{for(let j=0;j<P.length;j++){if(/so hungry|tummy rumbled/.test(P[j])&&/felt a tiny bit braver|for a little rest/.test(P[j])){add('39 hunger answered with a comfort-for-fear beat',at(j));break}}}
// 40: a timer setback ('Then the light began to thin...' / 'Then the moon heaved itself over...') is a mid-story urgency beat: it may never land in the home/ending block. The journey-home pass once mistook the comet timer for the journey home (its first sentence ends '...away from home' and its bridge names the transport) and dragged it to just before the goodnight (loop 4, S12).
{const ti=P.findIndex(t=>/^Then the (light began to thin|moon heaved itself over)\b/.test(t));if(ti>=0){const hi=P.findIndex(t=>/^(Home at last|Back home)|fell asleep with a smile|What was your favourite/.test(t));if(hi>=0&&ti>hi)add('40 timer setback landed in the ending block',at(ti))}}
// 79: V4.65 (launch-gate round 4, 2026-12-08) - the verified residue classes of the V4.63 batches (lg4), story-side: Papa's intro loved "them" with one child (AV: the template now spends {heroThem}); the biggest smile spent twice in one story (AW2); the carpet carrying a solo traveller home as "them" in its second sentence (AX); and any "Before they set off for home," recall sitting before the solve (BE: the class-AL pass's signature is now the opener alone, so an escape fires here).
{if(o.papa&&o.heroes.length===1&&P.some(t=>/loved them too/.test(t)))add('79 Papa loved them too, with one child (AV)',k)}
{if(P.join('\n').split('biggest smile').length-1>1)add('79 the biggest smile spent twice in one story (AW2)',k)}
{P.forEach((t,j)=>{if(/carried (her|him) home/.test(t)&&/carried them under a sky/.test(t))add('79 solo traveller carried home as them (AX)',at(j))})}
{const segOf79=x=>String(x).split(/\{[^}]+\}/).map(y=>y.trim()).sort((a,b)=>b.length-a.length)[0]||'';const sol79=[].concat(Q.solve||[]).filter(z=>typeof z==='string').map(segOf79).filter(c=>c&&c.length>=12);const ri79=P.findIndex(t=>/^Before they set off for home,/.test(t)),si79=P.findIndex(t=>sol79.some(c=>t.includes(c)));if(ri79>=0&&si79>=0&&ri79<si79)add('79 a set-off-for-home recall sits before the solve (BE)',at(ri79))}
// 80: V4.66 (launch-gate round 5, 2026-12-08) - the verified classes of the V4.65 batches (lg5), story-side. The comet solve may not assert lightlessness beside a lantern-carrying helper (BF); the echo beat stages its own call (BG); the shadow deduction names no unintroduced corner (BV); the bell solve turns the animals first, not everyone at once (BQ); the bell start's silence is the grown-ups' hearing, not the bell's (BP); the upsidedown circle setback follows only the map's opening stretch (BK); clockwork's Papa watches the meeting-place from a little way off, never sitting on the hero's spot (BL); the teddy rest-starts name the carrier with {leadPoss}, as the boardings and the find do (BS); the settle ending's fish are in the place's own {water}, never a fixed sea (BH); the count-on-me overcome claims difficulty only, never the party's wish to stop (BI); the blanket is tucked round them all, never round a cast list's shared back or shoulders (BM); the kindness beat's sadness resolves (BO); the join-in words are spoken by the hero who owns them (BT); the shadow datum follows the find (BN, ordering pass in app_main); and the favourite-part question follows the farewell and the journey home (BR, ordering pass in app_main).
{if(/had no light, only courage/.test(P.join(' ')))add('80 the comet solve asserts lightlessness (BF)',k)}
{if(/voice called "Me!" back at/.test(P.join(' ')))add('80 the echo beat answers a call nobody made (BG)',k)}
{if(k==='shadow'&&/away from that corner/.test(P.join(' ')))add('80 the shadow deduction leans away from an unintroduced corner (BV)',k)}
{if(/They all turned at once/.test(P.join(' ')))add('80 the bell solve turns everyone at once, then the animals first (BQ)',k)}
{if(/When they shook it, it made no sound at all/.test(P.join(' ')))add('80 the bell start states the silence absolutely (BP)',k)}
{if(/in a perfect, useless circle|path ran from the first drawing to the last/.test(P.join(' ')))add('80 the upsidedown setback completes the whole map (BK)',k)}
{if(/sat down where the tracks crossed thickest/.test(P.join(' ')))add('80 Papa sits on the hero\'s meeting-place spot (BL)',k)}
{if(k==='teddy'){const pl80=s.plan||{},h080=(pl80.heroes||[])[0],want80=h080?String(h080).trim()+"'s":null;P.forEach((t,j)=>{if(/soft old teddy with one button eye/.test(t)&&want80&&!t.includes(want80))add('80 a teddy rest-start does not name the carrier (BS)',at(j))})}}
{if(/The fish were in the sea\./.test(P.join(' ')))add('80 the settle ending puts the fish in a fixed sea (BH)',k)}
{if(/everybody else wanted to stop/.test(P.join(' ')))add('80 the count-on-me overcome says the party wanted to stop (BI)',k)}
{P.forEach((t,j)=>{if(/tucked it round [A-Z][^.]*'s (shoulders|back)\./.test(t))add('80 the blanket tucked round a cast list\'s shared back or shoulders (BM)',at(j))})}
{if(/made all the difference, and soon everyone was helping each other/.test(P.join(' ')))add('80 the kindness beat\'s sadness never resolves (BO)',k)}
{if(/everyone knew just what to say/.test(P.join(' ')))add('80 the join-in words spoken by everyone, not their owner (BT)',k)}
{if(k==='shadow'){const di80=P.findIndex(t=>/looked at the runaway shadow for a long moment/.test(t)),fi80=P.findIndex(t=>/waving one long arm, with nobody at the top of it/.test(t));if(di80>=0&&fi80>=0&&di80<fi80)add('80 the shadow datum lands before the find (BN)',at(di80))}}
{const qi80=P.findIndex(t=>/^🤔 What was your favourite part of the story\?/.test(t));if(qi80>=0){const fw80=P.findIndex(t=>/^Before going home,/.test(t)),home80=t=>/^When it was time to go home,/.test(t)||/set off for home|went slowly home|lit the way home|carried (them|her|him) home|sailed home|flew home|chugged home|drove slowly home|pedalled slowly home/.test(t)||/^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(t);if((fw80>qi80)||P.some((t,j)=>j>qi80&&home80(t)))add('80 the favourite-part question lands before the farewell or the journey home (BR)',at(qi80))}}
// 81: V4.67 (launch-gate round 6, 2026-12-08) - the verified classes of the V4.66 batches (lg6), story-side. The lullaby helper may not disown the datum just given (BY); clockwork's Papa watches the crossing-places, not a meeting-place nobody has chosen yet (BZ); a shrinkgiant story always shows its toe prints before the solve spends them, and its measured prints shorten as the heels fade, never like a bar of soap (CA); the lamp-lighter hurries up inside the shadow strong beat before he lights his lamp (CB); a smell adventure's pointing beats never look (CC); a bell pointing beat may not re-present the ringing as faint after the localisation beat (CE); the pickle jar's origin is the picnic hamper (CF); the echo's second answer comes from the hollow the deduction established (CG); the recipe solve's snug is named as the cosiest place in the opening (CH); the startle beat huddles, never holds hands (CI); a speech-only friend is not turned back into themselves (CK); the duckling helper recognises the calling, she does not report passing the mother (CL); the give-up wobble stages its failure (CM); and the cosiest place is never "in the beach" (CN).
{if(/never once thought to ask where it would choose|I never thought to look where it would choose to be/.test(P.join(' ')))add('81 a lullaby helper disowns the datum just given (BY)',k)}
{if(/could see the meeting-place/.test(P.join(' ')))add('81 clockwork Papa watches a meeting-place nobody has chosen (BZ)',k)}
{if(bk==='shrinkgiant'){if(!/round toe prints/.test(P.join(' ')))add('81 the tiptoe solve without its toe-print evidence (CA)',k);if(/like a bar of soap/.test(P.join(' ')))add('81 the measured prints shrink like a bar of soap (CA)',k)}}
{if(k==='shadow')P.forEach((t,j)=>{if(/lamp-lighter lit it/.test(t)&&!/came hurrying up/.test(t))add('81 the lamp lit by a lamp-lighter who never arrived (CB)',at(j))})}
{if(['staircase','compass','recipe'].includes(k))P.forEach((t,j)=>{if(/smell/.test(t)&&/looked — and there it was|"Look!"/.test(t))add('81 a smell pointed at with a looking frame (CC)',at(j))})}
{if(k==='bell'){const li81=P.findIndex(t=>/one particular somewhere/.test(t));if(li81>=0&&P.some((t,j)=>j>li81&&/ringing again, high and faint/.test(t)))add('81 a bell pointing beat re-presents the ringing after the localisation (CE)',k)}}
{if(/rolled off the cart/.test(P.join(' ')))add('81 a jar rolled off a cart that is not in the story (CF)',k)}
{if(k==='echo'&&/smaller answer lived in/.test(P.join(' ')))add('81 the echo answer lives in an unintroduced place (CG)',k)}
{if(k==='recipe'){const si81=P.findIndex(t=>/SLEEPS WHERE IT LIKES BEST/.test(t));if(si81>=0&&!P.slice(0,si81).some(t=>/was the cosiest place/.test(t)))add('81 the recipe solve runs to a snug never named as the cosiest place (CH)',k)}}
{if(/Whoooo!" went a strange noise/.test(P.join(' '))&&/held hands/.test(P.join(' ')))add('81 the startle beat holds hands (CI)',k)}
{const pl81=s.plan||{},fn81=pl81.friend;if(fn81){const e81=fn81.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');P.forEach((t,j)=>{if(/goodnight in words/.test(t)&&new RegExp(e81+'[^.!?]*turned back into').test(t))add('81 a speech-only friend turned back into themselves (CK)',at(j))})}}
{if(k==='duckling'&&/I passed her a while ago/.test(P.join(' ')))add('81 the duckling helper sat on the key fact (CL)',k)}
{P.forEach((t,j)=>{const m81=t.indexOf("I can't do it,");if(m81>=0&&/sat down with a bump/.test(t)&&!/tried and tried/.test(t.slice(0,m81)))add('81 the give-up beat with no failure staged (CM)',at(j))})}
{if(/cosiest place in the beach/.test(P.join(' ')))add('81 the cosiest place in the beach (CN)',k)}
{const pl81b=s.plan||{};if(pl81b.problem==='alien'&&pl81b.place==='witchland'&&/a star is shining, and your ship just blinked at it/.test(P.join(' ')))add('81 the alien star shines unbroken through the Witch Land storm (BX)',k)}
// 82: V4.68 (the V4.67 comparison's verified classes, 2026-12-08) - story-side. The shared cocoa beat blew after it sipped; the staircase solve set off for home before the biscuit, the farewell and the journey home, so the party left three times; the shadow setback flung a blanket nobody had fetched; the shadow line-up universalised, then excepted; the shadow friend beat discovered the shadow a second time and dropped it; the shadow start kept its stock tea-time opening; the teddy hero's deduction ran onto the helper's datum paragraph; the grown-up presence tag trailed off unfinished ("with Papa just behind"); and a late power's introduction was prefixed into the very paragraph that first needed it.
{if(/sipped it slowly, slowly\. They blew on it/.test(P.join(' ')))add('82 the cocoa sipped before it was blown on',k)}
{if(k==='staircase'&&/started for home/.test(P.join(' ')))add('82 a staircase party sets off for home inside the solve (triple departure)',k)}
{if(k==='shadow'){P.forEach((t,j)=>{if(/flung it over the shadow/.test(t)&&!/came back with a big blanket/.test(t))add('82 the shadow blanket flung but never fetched',at(j))});if(/stretched the same way, except one|every shadow there stretched/.test(P.join(' ')))add('82 the shadow line-up universalises, then excepts',k);if(/something dancing at the edge of the light/.test(P.join(' ')))add('82 the shadow discovered twice, then dropped',k);if(/Just after tea, there was whispered/.test(P.join(' ')))add('82 the shadow start keeps its stock tea-time opening',k)}}
{if(k==='teddy'){const di82=P.findIndex(t=>/I glimpsed something there/.test(t));if(di82>=0&&/waiting to be found/.test(P[di82]))add('82 the hero deduction runs onto the helper datum paragraph',at(di82))}}
{P.forEach((t,j)=>{if(/, with [A-Z][a-z]+ just behind,/.test(t))add('82 the grown-up just behind nobody (unfinished presence tag)',at(j))})}
{P.forEach((t,j)=>{if(/strong enough to lift a tree trunk/.test(t)&&/super strength/.test(t))add('82 the strong power announced inside the paragraph that needs it',at(j))})}
// 41: the Christmas home piece must not name a sleeper list. Its text says Father Christmas comes when the whole house is asleep; the cast-expansion pass once rewrote its 'everyone' into the cast members not already named in that long sentence - the heroes are named in it, so the printed line read 'only comes when Papa and Hootie are fast asleep', leaving out the very children going to bed (junior campaign addendum, V4.30).
{for(let j=0;j<P.length;j++){if(/Father Christmas only comes when /.test(P[j])&&!/everyone is fast asleep|the whole house is fast asleep/.test(P[j])){add('41 christmas sleeper list omits the heroes',at(j));break}}}
// 42: a thing may not be used as already-brought before any sentence has brought it in - the alien helper arrives 'carrying a jar' (an introduction), but the V4.01 helper-from-the-start rewrite once turned that into 'held up the jar he had brought' when the story had a there.seed, presupposing a jar no sentence had introduced; she now goes off and comes back with one (Laurence's first Report to Muse, 2026-12-07).
{for(let j=0;j<P.length;j++){if(/held up the jar (he|she) had brought/.test(P[j])&&!P.slice(0,j).some(t=>/\bjar\b/.test(t))){add('42 the jar presupposed, never introduced',at(j));break}}}
// 43: the alien's jar is fetched, never carried in as a standing habit - the first helper variant had the helper 'set down the jar he always carried, for wishes', keeping a wishing jar on his person; Laurence's ruling (second Report to Muse, 2026-12-07) is that the helper goes off and comes back with one, as the seeded rewrite of the second variant already does since V4.32 (V4.33).
{for(let j=0;j<P.length;j++){if(/\bjar\b/.test(P[j])&&/always carried/.test(P[j])){add('43 the jar carried in, not fetched',at(j));break}}}
// 44: the refrain is introduced once, immediately before its FIRST appearance only, and every appearance stands in a paragraph of its own (V4.35, Laurence: "before anyone says the first refrain there should be a little introduction to the refrain", and "the refrain should be in a little paragraph of its own"). Before V4.35 every appearance was glued onto the end of the paragraph before it. Two adventures introduce themselves and get no intro paragraph: race (its first refrain opens by singing "a little song to get ready") and egg (its first refrain is the hero's whispered answer to the egg's tap); the trick's refrain is Bertram's boast, introduced by Bertram. A helper/papa presence tag ("X was still with them.") appended to a refrain paragraph by the presence keepers is not embedding - the length bound below allows for it.
{const pl=s.plan||{},Qp=kit.problems[bk]||Q,Qe=(pl.plot===2&&Qp.plot2)?Object.assign({},Qp,Qp.plot2):Qp;
if(Qe.refrain&&Qe.refrain.length){const INTRORE=/knew a little song for a journey like this|sang a little song (he|she|they) knew|boastful little song|knew a spell for finding|knew a little (tiptoe |creep )?song for searching|hummed the three notes together|words of a little song for|taught (them|him|her) a little song for the search|Pling hummed a little tune|had a little song for making a den, and (he|she) taught it/;   // V4.92: the den's introduction is admitted beside the others - the guide teaches the building song (Laurence's design: the Spell Book is dumped for this adventure), and the teaching paragraph stands immediately before the first appearance, as the adjacency rule below holds every introduction   // V4.72: the river telling's introduction (the Vole teaches his tiptoe song) is admitted beside the museum's spell   // V4.76: the lullaby's own introduction (the three notes hummed together, as the Bird sang them) is admitted beside them - it stands after the count, at the refrain's occasion, and class 44's adjacency rule (immediately before the first appearance) still holds it there   // V4.83: the found-words introductions are admitted by their naming of the song ("the words of a little song for a search") - the phrase the pocket route's fall and the rubbish route's crumpled paper both carry, and no other piece does (the treasure map setback's "slipped out of his hands" is not an introduction and is not admitted)
// appearances are matched by word subsequences of their templates' chunks (the words between tokens and quotes): rendering swaps names, pronouns and whole words (the trick's Bertram becomes the naughty one, "Croak" becomes "Ho, ho"; under the sea "Tiptoe" becomes "Softly"), so a chunk matches if its words appear in order, with token-glued fragments ("self" in "herself", "ll" in "I'll") matching by suffix. Appearances are assigned greedily in story order: each takes the earliest unclaimed paragraph matching at least half its chunk words.
const W=t=>String(t).toLowerCase().replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
const weq=(a,b)=>a===b||(a.length>=3&&b.length>=3&&(a.endsWith(b)||b.endsWith(a)))||({was:'were',were:'was',has:'have',have:'has',is:'are',are:'is',"we'll":"i'll","i'll":"we'll",we:'i',i:'we'})[a]===b;
const lcs=(pw,sw)=>{const dp=new Array(sw.length+1).fill(0);for(const w of pw){let prev=0;for(let j=0;j<sw.length;j++){const t=dp[j+1];if(weq(w,sw[j]))dp[j+1]=prev+1;else if(dp[j]>dp[j+1])dp[j+1]=dp[j];prev=t}}return dp[sw.length]};
const chunks=t=>String(t).split(/\{[^}]+\}|["“”]/).map(c=>W(c)).filter(c=>c.length>=3||c.join(' ').length>=9);
const PW=P.map(W),used=new Set(),R=[];
Qe.refrain.forEach((t,i)=>{const cs=chunks(t),tot=cs.reduce((a,c)=>a+c.length,0);let best=-1,bestScore=0;
PW.forEach((pw,j)=>{if(used.has(j))return;const sc=cs.reduce((a,c)=>a+lcs(pw,c),0);if(sc>=Math.max(4,tot*0.6)&&(sc>bestScore||(sc===bestScore&&best>=0&&pw.length<PW[best].length))){best=j;bestScore=sc}});   // V4.89: a tie goes to the SHORTER paragraph - a telling may quote the refrain's words verbatim inside dialogue (the beach Treasure Hunt's map exchange: the grown-up repeats the words exactly, as Laurence wrote it), and the appearance's own paragraph (the words plus their light framing) is shorter than the dialogue paragraph that quotes them; on a tie the earlier, longer paragraph stole the match and the appearance read as embedded
if(best>=0){used.add(best);R.push(best)}else R.push(-1)});
Qe.refrain.forEach((t,i)=>{if(R[i]<0)add('44 refrain appearance not found as its own paragraph',k+' '+bk+' #'+i);else if(P[R[i]].length>String(t).length+170)add('44 refrain embedded in a longer paragraph',at(R[i]))});
if(R.every(r=>r>=0)){const introAt=P.map((p,j)=>INTRORE.test(p)&&!R.includes(j)?j:-1).filter(x=>x>=0);
if(bk==='race'||bk==='egg'){if(introAt.length)add('44 a self-introducing refrain given an intro paragraph too',at(introAt[0]))}
else if(Qe.foundObject){if(introAt.length)add('44 a found-object adventure given a separate introduction (its first appearance carries the words)',at(introAt[0]))}   // V4.83: route (a) of the found-words pattern - the map's words are read out inside the first appearance, so a discovery paragraph as well would find them twice
else if(introAt.length!==1||introAt[0]!==R[0]-1)add('44 refrain introduction missing, duplicated, or not immediately before the first appearance',k+' '+bk+' intros='+introAt.join(',')+' first='+R[0]);}}}
// 45: a grown-up hero is a man or a woman, never a little boy or girl (V4.36, Laurence's third Report to Muse: "Papa is an adult in the world setting, not a little boy"). The opening's cast phrase was built from he/she alone, so a grown-up hero opened as "a little boy called Papa", and a mixed party was flattened into "two little girls". The phrase is now keyed to each person's grown-up flag (a mixed party is named person by person). Silent in the standard child-settings run; fires in the grown-up-settings sweep, where k1/k2 are adults.
{const pl=s.plan||{},adN=(S.children||[]).filter(c=>c.adult).map(c=>c.name.trim().toLowerCase()),pplN=(S.children||[]).map(c=>c.name.trim().toLowerCase()),hs=(pl.heroes||[]).map(x=>String(x).trim().toLowerCase()),pplHs=hs.filter(x=>pplN.includes(x)),grown=pplHs.filter(x=>adN.includes(x));
if(grown.length&&grown.length===pplHs.length&&/\blittle (boy|girl|boys|girls)\b/.test(P[0]||''))add('45 grown-up hero framed as a little child in the opening',at(0));
if(grown.length&&grown.length<pplHs.length){const m45=String(P[0]||'').match(/\blittle (boys|girls) called ([^.]*)/);if(m45){const span45=m45[2].split(/, and an? | called /)[0];if(grown.some(g=>new RegExp('\\b'+g+'\\b').test(span45)))add('45 grown-up flattened into a group of little children in the opening',at(0));}}   // V4.83: the test follows the names a "called" actually governs - since the opener fix, each group carries its own "called" ("two little girls called Frankie and Flora, and a man called Papa"), so the fault is only a grown-up's name standing inside the CHILD group's span, before the next "called"
}
// 46: a magic night may not be presupposed - the talking beat once justified itself with "Because on a magic night like this, animals and toys can talk too", and the sea bubble likewise ("On a magic night like this, a shiny magic bubble..."), claiming a magic night no sentence had established. Since V4.37 both ground themselves in the magic the story has shown happening: the talking beat says the magic had done it, tonight the magic was everywhere; the bubble says the magic was about tonight (Laurence's third Report to Muse, 2026-12-07).
{if(P.some(t=>/magic night like this/i.test(t)))add('46 a magic night presupposed, never established',k)}
// 47: a search may not flatly declare the lost thing absent where the find later has it waiting all along - the teddy search said "looked by the dinosaur hall. Not there." and the find had Mr Buttons in that very hall, tucked under the great tail. The search now looks without spotting ("No sign of Mr Buttons"), which a tucked-away find does not contradict (third Report to Muse).
{const nt=P.findIndex(t=>/\bNot there\b/.test(t)),wa=P.findIndex(t=>/waiting all along/.test(t));if(nt>=0&&wa>nt)add('47 the search declared it not there, the find has it waiting all along',at(nt));if(k==='teddy'&&(s.plan||{}).plot!==2&&nt>=0)add('47 the teddy search flatly declares absence',at(nt))}
// 48: the lost teddy is introduced before he is lost - start.teddy#1 once named and described him in the very sentence that lost him ("reached for Mr Buttons... But the teddy wasn't there"); both variants now have him present first (brought along, or beside the hero for a rest), as plot 2's variants always did (third Report to Muse).
{if(k==='teddy'&&(s.plan||{}).plot!==2){const si3=P.findIndex(t=>/(Mr Buttons|Ellie)/.test(t)&&/wasn't there|was gone/.test(t));if(si3>=0){const t3=P[si3],loss=t3.search(/wasn't there|was gone/),seed3=t3.search(/had brought|beside (him|her|them)|tucked (him|her) up/);if(loss>=0&&(seed3<0||seed3>loss))add('48 the teddy is lost before he is introduced',at(si3))}}}
// 49: a presence tag is a reminder, not a refrain - the keepers once appended the identical sentence every time ("Walter was still with them." twice in the reported story). Since V4.37 the wordings rotate and each is spent once used, so the same tag sentence may never stand twice in a story (third Report to Muse).
{const TAGRE=/[A-Z][A-Za-z']+ (?:was still with (?:them|him|her)|was still there, close by|was there too, close by|kept close beside (?:them|him|her)|stayed close by)\./g,seenT={};P.forEach((t,j)=>{(t.match(TAGRE)||[]).forEach(x=>{if(seenT[x])add('49 the same presence tag twice in one story',at(j));seenT[x]=1})})}
// 50: a pointing beat in the teddy adventure must pay off - pointing beats use the adventure's powerStep, which was "something small, just ahead": never identified, leading nowhere, while the find came from the helper's separate glimpse. Since V4.37 it is a little trail of brown fluff leading towards the snug, where the helper's glimpse and the find both are (third Report to Muse).
{if(k==='teddy'){const pl2=s.plan||{},PL2=kit.places[pl2.place]||{},sgs=[PL2.snug,PL2.snugShort].filter(Boolean);P.forEach((t,j)=>{if(/just where .* pointed/.test(t)&&sgs.length&&!sgs.some(x=>t.includes(x)))add('50 a pointing beat that does not lead to the find',at(j))})}}
// 51: the helper's seed is a real introduction - it names her with her full description ("Walter the watchman, who knew every room in the museum"; a character helper brings her own, "Rumble the Giant, who lived in a huge house in Giant Land"), not the bare short name with a stock clause (V4.37, third Report to Muse). Silent where there is no seed: the gatekeeper-helper enters at the gate.
{const pl=s.plan||{},si4=P.findIndex(t=>/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t)),hn4=pl.helper,full4=pl.place&&kit.places[pl.place]?String(kit.places[pl.place].helper||''):'';if(si4>=0&&hn4){const esc4=hn4.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(/who knew this place well/.test(P[si4])||(full4&&full4.toLowerCase()!==hn4.toLowerCase()&&new RegExp('(?:^|\\. )(?:Nearby lived|Close to .+ lived) '+esc4+'\\.').test(P[si4])&&!P.slice(0,si4).some(t=>t.includes(full4))))add('51 the helper seed is a bare name, not an introduction',at(si4))}}
// 52: the teddy boards with the party (V4.38, Laurence's fourth Report to Muse: "The story needs to describe everybody and everything that gets in the train"). He travels out (brought along, or beside the hero) and home (scooped up, tucked under his arm), but no boarding sentence named him - the setoff named only the hero and the friend, the home boarding only "they". Since V4.38 both boardings carry "Mr Buttons was tucked under {his} arm." (Ellie when the friend is a teddy), through the gate as well as by vehicle. Silent where there is no journey: a story that starts at the place has no boarding to guard.
// V4.40: the arm is ONE hero's - the lead hero's (the first-named member). The {his} token is the whole party's, so a party boarded with the teddy "tucked under their arm" (one arm, three owners), and the home boarding, filled after the cast may have narrowed, could even read differently from the setoff's. The word is now baked in from the lead hero, and this class checks it: in each boarding paragraph the sentence must carry the lead hero's his/her, never "their" or anyone else's.
// V4.42: the word is now the lead hero's NAME in the possessive ({leadPoss}: name + "'s", the app's one form for it) - his/her still did not say WHOSE when two heroes shared a gender ("tucked under his arm" with Papa and Rumble aboard: "Whose arm?" - Laurence). This class now requires the lead hero's name possessive in every teddy-arm sentence; the bare pronoun forms (his/her/their) fire it.
// V4.47: the outward boarding now INTRODUCES him - "Mr Buttons, Papa's soft old teddy with one button eye, was tucked under Papa's arm" (his first mention in a journey story, Laurence's second reader pass); the home boarding keeps the plain line. The arm checks read the arm phrase inside the teddy's own sentence, so both shapes are guarded.
{if(k==='teddy'&&(s.plan||{}).transport){const tn=/Mr Buttons|Ellie/,SETRE=/climbed aboard|climbed into|climbed onto|climbed up onto|climbed up into|climbed down into|climbed the steps into|hopped onto|unrolled the magic carpet|slipped inside|crawled inside|began to climb|tiptoed inside|set off along the path|set off along it|set off up the path|stepped inside|stepped through|stepped onto the bridge|stepped into the footprint|squeezed through|crept through|pushed through|climbed in|wriggled through|tiptoed through|slipped through|peeped through it|spun the globe|crawled in|crawled through|hopping along the stepping stones/,HOMERE=/climbed back|carried .* home|sailed home|flew home|drove slowly home|pedalled slowly home|chugged home|sat on the magic carpet again|When it was time to go home/,so=P.findIndex(t=>SETRE.test(t)),ho=P.findIndex(t=>HOMERE.test(t));if(so>=0&&!tn.test(P[so]))add('52 the teddy boards out unnamed',at(so));if(ho>=0&&!tn.test(P[ho]))add('52 the teddy boards home unnamed',at(ho));
const pl52=s.plan||{},h0=(pl52.heroes||[])[0],want52=h0?String(h0).trim()+"'s":null;
if(want52){[so,ho].forEach(j=>{if(j>=0){const s52=(P[j].match(/[^.!?]*tucked under [^.!?]*? arm/)||[])[0];if(s52&&tn.test(s52)){const m52=s52.match(/tucked under (.+?) arm/);if(m52&&m52[1].toLowerCase()!==want52.toLowerCase())add('52 the teddy boards under the wrong arm (not the lead hero\'s name)',at(j))}}})
// V4.41: the find paragraph has the same sentence in the adventure's own text (solve variant 2: "{He} hugged him tight, and tucked Mr Buttons under {his} arm") - the same party token, the same fault, in the other place the teddy is tucked. Every arm sentence in the story, boarding or find, must carry the carrier's word.
P.forEach((t,j)=>{t.split(/(?<=[.!?])\s+/).forEach(sent=>{if(!tn.test(sent))return;const m52b=sent.match(/tucked under (.+?) arm|tucked (?:Mr Buttons|Ellie) under (.+?) arm/);const w52=m52b&&(m52b[1]||m52b[2]);if(w52&&w52.toLowerCase()!==want52.toLowerCase())add('52 the teddy is tucked under the wrong arm (not the lead hero\'s name)',at(j))})})}}}
// 53: the globe is spun by the party, but ONE finger lands on the country (V4.41, the sibling of class 52: the gates' go lines read "{his} finger was on France", and {his} is the whole party's token, so every party draw read "their finger"). The finger is the lead hero's, the same carrier as class 52's arm. V4.42: the word is the lead hero's name possessive ({leadPoss}) - "her finger" did not say whose for Frankie and Flora - and this class requires it in every globe paragraph, firing on the bare pronoun forms.
{const pl53=s.plan||{},h053=(pl53.heroes||[])[0],want53=h053?String(h053).trim()+"'s":null;
if(want53)P.forEach((t,j)=>{const m53=t.match(/spun the globe[^.]*, (.+?) finger was on/);if(m53&&m53[1].toLowerCase()!==want53.toLowerCase())add('53 the globe lands on the wrong finger (not the lead hero\'s name)',at(j))})}
// 54: a presence tag never lands on a paragraph carrying speech or song (V4.43, the polish study: in 15 improver texts the single most common edit was cutting the keepers' standalone tags, and the worst placements were glued to refrain and speech paragraphs, where the tag reads as a dangling non-event). The keepers now skip such paragraphs and let the reminder land on the next plain narration paragraph.
// 55: at most two presence tags per character per story (V4.43, same study: beyond two reminders the improvers cut them all; two keep the V4.09 anti-dissolve purpose). The keepers cap their count; this class watches the cap.
{const TAG54=/([A-Z][A-Za-z']+) (?:was still with (?:them|him|her)|was still there, close by|was there too, close by|kept close beside (?:them|him|her)|stayed close by)\./g,cnt55={};P.forEach((t,j)=>{const ms=[...t.matchAll(TAG54)];ms.forEach(m=>{cnt55[m[1]]=(cnt55[m[1]]||0)+1;if(/["\u201c\u201d]/.test(t))add('54 a presence tag on a speech or song paragraph',at(j))})});Object.entries(cnt55).forEach(([nm,c])=>{if(c>2)add('55 more than two presence tags for one character',k+': '+nm+' x'+c)})}
// V4.44: the polish proposals (P1-P5), each guarded where it is mechanical
// 56: a helper seed joins her to the party - every seed, stock or place-flavoured, ends the joining with "came along with" (P1). The kit data itself is guarded once, after the loop: every place with a helper carries a seed variant of the one shape (opens "Nearby lived {helper}.", joins with "came along with {tThem}", promises nothing). V4.50: one exception - the museum telling's seed ("Close to the museum lived...") ends at the MEETING, by Laurence's ruling: Walter is at his own museum, waiting by the tall doors, and is not "coming along" anywhere; class 68 guards that seed's shape instead.
{const si56=P.findIndex(t=>/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t));if(si56>=0&&!/led the way|show (them|him|her) around|watching for|waiting/.test(P[si56])&&!/^Close to the museum lived /.test(P[si56])&&!/^Down by the river lived /.test(P[si56])&&!((s.plan||{}).problem==='lullaby'&&(s.plan||{}).place==='forest'&&/watching for/.test(P[si56]))&&!((s.plan||{}).problem==='treasure'&&(s.plan||{}).place==='beach'&&/watching for/.test(P[si56]))&&!((s.plan||{}).problem==='den'&&(s.plan||{}).place==='forest'&&/watching for/.test(P[si56])))add('56 a helper seed that does not join her to the party with a purpose',at(si56));if(si56>=0&&/came along with (them|him|her|the friends)/.test(P[si56]))add('151 the bare came-along join stands in a seed',at(si56))}   // V4.72: the river telling's seed is the second meeting-seed exception (the Vole waits at his own jetty, by arrangement; class 83 guards its shape, as class 68 guards the museum's)   // V4.78: the forest lullaby's seed is the third meeting-seed exception - Old Owl is in her own tree, watching for them, and joins without announcement (Laurence's third lullaby reader pass); class 89 guards its shape   // V4.83: the beach treasure seed is the fourth meeting-seed exception - Clem waits in his rock pool, watching for them (Laurence's beach reader pass); class 101 guards its shape. V4.94: the forest den's seed is the fifth meeting-seed exception - Old Owl watches for them as he said he would, and the bare came-along join is replaced by the tour's purpose (Laurence's den reader note); class 142 guards its shape
// 57: a companion is goodnighted at most once (P2) - the heroes' spoken goodnight in the new end pieces ({gnPals}) must never double with a bed line that already waves or says her goodnight, nor with any other "Goodnight, X" in the story (the engine-side twin of the V3.52 lint).
{const pl57=s.plan||{},T57=P.join(' ');[pl57.papa,pl57.friend].filter(Boolean).forEach(n=>{const e57=String(n).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),c57=(T57.match(new RegExp('Goodnight, '+e57+'\\b|'+e57+' (waved|said|whispered) goodnight','g'))||[]).length;if(c57>1)add('57 a companion goodnighted twice',k+': '+n+' x'+c57)})}
// 58: a feel beat may notice without concluding (P3) - the dark and waiting wobbles no longer state the lesson the overcome states again at the close; the old concluding wordings are extinct and may not return.
{const wi58=sg.findIndex(x=>/^wwob\.(dark|waiting)/.test(x));if(wi58>=0&&/cosy blanket|noticed that the dark was|not so bad after all/.test(P[wi58]))add('58 a feel beat that concludes the lesson early',at(wi58))}
// 59: the pony is named when she trots off with the hero (P4) - "away she trotted" left the pronoun floating between Clover and a girl hero.
P.forEach((t,j)=>{if(/Climb on my back/.test(t)&&/away (she|he) trotted/.test(t))add('59 the pony trotted under a bare pronoun',at(j))});
// 60: the won-over naughty one's helps beat opens in its own way (P5) - only the magpie keeps the stock "And now..." opener; the others were varied, and the shared pool too. (Text-based: the helps moment takes the seg of the slot it lands in, so no seg names it.)
{const pl60=s.plan||{};if(['troll','fox','giant','goblin'].includes(pl60.naughty))P.forEach((t,j)=>{if(/And now \S+ turned out to be a big help/.test(t))add('60 a helps beat with the stock And-now opener',at(j))})}
// 61: the museum Lost Teddy, retold to Laurence's reader design (V4.45) - the telling runs on ONE trail, the dirty footprints: no paragraph of it may name the old second clue (the brown fluff the generic powerStep points at), and its beats must all be there (the tour, the finding-spell, the footprints). And in any teddy telling the hero may hope but never announce that Mr Buttons "is being well looked after": humming is all anyone has heard, and knowledge the story has not earned is a fault. Laurence caught both faults in the live telling. The kit guard after the loop keeps every transport's arrival free of "At last", which implies a long journey.
{if(P.some(t=>/locked the door with a little key/.test(t))){if(!P.some(t=>/knew a spell for finding/.test(t)))add('61 the museum telling without its spell',k);if(!P.some(t=>/tour took a whole hour/.test(t)))add('61 the museum telling without its tour',k);if(!P.some(t=>/dirty footprints/.test(t)))add('61 the museum telling without its footprints',k);P.forEach((t,j)=>{if(/brown fluff/.test(t))add('61 a second trail in the museum telling',at(j))})}}
{if(/is being well looked after/.test(P.join(' ')))add('61 knowledge the story has not earned',k)}
// 62: the museum telling's confession must agree with the telling itself (V4.46) - Walter locks the cupboard with ONE little key ("locked the door with a little key"; "turned the little key, click"), so the cousin borrowed "the little key", never "the keys"; and she confesses AFTER waking from her nap, so the rest of the cleaning comes "now that I have had my nap", never "when I have had my nap" - the nap put back into the future after it has already happened. Both slips were Laurence's dictated wording carried straight into the piece (the V4.45 Improve comparison's stand-in mended both, and its blind grader faulted the raw for both). The key half is a true agreement check: it fires only when the one-key lock and the plural borrowing stand in the same story. The nap half is an extinct-phrasing guard in the manner of classes 46 and 58 - tense in general stays judgement; this one back-to-front sentence may not return.
{if(P.some(t=>/locked the door with a little key/.test(t))&&P.some(t=>/borrowed the keys\b/.test(t)))add('62 the confession borrows the keys, but the lock has one little key',k)}
{if(P.some(t=>/clean the rest when I have had my nap/.test(t)))add('62 the nap put back into the future after it has happened',k)}
// 63: the second reader pass over the museum Lost Teddy (V4.47, Laurence: "keep the ideas, increase readability") - the telling's own extinctions. In the museum telling (the one-key lock is its mark): the deduction may not hear the humming "most nights" (Walter heard it once, a little while ago, and mistook it for the wind - Laurence: "If he hears it every night, why didn't he investigate?"); the "taking ages" feelings beat is cut (unearned - they have only followed some footprints); and no presence tag may name the helper (of course Walter is still with them - his museum, his charge). Everywhere: the refrain's second appearance may not be framed "So on they went" (a searching frame now), and no helps beat may call the naughty one a big help "in his own way". If the flight beat is in the story, Gobbo may not be introduced a second time by the ground meeting. The kit guards after the loop keep the pieces themselves to the pass.
{if(P.some(t=>/locked the door with a little key/.test(t))){const T63=P.join(' ');if(/most nights/.test(T63))add('63 the museum deduction hears the humming most nights',k);if(/taking ages/.test(T63))add('63 the taking-ages beat in the museum telling',k);const pl63=s.plan||{},hn63=pl63.helper;if(hn63){const e63=hn63.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(P.some(t=>new RegExp('\\b'+e63+' (was still with|was still there, close by|kept close beside)').test(t)))add('63 a presence tag for the helper in the museum telling',k)}if(/bossing all the museum people about/.test(T63)&&P.some(t=>/Sitting right in the middle of everything was a bossy little goblin/.test(t)))add('63 Gobbo introduced twice - the flight, then the ground meeting',k)}}
{if(/So on (they|he|she) went, very softly/.test(P.join(' ')))add('63 the refrain framed by so-on-they-went',k)}
{if(/turned out to be a big help, in (his|her|their) own way/.test(P.join(' ')))add('63 a helps beat with in-his-own-way',k)}
// 64: V4.48 - Laurence's two rulings on the museum telling, the generic telling's datum, and the train's refrain placement. (a) The museum confession must show the SEEING of the putting-in: the cousin was hiding and watched Walter put Mr Buttons in the cupboard and lock the door - "I saw Mr Buttons locked away in the cupboard" claimed a sight of a teddy shut inside a locked cupboard, which nobody could have had (the V4.47 comparison's blind grader rated the locked-cupboard solution Severe on it). (b) The museum telling has ONE footprint trail, ending at the little bed: no footprint may be named after it - the telling's powerStep and step/steps are the humming now, so neither a pointing beat nor a {step} beat can put a second footprint back (the old powerStep, "one more muddy footprint", did exactly that). (c) In ANY Borrowed Teddy telling, the helper's datum may not be "most nights": the generic telling's teddy is the hero's own, brought that day, so the humming could not have been heard on earlier nights, and a helper who heard it nightly and never looked is incoherent (class 63 watched the museum telling only). The kit guards after the loop keep the pieces and the train journey (both clickety-clack soundings before the {magic} slot, where the place's near line is inserted - the museum was sighted between the soundings and the second read as the journey restarting).
{if(P.some(t=>/locked the door with a little key/.test(t))){const cf=P.find(t=>/borrowed the little key/.test(t));if(cf&&!/was hiding|was watching|watched/.test(cf))add('64 the museum confession does not show her watching the putting-in',k);if(cf&&!/put (Mr Buttons|Ellie) in (the|a) cupboard/.test(cf))add('64 the museum confession never says he was put in the cupboard',k);P.forEach((t,j)=>{if(/one more muddy footprint|some more tiny footprints/.test(t))add('64 a footprint after the trail ended at the bed',at(j))})}}
{if(k==='teddy'&&(s.plan||{}).plot===2&&/most nights/.test(P.join(' ')))add('64 a Borrowed Teddy helper hears the humming most nights',k)}
// 65: V4.49 - the destination may not be said twice in the boarding paragraph. The trip lead-in (V4.45) opens it by naming where they are going ("they had planned a trip to the museum"), and the older destText glue then said it again at the end - "{TThey} {tWere} off to {dest}!", or asked and answered it: "And where were they going? All the way to the museum!" Laurence, reading the V4.48 story: "End of the paragraph, remove the last two lines. We know where they are going." The glue predates the lead-in and is gone from the engine; the kit guard below keeps destText itself extinct.
P.forEach((t,j)=>{if(/And where (were|was) [^?]*going\? All the way to/.test(t))add('65 the destination asked and answered at the end of the boarding paragraph',at(j));if(/had planned a trip to/.test(t)&&/(were|was) off to /.test(t))add('65 the destination restated after the trip lead-in',at(j))});
// 66: V4.49 - at the museum, the Lost Teddy IS the museum telling. pickPlot alternated the teddy's plots, so every other museum story fell back to plot 1: a seed with Walter merely living nearby (no tour asked for, nobody waiting by the tall doors to meet them) and a start in which the friends "had brought their favourite teddy along" and he vanished when they turned round - no handover, no cupboard, in the one place where Laurence's design (V4.45) has him given to Walter for safe keeping. Laurence stopped reading the V4.48 story on exactly this draw. A place with its own telling of plot 2 now always tells it (the engine forces the plot where plot2.at names the place), so every museum teddy story must carry the meeting seed and the cupboard, and the generic had-brought start may not appear there.
{if(k==='teddy'&&o.place==='museum'){if(!P.some(t=>/had asked .* for a tour of the museum/.test(t)))add('66 a museum teddy story without the tour meeting in its seed',k);if(!P.some(t=>/locked the door with a little key/.test(t)))add('66 a museum teddy story without the cupboard',k);if(P.some(t=>/had brought .* favourite teddy along/.test(t)))add('66 the generic had-brought start in a museum teddy story',k)}}
// 67: V4.49 - the museum of these evening stories is quiet, and nobody is on its steps. The train's near line landed the party at a museum with "its wide steps busy with people" while the seed had Walter walking "the quiet halls" and the search heard a clock in those same quiet halls. Laurence: "it says people were on the museum steps, so why should it be quiet?" For an arranged evening tour the busy side was the wrong one - the museum is closed, Walter waits by the tall doors, the steps are empty. The pair may not stand in one story again; the kit guard keeps the near line itself clear.
{if(o.place==='museum'&&/quiet halls/.test(P.join(' '))&&/busy with people/.test(P.join(' ')))add('67 the museum quiet and busy at once',k)}
// 68: the third reader pass over the museum Lost Teddy (V4.50, Laurence: "This is The Word"). The telling is marked by its one-key lock, as in classes 61-64. (a) Its seed ends at the meeting: Walter was waiting by the tall doors to meet them - he is at his own museum and may not be brought "along with them" (class 56's one exception). (b) The deduction ends at "singing him to sleep": Walter's echo ("Borrowed... That must be it. I only listened, but you followed it.") is deleted in both tellings - "it" never said what it was. (c) Gobbo was bossing the MUSEUM PEOPLE about: the telling's meeting says "everybody", and the crowd pass expands a bare everybody into the named cast, so the printed line bossed the party and Walter himself, who had only just landed / was never his to boss; the meeting now names the museum people, whom the crowd pass leaves alone. (d) The find stands IN the cosy corner, not by it (both tellings' solves open "In {snug}"). (e) The won-over Gobbo's goodbye belongs inside the helper's "Before going home" farewell beat in this telling (the engine's fold, Q.naughtyByeInFarewell), never in a standalone line beside it - two waves in a row. (f) The worry, when it lands in this telling, names its object ("What if we can't find him?") - "can't do it" feared nothing in particular. The hope that presumes the answer ("I hope they are being very gentle with him") is extinct in ANY story, as class 61's knowledge phrase was: even as a hope it assumes someone has him and is kind.
{if(P.some(t=>/locked the door with a little key/.test(t))){const pl68=s.plan||{},T68=P.join(' '),si68=P.findIndex(t=>/^Close to the museum lived /.test(t));if(si68>=0&&/came along with/.test(P[si68]))add('68 the museum seed brings Walter along to his own museum',at(si68));if(/you followed it/.test(T68))add('68 the helper echo after the museum deduction',k);const bn68=[pl68.helper,pl68.friend].concat((pl68.heroes||[]).map(x=>String(x).trim())).filter(Boolean);P.forEach((t,j)=>{if(/still bossing/.test(t)&&bn68.some(n=>new RegExp('\\b'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(t)))add('68 Gobbo bossing the party, the friend or the helper about',at(j))});if(P.some(t=>/^By a cosy corner/.test(t)))add('68 the find stands By the cosy corner, not in it',k);if(/What if we can't do it\?/.test(T68))add('68 the worry does not name its object in the museum telling',k);const nk68=pl68.naughty,nn68=nk68&&kit.naughty[nk68]?(kit.naughty[nk68].name||''):'';if(nn68&&P.some(t=>/^Before going home, /.test(t))){const e68=nn68.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(P.some(t=>new RegExp('^'+e68+' waved goodbye, and went on (his|her) way\\.$').test(t)))add('68 the naughty goodbye stands alone beside the helper farewell',k)}}}
{if(/being very gentle with him/.test(P.join(' ')))add('68 the hope that presumes the answer',k)}
// 75: V4.60 (Laurence's ruling, 2026-12-08) - in the museum telling the finding-spell is CHANTED at its first appearance: the telling's own introduction says the friends "chanted it, clear and strong", so the refrain's first appearance may not arrive whispered (the V4.47 Improve comparison's blind grader caught the clash, and it stood unruled until Laurence chose Muse's version: a spell is spoken out loud, and the whisper belongs to the searching that follows - the second and third appearances, which keep it). The telling is marked by its one-key lock, as in classes 61-64; the paragraph immediately after the introduction is the first appearance (class 44 keeps them adjacent), and it must carry "chanted" and no "whispered". The kit guard after the loop keeps the telling's own refrain in that shape.
{if(P.some(t=>/locked the door with a little key/.test(t))){const si75=P.findIndex(t=>/knew a spell for finding/.test(t));if(si75>=0){const a75=P[si75+1]||'';if(/whispered/.test(a75))add('75 the spell whispered at its first appearance, under a clear-and-strong introduction',at(si75+1));else if(!/chanted/.test(a75))add('75 the spell not chanted at its first appearance',at(si75+1))}}}
// 69: the global writing-techniques pass, phase 2 M4 (V4.51, Laurence's principles from his three reader passes, generalised): empty qualifiers that fill space and say nothing are extinct in the pieces they were cut from - "in no time at all" (filler timing in the goblin's helps and the elf's skill) and "a big help in the end" (the giant's helps; every sibling reads "a big help."). Judged kept, and not guarded: "as always" (character truths and the running Papa line), "after all" (idiomatic reasoning, including Laurence's own approved deduction line), "at last" in speech and in "Home at last" (class 61 guards the banned transport shape), "just then" (the kit's beat hinge), "in a flash" and the slowcoach's "as usual" (earned by the quirk), and the yourself theme's "in their own way" (the piece's moral, listed for Laurence).
{if(/in no time at all/.test(P.join(' ')))add('69 in no time at all, the filler timing, is back',k)}
{if(/turned out to be a big help in the end/.test(P.join(' ')))add('69 a helps beat that is a big help in the end',k)}
// 70: the global pass, M3 (V4.52) - no breathless chains of sentences opening with "And". Laurence's catch was the museum confession's "And I... And I..." (varied in V4.50, class 68); generalised: a built story may not open three sentences in a row with "And" (5,440 phase-1 draws held none), and no kit piece may open two in a row, with two exemptions that are design, not chains: the museum flight beat (Laurence's own telling, class 68's ground) and the feelings close "And happy. And just a little bit sleepy." (a sleepy list at the story's end, listed for Laurence in the phase-1 report). The six fixed chains: wishes solve, alien solve, both egg helpers, the puppy's skill, and the bossy quirk's two saves (the narration And after the child's spoken list).
{const SS=P.join(' ').split(/(?<=[.!?])["']?\s+/);let run70=0;for(const x of SS){if(/^["“]?And\b/.test(x.trim())){run70++;if(run70>=3){add('70 three sentences in a row open with And',k);break}}else run70=0}}
{if(k==='teddy'&&(s.plan||{}).plot===2&&/you followed it/.test(P.join(' ')))add('68 the helper echo in a Borrowed Teddy telling',k)}
{if(k==='teddy'&&(s.plan||{}).plot===2&&/from then on, they were the very best of friends/.test(P.join(' ')))add('68 the generic best of friends are not named in the story',k)}
{if(k==='teddy'&&(s.plan||{}).plot===2&&/with [A-Z][^,.]* in a great big hug/.test(P.join(' ')))add('68 a Borrowed Teddy find still with-holds the hug in the story',k)}
// 72: the global pass, judgement class J1 (V4.56) - a character who lives at the place is seeded from their house; when the house string ran long, the engine fell back to the bare place, and the seed read "Nearby lived Mr Spider, who lived in Fairyland": lived twice, and the house itself (his long tunnel from Carn Marth) nowhere - P3, name it, do not gesture at it. A long house is now trimmed at its first clause joint ("a long tunnel"), or carried whole without the place tail; the bare-place form is extinct. The guard reads the built-in cast, whose houses all open with "a".
{if(/who lived (in|at|on) [A-Z]/.test(P.join(' ')))add('72 a character helper seeded with the bare place, no house',k)}
// 73: V4.57 - the river's approach by train is the train's alone. The shared ground line serves every vehicle that comes to the river by land or water, but "The train was noisy" is true only of the train, so the river carries a groundTrain line and the engine prefers a vehicle-fitted ground line where one exists. The new line may therefore appear only in a story that came by train to the river; the kit guard below keeps both river lines standing.
{if(/The train was noisy/.test(P.join(' '))){const pl73=s.plan||{};if(pl73.transport!=='train'||pl73.place!=='river')add('73 the noisy-train river approach in a story that did not come by train to the river',k)}}
// 15: a feeling may not come \"back\" before it has been shown once "back" before it has been shown once
{const pi=P.findIndex(t=>/prickly feeling was back/.test(t));if(pi>0&&!P.slice(0,pi).some(t=>/prickly feeling/.test(t)))add('15 a feeling returns before it has been',at(pi));}
// 83: the river Lost Teddy telling's marks (V4.72, Laurence's river reader pass of 2026-12-08, on the museum model of class 68): a prearranged meeting at the jetty, the placement's worry and safe place, nothing asserted before it can be known, the retired helper lines and the frustrated beat extinct in this telling, the trail's drag line drawn and answered by the confession, the hollow found, and the walk back to the jetty. A river teddy story missing them is the museum model's old disease - the special telling silently not firing. And for every story: a character companion's going-home paragraph ("said goodnight, and set off home to/for home") comes AFTER the journey-home paragraph when there is one - he rides home with the party first (the journey test is class 52's home set). And an Ellie story (the lost toy is a she) may not carry the deduction's or confession's "him" - the pronoun half of the swap list was never written for those phrases until V4.72.
if(k==='teddy'&&o.place==='river'){const pl=s.plan||{};if(pl.plot!==2)add('83 river Lost Teddy did not draw plot 2',at(0));if(!P.some(t=>/had agreed to meet down by the jetty/.test(t)))add('83 river telling lost its prearranged jetty meeting',at(0));if(!P.some(t=>/safe place to hide (him|her)/.test(t)&&/long reeds/.test(t)))add('83 river telling lost its safe-place placement',at(0));for(let i=0;i<P.length;i++){if(/Somebody has borrowed (Mr Buttons|Ellie)/.test(P[i]))add('83 the start asserts the borrowing before it can be known',at(i));if(/Somebody is singing (Mr Buttons|Ellie) to sleep/.test(P[i]))add('83 the search announces what the singing is for before the singer is asked',at(i));if(/softer every time|doing his job|hold my breath|tiptoed away|I feel frustrated/.test(P[i]))add('83 a line Laurence retired from the river telling is back',at(i))}const seed83=P.find(t=>/^Down by the river lived /.test(t));if(seed83&&/came along with/.test(seed83))add('83 the river seed fell back to the bare came-along',at(P.indexOf(seed83)));if(!P.some(t=>/found (a cosy hollow under the willow roots|the hollow)/.test(t)))add('83 the hollow is not found in the river telling',at(0));if(!P.some(t=>/smooth line/.test(t)))add('83 the trail lost its drag line (the footprint answer)',at(0));if(!P.some(t=>/pulled (him|her) along/.test(t)))add('83 the confession lost its carrying answer (pulled him along)',at(0));if(!P.some(t=>/walked back to the jetty/.test(t)))add('83 the departure lost its walk back to the jetty',at(0))}
// 84: V4.73 (Laurence's "Go" on the Paper Laurence rulings, 2026-12-08) - four closures. (a) Plot 1 of the Lost Teddy is extinct everywhere: the museum (V4.49) and the river (V4.72) already always told plot 2; now every place does (the kit marks teddy's plot2 "always", and the engine honours it as it honours an at-place forcing), so a teddy story whose plan is not plot 2 is the old alternation disease. (b) The museum search may not announce what the singing is for ("Somebody is singing Mr Buttons to sleep") - the river treatment: the singing is heard, the singer is to be asked, and the conclusion is staged in the helper beat; class 83 guarded the river only. (c) The generic deduction's datum loses its chimneys (held item AY): the line travels to every place the generic telling serves, beaches among them, and a line must be true of its place - the deduction paragraph ("That humming...") may claim chimneys only at the museum, whose own telling keeps them. (d) The eleven junior adventures are parked (PROBLEMS_OFF, Laurence's decision of 2026-12-08) - the kit guard below keeps them parked, and keeps teddy's plot2 marked always.
if(k==='teddy'&&(s.plan||{}).plot!==2)add('84 a Lost Teddy story did not draw plot 2 (plot 1 is extinct)',at(0));
if(k==='teddy'&&(s.plan||{}).place==='museum'&&P.some(t=>/Somebody is singing (Mr Buttons|Ellie) to sleep/.test(t)))add('84 the museum search announces what the singing is for',k);
// 85: V4.74 - the staged singing reaches the generic telling (Laurence's concurrence rule, 2026-12-08: Paper Laurence predicted the museum fix would be extended to its flagged sibling, Muse agreed, and that was the decision). The generic search heard the singing and announced its purpose in the very words the museum's had; now no teddy telling may announce it - the singing is heard, the singer is to be asked, and the conclusion stays staged in the helper beat that follows. Classes 83 and 84 guard the river and the museum; this class makes the ban telling-blind.
if(k==='teddy'&&P.some(t=>/Somebody is singing (Mr Buttons|Ellie) to sleep/.test(t)))add('85 a teddy search announces what the singing is for',k);
// 87: V4.76 - Laurence's forest Lost Lullaby reader pass (2026-12-08), the museum principles lined up against a second adventure, as he directed. (a) The opening enumeration groups identical descriptors ("two little girls and a man called..."), never counts them off one by one - the mixed-age branch of peoplePhrase grouped only a uniform party, so Frankie, Flora and Papa opened "a little girl, a little girl and a man". (b) The bare stock helper seed is retired: three rulings (Walter, the Vole, Old Owl) say the helper knows the party is coming and is waiting for them; the stock line ("Nearby lived X. She came along with them.") was concatenated into every helper pool, so any place could draw an entry with nobody waiting - the forest did, in Laurence's own story. Every entry is now the place's own seed. (c) A train arrival names its stop: the shared journey climbs out of the train at {trainStop}, and the forest's stop is its railway station; and the forest approach seems, not grows ("The trees seemed taller and taller" - seeming, from the travellers). (d) The lullaby's refrain is introduced at its occasion: the telling brings its own introduction (the three notes hummed together), and the introduction and first appearance stand after the count - the journey-song introduction ("knew a little song for a journey like this") may not open this adventure, there is no journey yet. (e) A lost note hides; it does not float (floating promises a lake). (f) The muddle setback's cause is the party's own sleepiness - its {tEvery} subject was folk-swapped into "the forest animals", a crowd never brought on, spent as a cause. (g) The lullaby's worry names its object (feelSwap, the museum's V4.50 shape): "What if we can't find it?" (h) The helper beat's stray trailing quote is extinct (kit guard below).
{const T87=P.join(' ');if(/a little girl, a little girl|a little boy, a little boy|a man, a man|a woman, a woman/.test(T87))add('87 the opening counts identical descriptors off one by one',k);
P.forEach((t,j)=>{if(/^Nearby lived [^.]+\. (He|She) came along with (them|him|her)\.$/.test(t))add('87 the bare stock seed (a came-along with nobody waiting)',at(j))});
const pl87=s.plan||{};if(pl87.place==='forest'&&pl87.transport==='train'){if(/trees grew taller/.test(T87))add('87 the forest trees grow on the approach',k);if(!/forest railway station/.test(T87))add('87 the train party climbs out with no station at the forest',k)}
if(bk==='lullaby'){if(/knew a little song for a journey like this|sang a little song (he|she|they) knew/.test(T87))add('87 the lullaby refrain is introduced by the journey song',k);if(/third was floating/.test(T87))add('87 a lost note floats (it is hiding)',k);const c87=P.findIndex(t=>/a lullaby needs four/.test(t)),r87=P.findIndex(t=>/"La, laa, laaa, soft and low/.test(t)),i87=P.findIndex(t=>/Three notes were safe and warm/.test(t));if(c87>=0&&r87>=0&&r87<c87)add('87 the lullaby refrain is sung before the three notes are found',k);if(c87>=0&&i87>=0&&i87<c87)add('87 the lullaby refrain is introduced before its occasion (the count)',k);const m87=P.find(t=>/so sleepy that the notes kept getting/.test(t));if(m87&&(!/But it was getting late/.test(m87)||!/near (their|his|her) bedtime/.test(m87)))add('87 the muddle has lost its hour (or is caused by a crowd that was never brought on)',k)}}   // V4.79: the first appearance is found by its opening sung words - sung in two voices now, its two lines stand in two speeches, so the joined line no longer exists to be found by
{ // 88: V4.77 (Laurence's second lullaby reader pass, 2026-12-08) - the notes' names are names (capitalised at every appearance); words are sung, never hummed (humming is for bare notes); a first mention takes "a" (V4.83: the guard is scoped to the openings' own shape - "{He} lived in ..." - since homeFirstOf guarantees the home's "a", the unscoped pattern fired only on legitimate definite uses in relative clauses, the museum gatekeeper's "who lived in the museum" the case in point, at equal rates on V4.82 and V4.83); the farewell spends the party's names once; the lullaby's trip names its purpose and the forest Owl watches for them; the lullaby's train home is softened; Grizzle is asked in this adventure's own words; a hiding place is concrete; and the hollow is walked to.
if(bk==='lullaby'){P.forEach((t,j)=>{const t88=t.replace(/"La, laa, laaa(, laaaa)?, soft and low[.,"]/g,'');if(/,\s+laa*\b/.test(t88)||/"laa*\b/.test(t88)||/\blaa* and laa*\b/.test(t88))add('88 a note stands lowercase outside the approved refrain (the notes are La, Laa, Laaa, Laaaa)',at(j));const hm=t.match(/humm\w*[^".]{0,40}?"([^"]*)"/);if(hm&&hm[1].replace(/\bLaa*\b/g,'').replace(/[^A-Za-z ]/g,' ').trim())add('88 words are hummed (words are sung; humming is for bare notes)',at(j))});
const tp88=P.find(t=>/had planned a trip to/.test(t));if(tp88&&!/to see /.test(tp88))add('88 the lullaby trip does not say what it is for (the visit to the helper)',k);if(/another friend/.test(P.join(' ')))add('178 another friend stands with no first friend introduced',k);
if((s.plan||{}).place==='forest'){const sd88=P.find(t=>/(^|\. )Nearby lived/.test(t));if(sd88&&!/watching for/.test(sd88))add('88 the forest Owl is not watching for them',k)}
const th88=P.findIndex(t=>/climbed into the steam train/.test(t));if((s.plan||{}).transport==='train'){if(th88>=0&&(!/tired steps/i.test(P[th88])||!/Slicky-slack/.test(P[th88])))add('88 the lullaby train home is not the tired, softened boarding',k);if(P.some(t=>/climbed back aboard the steam train/.test(t)))add('88 the lullaby train home boards the old way (the tired steps are its boarding now)',k);if(P.some(t=>/Clickety-clack, clickety-clack went the wheels/.test(t)))add('88 the lullaby train home still clatters',k)}   // V4.79: the homeward boarding carries the tiredness (Laurence's fourth lullaby reader pass) - the paragraph is found by its new head, and the stock boarding may not appear in a lullaby at all
if((s.plan||{}).naughty==='troll'){const wi88=P.findIndex(t=>/smiled the biggest, happiest smile/.test(t));if(wi88>=0){const wn88=P.slice(Math.max(0,wi88-2),wi88+1).join(' ');if(!/sorry to hurry past/.test(wn88)||!/lost note/.test(wn88)||!/would hate for .* to lose its lullaby/.test(wn88))add('88 Grizzle is not asked in the lullaby pattern (greet, explain the lost note, ask)',k)}}   // V4.79: the window is three paragraphs now - the invitation stands between the greeting and the smiling acceptance, so the greeting is two paragraphs back from the smile
const sv88=P.find(t=>/sang the last line sitting down/.test(t));if(sv88&&!/After a short walk/.test(sv88))add('88 the hollow is arrived at, not walked to',k)}
{ // 89: V4.78 (Laurence's third lullaby reader pass, 2026-12-08) - nobody in the cast is furniture, every named person has a job fitted to who they are. The forest approach keeps its seeming and loses its false light; Old Owl's watching stands alone; the Bird is noticed before she is searched for; no presence tag lands on the humming paragraph; Papa does the grown-up's work (the tickets, and since V4.121 leading the way along the path — the forest tour he gave at V4.78 is killed, the tour is Old Owl's); the ride is the friend's idea for searching the whole forest, with Old Owl leading it; Grizzle is invited to join the search, brings ideas of his own, and goes home to his bridge by the low sun; Sir Bramble challenges first, and Frankie intervenes.
if(/light turned green/.test(P.join(' ')))add('89 the light turns green (it does not do that)',k);
if(bk==='lullaby'){const T89=P.join(' '),pl89=s.plan||{};
P.forEach((t,j)=>{if(/trees seemed taller/.test(t)&&!/went deeper into the forest/.test(t))add('89 the forest trees seem taller with no deepening to seem by',at(j));if(/hummed the three notes together/.test(t)&&/was still with|was still there, close by|was there too, close by|kept close beside|stayed close by/.test(t))add('89 a presence tag on the humming paragraph (the party is humming together)',at(j))});
if(!/has not sung/.test(T89))add('89 the Lullaby Bird is never noticed (nobody remarks the missing song)',k);
const iN89=P.findIndex(t=>/has not sung/.test(t)),iS89=P.findIndex(t=>/went looking for the lost notes/.test(t));if(iN89>=0&&iS89>=0&&iN89>iS89)add('89 the search begins before the Bird is noticed',k);
if(pl89.place==='forest'){const sd89=P.find(t=>/^Nearby lived/.test(t));if(sd89&&(/came along with/.test(sd89)||/coming to see/.test(sd89)))add('89 the forest Owl seed still announces her (the watching stands alone)',k);
P.forEach((t,j)=>{if(/Climb on my back/.test(t)&&(!/search the whole forest/.test(t)||!/leading the way through the forest/.test(t)))add('89 the forest ride is a bare lift (not the whole-forest search, or nobody leads it)',at(j))});
if(pl89.papa&&!/staying at home tonight/.test(T89)&&!/led the way along the path(, keeping|\. (He|She) kept) .* safely together/.test(T89))add('89 the grown-up is along at the forest but never leads the way there (V4.121: leading and looking after is the grown-up\'s work; the tour is Old Owl\'s)',k)}
if(pl89.papa&&pl89.transport==='train'&&!/staying at home tonight/.test(T89)&&!/had bought the tickets at the station/.test(T89))add('89 Papa rides the train but never buys the tickets',k);
if(pl89.naughty==='troll'){const wi89=P.findIndex(t=>/smiled the biggest, happiest smile/.test(t));if(wi89>=0){const pv89=P[wi89-1]||'';if(!/join the search/.test(pv89)||!/I will!/.test(P[wi89]))add('89 Grizzle is not invited before he accepts (the invitation stands before the volunteering)',k)}   // V4.79: the invitation moved ahead of the acceptance (Laurence's fourth lullaby reader pass) - it is the paragraph BEFORE the smile now, and the "I will!" opens the smiling paragraph itself
if(/turned out to be a big help/.test(T89))add('89 a helps beat announces the help in the lullaby (he brings ideas instead)',k);
const nn89=kit.naughty.troll.name;if(P.some(t=>new RegExp('^'+nn89+' waved goodbye, and went on (his|her) way\\.$').test(t)))add('89 Grizzle goes vaguely on his way (his goodbye wants an hour and a bridge)',k);
const kb89=(pl89.heroes||[]).includes('Sir Bramble'),ch89=P.findIndex(t=>/stepped bravely forward/.test(t)),wn89=P.findIndex(t=>/sorry to hurry past/.test(t));
if(kb89&&ch89<0)add('89 Sir Bramble is along but never challenges at the bridge',k);if(!kb89&&ch89>=0)add('89 a challenge with no Sir Bramble to make it',k);if(kb89&&ch89>=0&&wn89>=0&&ch89>wn89)add('89 the challenge comes after the greeting (the knight challenges first)',k)}}}
P.forEach((t,j)=>{if(/a quiet little corner|the end of a winding path|a patch of soft moonlight/.test(t))add('88 a hiding place is a gesture, not a concrete spot',at(j));if(j<2&&/\b(He|She|They) lived in the /.test(t))add('88 a first mention takes the (the home is introduced with a)',at(j));if(/^Before going home,/.test(t)){if(/"Goodnight, [^"]*( and |, )/.test(t))add('88 the helper goodnights a roll-call of names',at(j));if(/Thank you for helping," said [^.]*( and |, )/.test(t))add('88 the thanks is said by a roll-call of names',at(j))}})}
{ // 90: V4.79 (Laurence's fourth lullaby reader pass, 2026-12-08) - introduce, explain, give examples, rather than announce. No presence tag rides on the helper's seed paragraph; the search party accounts for everyone the story has brought on; the refrain is sung in two voices, call and answer; the bridge is reached by a decision and a path; Grizzle answers the challenge with his name, his guarding and his sadness, ahead of the greeting; the invitation stands before his volunteering; the aerial search lands before it walks; and a companion goodnights once.
if(bk==='lullaby'){const pl90=s.plan||{},esc90=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
P.forEach((t,j)=>{if(/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t)&&/was there too, close by|was still there, close by|stayed close by|was still with (them|him|her)|kept close beside/.test(t))add('90 a presence tag rides on the helper seed paragraph',at(j))});
const party90=[...(pl90.heroes||[]),pl90.papa,pl90.friend,pl90.helper].filter((x,i,a)=>x&&a.indexOf(x)===i),seen90=(nm,j)=>P.slice(0,j).some(t=>new RegExp('\\b'+esc90(nm)+'\\b').test(t));
[[/went looking for the lost notes/,'the search'],[/lined the three notes up/,'the lining-up']].forEach(([re90,what90])=>{const j90=P.findIndex(t=>re90.test(t));if(j90>=0)party90.forEach(nm=>{if(seen90(nm,j90)&&!new RegExp('\\b'+esc90(nm)+'\\b').test(P[j90]))add('90 '+what90+' leaves '+nm+' behind (the whole party is placed)',at(j90))})});
const rest90=!!(pl90.papa||pl90.helper),apps90=P.filter(t=>/La, laa, laaa/.test(t)&&/sang|answered/.test(t));
if(!apps90.length)add('90 no sung refrain appearance is found (the notes names are lost)',k);
apps90.forEach((t,ai90)=>{if(rest90&&!/answered/.test(t))add('90 the refrain is sung in one voice though the party has an answering voice',k);if(ai90<2&&!/Where did the last note go\?/.test(t))add('90 a refrain appearance lost its rhyming answer',k);if(ai90>=2&&!/Home again, home we go\./.test(t))add('90 the third refrain appearance lost its difference',k)});   // the appearances are found by their sung words, in story order - the seg record is a spend-time record and later passes move paragraphs without it, so a seg index is not a paragraph pointer
if(pl90.naughty==='troll'){const mi90=P.findIndex(t=>/path brought/.test(t)||/Nobody crosses my bridge/.test(t));if(mi90>=0){if(!/decided to carry on searching/.test(P[mi90]))add('90 the bridge is arrived at, not reached (no decision, no path)',at(mi90));if(pl90.place==='forest'&&!/path through the trees/.test(P[mi90]))add('90 the forest bridge is reached without its trees',at(mi90));if(pl90.place!=='forest'&&/path through the trees/.test(P[mi90]))add('90 the forest path stands in another place (trees are the forest own)',at(mi90));if(/^Soon they came to/.test(P[mi90]))add('90 the stock Soon-they-came meeting is spent in the lullaby',at(mi90))}const hp90=P.findIndex(t=>/From my bridge, I can see/.test(t));if(hp90>=0&&pl90.place!=='forest'&&(/whole stream|ferns and the brambles/.test(P[hp90])))add('90 Grizzle claims the forest stream and ferns in another place',at(hp90));if(hp90>=0&&pl90.place==='forest'&&!/whole stream/.test(P[hp90]))add('90 the forest help lost its stream',at(hp90))
const an90=P.findIndex(t=>/guarding this bridge/.test(t)),gr90=P.findIndex(t=>/sorry to hurry past/.test(t));if(an90<0)add('90 Grizzle never answers (his name and his guarding, sadly)',k);if(an90>=0&&gr90>=0&&an90>gr90)add('90 Grizzle answer comes after the greeting',k);if(an90>=0&&!/only job I have/.test(P[an90]))add('90 Grizzle answer lost its sadness (the only job he has)',at(an90));
const iv90=P.findIndex(t=>/join the search/.test(t)),ac90=P.findIndex(t=>/I will!/.test(t));if(gr90>=0&&iv90<0)add('90 Grizzle is never invited to join the search',k);if(iv90>=0&&ac90>=0&&iv90>ac90)add('90 Grizzle volunteers before he is invited',k);if(gr90>=0&&iv90>=0&&iv90<gr90)add('90 the invitation comes before the greeting',k)}
const rd90=P.findIndex(t=>/search the whole forest/.test(t)),sv90=P.findIndex(t=>/sang the last line sitting down/.test(t));if(rd90>=0){if(!/landed softly/.test(P[rd90]))add('90 the aerial search never lands (the walk would begin in the air)',at(rd90));if(sv90>=0&&rd90>sv90)add('90 the aerial search comes after the solve',at(rd90))}
const lv90=P.findIndex(t=>/^Then (.+) said goodnight, and set off (home to|for home)/.test(t));if(lv90>=0){const lvs90=P[lv90].match(/^Then (.+) said goodnight, and set off/)[1].split(/, | and /).filter(Boolean);P.forEach((t,j)=>{if(j!==lv90&&lvs90.some(n=>new RegExp('"Goodnight[^"]*," said [^.]*\\b'+esc90(n)+'\\b').test(t)))add('90 a companion goodnights twice (in the group line and in his own going-home)',at(lv90))})}}}
{ // 91: V4.80 - goodbyes precede the journey home (engine-wide; found in V4.79's small-party lullaby draws, then proved on V4.79 in six of the seven little adventures - 31 of 3,500 draws: teddy 5, treasure 8, duckling 3, lullaby 5, den 4, alien 6, trick 0, every one a won-over naughty one's waved goodbye, the lullaby's own telling-bye among them), and the lullaby flight's two placements: the friend's idea leads her climb, and everyone is placed during the flight. The journey-home test is the class 83 set plus a telling's soft home, the friend's goodnight-in-words setting-off and the getting-late going-home; the reflection that opens "Before they set off for home," is a wind-down beat, not the journey, and is excluded, as in the engine's closing pass. The companion's going-home paragraph (class 83) and the favourite-part question (V4.66) keep their places after the journey home - neither is a farewell beat.
const pl91=s.plan||{},HOME91=t=>!/^Before they set off for home,/.test(t)&&(/^(Back home|Home at last|When [A-Z][a-z]+ got home)/.test(t)||/climbed back|carried .* home|sailed home|flew home|drove slowly home|pedalled slowly home|chugged home|sat on the magic carpet again|When it was time to go home/.test(t)||/^With tired steps,/.test(t)||/^As .* set off for home, .*goodnight in words/.test(t)||(/^Now it was getting late/.test(t)&&/set off for|went slowly home/.test(t))),ji91=P.findIndex(HOME91);
if(ji91>=0){const nn91=pl91.naughty&&kit.naughty[pl91.naughty]?(kit.naughty[pl91.naughty].name||''):'',fn91=pl91.friend||'',esc91=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
P.forEach((t,j)=>{if(j<=ji91)return;if(/^Before going home, /.test(t))add('91 a helper farewell follows the journey home',at(j));if(nn91&&new RegExp('^'+esc91(nn91)+' waved goodbye').test(t))add('91 a won-over naughty one waves goodbye after the journey home',at(j));if(nn91&&t.includes(nn91)&&/thanked the friends, and waved goodbye/.test(t))add('91 a won-over naughty one waves goodbye after the journey home',at(j));if(fn91&&new RegExp('^'+esc91(fn91)+' waved goodbye, and went on').test(t))add('91 a friend waves goodbye after the journey home',at(j))})}
if(bk==='lullaby'){const rd91=P.findIndex(t=>/search the whole forest/.test(t));if(rd91>=0){const fl91=P[rd91];if(!/^"I have an idea!"/.test(fl91)||fl91.indexOf('Climb on my back')<fl91.indexOf('search the whole forest'))add('91 the flight opens with the command, not the idea',at(rd91));
const esc91=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),ground91=[];if(pl91.papa&&P.slice(0,rd91).some(t=>new RegExp('\\b'+esc91(pl91.papa)+'\\b').test(t)))ground91.push(pl91.papa);const nn91=pl91.naughty&&kit.naughty[pl91.naughty]?(kit.naughty[pl91.naughty].name||''):'';if(nn91&&P.slice(0,rd91).some(t=>t.includes(nn91)&&/join the search/.test(t))&&P.slice(0,rd91).some(t=>/I will!/.test(t)))ground91.push(nn91);
ground91.forEach(nm=>{if(!fl91.includes(nm)||!/followed the path through the trees/.test(fl91))add('91 '+nm+' is unplaced during the flight (not on the ground below)',at(rd91));if(!new RegExp(esc91(nm)+'[^.]*hurried up the path to join them').test(fl91)&&!/hurried up the path to join them/.test(fl91))add('91 the ground party never rejoins after the landing',at(rd91))});
if(ground91.length&&!/followed the path through the trees, watching/.test(fl91))add('91 the flight places nobody on the ground below',at(rd91))}}}
{ // 92: V4.81 - the fallback seed agrees with the party it meets (the lullaby matrix sweep: the faraway lands carry no kit seed - their helpers are generated - so the engine's fallback is their only seed, and it stood hard-coded plural: a lone hero was met with "she were coming", and "waiting to meet them" stood before "came along with her", in every solo faraway draw). The verb and the meeting now take the party's own tokens ({tWere}, {tThem}); a party reads exactly as before.
P.forEach((t,j)=>{if(/\b(she|he) were\b/.test(t))add('92 a singular traveller is met with a plural verb (she/he were)',at(j))});
if(bk==='lullaby'&&(s.plan||{}).place==='faraway'){const sd92=P.findIndex(t=>/waiting to meet/.test(t));if(sd92>=0){const pl92=s.plan||{},solo92=(pl92.heroes||[]).length===1&&!pl92.papa&&!pl92.friend;if(solo92&&/meet them\b/.test(P[sd92]))add('92 the faraway seed waits to meet them, but one traveller came',at(sd92))}}}
{ // 93: V4.81 - a pronoun keeps its case (the matrix sweep: with three heroes aboard, {Name} fills by pronoun, and the fill's case test missed 'against' - Mittens rubbed her head "against they" in every three-hero kitten draw, while the teddy's "gave them" beside it showed the machinery right and the word list one word short). 'against' is in the list now; the words below can only take an object, so the subject form after one is always a fault.
P.forEach((t,j)=>{if(/\b(against|towards|toward|beside|between|among|upon|beneath|underneath|alongside) they\b/.test(t))add('93 a subject pronoun stands in an object slot (against they)',at(j))})}
{ // 94: V4.81 - the snug is the helper's to name, and the bed is climbed into with its comma (the matrix sweep: Giant Land's snug called Rumble's house "his house" inside Rumble's own spoken datum - the narrator's phrase in the owner's mouth, where his seed had already placed the armchair; and one shared sleep ending ran "squashy pillow and pulled the covers up" where its sibling ending breathes with a comma).
if(bk==='lullaby')P.forEach((t,j)=>{if(/cosiest place/.test(t)&&/\bin (his|her) house\b/.test(t))add('94 the helper names her own house in the third person (in his/her house)',at(j))});
P.forEach((t,j)=>{if(/pillow and pulled/.test(t))add('94 the bed is climbed into without its comma (pillow and pulled)',at(j))})}
{ // 95: V4.82 - no presence reminder tag stands in a Lost Lullaby (Laurence's ruling on the matrix sweep's held item, following Paper Laurence: 127 tags in 111 of 572 stories, Papa 45 of them). The presence keepers do not run in this telling - its beats account for presence by placement and action - so a keeper's wording in a lullaby story is a fault however it got there. The shapes are the keepers' own sentences.
if(bk==='lullaby')P.forEach((t,j)=>{if(/\b(was there too, close by|was still there, close by|stayed close by|was still with (them|him|her)|kept close beside (them|him|her))\./.test(t))add('95 a presence reminder tag stands in a lullaby',at(j))})}
{ // 96: V4.82 - the change of form agrees with who actually changes (the Fairyland corner of the matrix sweep, proved on V4.81 first: "Slowly, Papa turned into a fairy, with shimmering wings on their backs" in every lone-Papa draw, and "But Rumble stayed just the same... But Rose stayed just the same..." in one paragraph in every kid + storybook-hero + Rose draw). Fixed in the shared Secret Way machinery: a lone changer takes the singular look, Papa included, and the unchanged are named together with the sentence said once. The markers below are the phrases that can only belong to a group - a plural "their" or a plural hat in the change paragraph of a story whose changed list names one person. (A single creature's own stripes, ears, wings and whiskers are plural honestly and are not markers.) The same verification sweep found France's "tall white hats" and America's "big hats" standing on lone changers - lookOne's list now fits those two as well.
const pl96=s.plan||{},ch96=pl96.changed;if(ch96&&ch96.who&&!/ and |, /.test(String(ch96.who)))P.forEach((t,j)=>{if(/turned into/.test(t)&&(/\btheir\b/.test(t)||/\bhats\b/.test(t)))add('96 a lone changer carries the group phrase (their/hats)',at(j))});
P.forEach((t,j)=>{if((t.match(/stayed just the same/g)||[]).length>1)add('96 the unchanged are told twice in one paragraph that they stayed just the same',at(j))})}
{ // 97: V4.82 - every lullaby refrain appearance is answered (the single-voice path is killed: it never fired in the sweep's 572 draws, and the kit's appearances now stand in two voices with the {answerers} slot). An appearance nobody answers - or an unfilled slot - is a fault. The Lullaby Bird's own song (La, Loo, Lee, Hmmm) is not an appearance and is left alone.
if(bk==='lullaby')P.forEach((t,j)=>{if(/"La, laa, laaa/.test(t)&&!/laaaa, soft and low/.test(t)&&!/answered/.test(t))add('97 a lullaby refrain appearance stands in one voice (nobody answers)',at(j))})}
{ // 187: V4.138 - the lullaby notes are all LA (Laurence, 2026-12-13: "just with a different pitch and duration. That's what real singers do"). High short La, lower longer Laa, lower longer still Laaa, lost note lowest longest Laaaa, at search, counting, humming, refrain and final song. Loo/Lee/Hmmm extinct.
if(bk==='lullaby'){const T187=P.join(' ');
if(/\b(Loo|Lee|Hmmm)\b/.test(T187))add('187 an old lullaby note form stands (Loo/Lee/Hmmm)',k);
if(!/high, short "La"/.test(T187)||!/lower, longer "Laa"/.test(T187)||!/lower, longer still "Laaa"/.test(T187))add('187 a found note is not pitched and timed in words',k);
if(!/lowest, longest "Laaaa"/.test(T187))add('187 the lost note is not the lowest, longest la',k);
if(!/"La, Laa, Laaa, Laaaa/.test(T187))add('187 the whole lullaby is never sung in la',k)}}
{ // 98: V4.83 - each descriptor group in the opening carries its own "called" (Laurence's beach reader pass: "two little girls and a man called Frankie, Flora and Papa" - one "called" serving two kinds of people). The text before the FIRST "called" of the opening sentence may hold only one kind of descriptor; the named cast phrase (castNamed) builds it group by group, and class 45's span test watches the grown-up case in its own sweep.
const f98=String(P[0]||'').split('.')[0],ci98=f98.indexOf(' called ');if(ci98>=0){const pre98=f98.slice(0,ci98);if(/\blittle (boy|girl|boys|girls|children)\b/.test(pre98)&&/\b(a man|a woman|two men|two women|grown-ups|men|women)\b/.test(pre98))add('98 one "called" serves two descriptor groups in the opening',at(0))}}
{ // 99: V4.83 - the retired introduction and the magic's claimed hour and source are extinct (Laurence's reader pass). Papa's introduction is the Wizard lines now, in all three of its homes; the arrival magic paragraph no longer says "The magic had done it" (a source) or "Tonight the magic was everywhere" (an hour the story may not have fixed - the beach story was a day trip). The gates' transformation text carried the joke's other shapes until V4.84, when Laurence's ruling ("get rid of the bit fat joke everywhere", 2026-12-09) retired the joke on the whole product surface; class 103 guards every shape of it, in stories and in the pieces.
P.forEach((t,j)=>{if(/a bit fat, but (he|she) was always a hero/.test(t))add('99 the retired fat/hero introduction stands in a story',at(j));if(/Tonight the magic was everywhere/.test(t))add('99 the magic claims an hour the story never fixed (Tonight the magic was everywhere)',at(j));if(/The magic had done it\./.test(t))add('99 the magic claims its source (The magic had done it)',at(j))})}
{ // 103: V4.84 - the bit fat joke is extinct in story output, in every shape it ever wore. Class 99 banned only the retired introduction; the transformation beats carried the rest until this build rewrote them without it, and the picture-prompt look and the Customise lines carried it outside the stories. Any of the joke's shapes in a story is a fault, whoever the grown-up is.
const FAT103=/a bit fat|slimmer than before|tight around the middle|big, round spinning top|bounce the biggest/i;P.forEach((t,j)=>{if(FAT103.test(t))add('103 the retired bit fat joke stands in a story',at(j));if(/\{[A-Za-z]+\}/.test(t))add('103 an unfilled token stands in a story (the rewritten pieces open on {PapaHis}, which had no token until this build)',at(j))})}
{ // 104: V4.85 - the beach keeps one clock: today (Laurence's ruling, 2026-12-09, on reading the V4.83 demonstration: "There is a clash between this evening and today. Make it today every time for the beach."). A story whose built place is the beach may not run in the evening register: no pink-sky opening, no "This evening" friend introduction, no "Tonight, magic would happen", no tonight bridge into the adventure, no grown-up who "had come to spend the evening", and none of the mid-story evening phrases the beach fit replaces (the broom's evening sky, the fox's rest of the evening, the goblin's all evening, the sharing closer's "I shared tonight"). NOT guarded, deliberately: the bedtime frame is not the story's clock - the goodnight ending's "had happened tonight", the friends' general "especially at bedtime", the day's own evening arriving at the close (the picnic under the first stars, the journey home through the evening, the television closer's "That evening" at home), and the Lullaby Bird's premise, whose missing song belongs to the night at every place. Other places keep their evening variants untouched.
const pl104=s.plan||{};if(pl104.place==='beach'&&!(kit.problems[bk]||{}).eveningTrip){   /* V4.114: an evening-trip telling at the beach keeps its evening clock - the beach today register governs day trips, not a planned evening */const BAD104=[/the evening sky was turning pink/,/^This evening, .* was off on an adventure/,/Tonight, magic would happen\./,/And tonight, .* (adventure was waiting|very special night|something exciting was about to happen)/,/had come to spend the evening with/,/over the rooftops and into the evening sky/,/didn't play a single trick for the rest of the evening/,/being kind and fair to .* all evening/,/"I shared tonight,"/,/"What a night,"/];P.forEach((t,j)=>{if(BAD104.some(re=>re.test(t)))add('104 a beach story runs in the evening register (today, every time)',at(j))})}}   // V4.86: "What a night," joins the list - the bedtime summing-up follows the story's clock, and the beach fit in app_main gives a today story "What a great day," from a hero's mouth; the shared ending keeps its night at every other place
{ // 105: V4.86 - a train arrives at the place's station (Laurence's second Treasure Hunt pass: "Trains do stop at stations"). The shared journey climbs out of the train at {trainStop}; every place now carries one, so no arrival may land bare "on the beach" or the like - the arrival sentence must name a station or a platform. The kit-side guard below holds the data.
P.forEach((t,j)=>{const m105=t.match(/[^.]*climbed out of the train[^.]*/g);if(m105&&m105.some(x=>!/station|platform/.test(x)))add('105 a train arrival does not name its station',at(j))})}
{ // 106: V4.86 - a friend's close follows her introduction (Laurence's second pass: Sparkle's glow belongs to her horn, which her introduction lit; her bedtime line gave it to her mane). No story may carry the mane-glow; the kit-side guard below holds every friend's bed line against her about.
P.forEach((t,j)=>{if(/rainbow mane glowing/.test(t))add('106 the unicorn glows from her mane, which her introduction never lit',at(j))})}
{ // 107: V4.86 - "until the next time" is extinct (Laurence's second pass: the friend who goes quiet stays quiet "until the next adventure"). The kit-side guard below holds both gate texts.
P.forEach((t,j)=>{if(/until the next time/.test(t))add('107 a friend goes quiet only until the next time',at(j))})}
{ // 108: V4.86 - the collective noun follows the party (Laurence's second pass: "the little family" where the party is the heroes plus Papa, their grown-up; "the friends" for other parties). Silent in the standard child-settings run, like class 45; fires in the grown-up-settings sweep, where a family party's opener shapes may not be headed by "The friends".
const pl108=s.plan||{},ad108=(S.children||[]).filter(c=>c.adult).map(c=>c.name.trim().toLowerCase()),hs108=(pl108.heroes||[]).map(x=>String(x).trim().toLowerCase());if(hs108.length>=3&&(pl108.papa||hs108.some(h=>ad108.includes(h))))P.forEach((t,j)=>{if(/The friends (never went on an adventure|loved adventures)/.test(t)||/the friends' best friend/.test(t))add('108 a family party is called the friends',at(j))})}   // V4.86: the family condition is the note's own - the party is the heroes plus Papa, along or among them - so the standard sweep's Papa draws guard it too, and the grown-up-settings sweep (adult heroes, class 45's) guards the other arm
{ // 109: V4.86 - the Ready exchange is preceded by the getting-ready frame (Laurence's second pass: "The family was getting ready for today's adventure."). Wherever a paragraph carries the exchange, it opens with the frame, its noun fitted to the party and its register to the story's clock; the kit-side guard below holds the two exchange pieces.
P.forEach((t,j)=>{if(/"Ready\?" asked/.test(t)&&!/^(The family was|The friends were) getting ready for (today's|tonight's) adventure\. /.test(t))add('109 the Ready exchange stands without its getting-ready frame',at(j))})}
{ // 110: V4.87 - Laurence's cast rules hold in the engine, however the choice arrived (picker, Surprise, saved choice): a travelling magical friend and the grown-up never come together - if a companion comes, the grown-up stays home. The standard run's friends are all travelling magical friends and its Papa draws are 40%, so this fires on any build where the clamp is missing; the cap of three people and the storybook-companion arm are exercised by the cast sweep (gen_cast.js in the takeover folder).
if(o.papa&&o.friend&&(s.plan||{}).papa)add('110 the grown-up came along with a companion (V4.87 cast rules)',k)}
{ // 111: V4.88 - the grown-up is introduced in the opening, with the rest of the cast (Laurence's third Treasure Hunt pass: "Papa has been lost from the introduction" - he first appeared inside the trip paragraph). The papacame paragraph stands in the opening, before the journey in the spend order, and no longer paragraph carries his coming along inside it. (Text and spend order, not paragraph indices: the segs drift from the paragraphs wherever a pass splices one list without the other - class 100's lesson.)
if((s.plan||{}).papa){const pc111=sg.findIndex(x=>/^papacame/.test(x));if(pc111>=0){const ts111=sg.findIndex(x=>/^tset\./.test(x));if(ts111>=0&&pc111>ts111)add('111 the grown-up is introduced after the journey begins, not in the opening',k)}P.forEach((t,j)=>{if(/had come along too/.test(t)&&t.trim().length>40)add('111 the grown-up first appears inside a longer paragraph, not introduced in the opening',at(j))})}}
{ // 112: V4.88 - the map is taken out before its words are read (Laurence's third pass: "Papa gently removed the map from the bottle", fitted to whoever reads). Where a mapout beat was spent, its line stands in the story before the first singing of the words.
if(bk==='treasure'&&sg.some(x=>/^mapout\./.test(x))){const mi112=P.findIndex(t=>/gently removed the map from the bottle/.test(t)),ri112=P.findIndex(t=>/find the lot/.test(t));if(mi112<0)add('112 the map is never taken out of the bottle',k);else if(ri112>=0&&mi112>ri112)add('112 the map is taken out after its words are first sung',at(mi112))}}
{ // 113: V4.88 - the treasure words never drift (Laurence's third pass): the refrain's last line is "you'll find the lot" at every singing - two singings stand in every treasure story - and the ending's reply stands once, "And we found the lot!"
if(bk==='treasure'){P.forEach((t,j)=>{if(/find the lot/.test(t)&&!/you'll find the lot/.test(t))add('113 the treasure words drift from "you\'ll find the lot"',at(j))});const n113=P.filter(t=>/you'll find the lot/.test(t)).length;if(sg.some(x=>/^refrain\.treasure#0/.test(x))&&n113!==2)add('113 the singings carrying "you\'ll find the lot" ('+n113+')',k);const sing113=P.filter(t=>/^"X marks the spot," sang/.test(t));if(sg.some(x=>/^refrain\.treasure#0/.test(x))&&sing113.length!==2)add('113 a singing does not stand in its own paragraph ('+sing113.length+', cluster B)',k);P.forEach((t,j)=>{if(/read (out )?the words/.test(t)&&/X marks/.test(t))add('113 the map words are quoted at the reading, not first sung (cluster B)',at(j))});if(sg.some(x=>/^refrain\.treasure#2/.test(x))&&!P.some(t=>/And we found the lot!/.test(t)))add('113 the ending cheer lost its reply',k)}}
{ // 114: V4.88 - the beach telling's kills (Laurence's third pass): the boulder paragraph is deleted (the strong power is neither used nor introduced in this telling), and no cave in this telling is cosy - the clue, the wondering and the finding all say cool. (The generic solve's "cosy corner" is not a cave and is not this telling's; it stands outside this class.)
if(bk==='treasure'&&(s.plan||{}).place==='beach'){P.forEach((t,j)=>{if(/cosy and quiet|quiet and cosy|cosy cave/.test(t))add('114 a cosy cave stands in the beach telling',at(j));if(/\bboulder\b/.test(t))add('114 the deleted boulder paragraph stands in the beach telling',at(j))});if(sg.some(x=>/^puse\.strong/.test(x)))add('114 the strong power is used in the beach telling (the boulder is deleted)',k)}}
{ // 115: V4.88 - the treasure cheer is a call and a reply (Laurence's concurrence item): the one who calls "X marks the spot!" does not also shout the reply.
if(bk==='treasure'){const ch115=P.findIndex(t=>/And we found the lot!/.test(t));if(ch115>=0){const call115=P[ch115].match(/([A-Z][a-z]+) smiled and cried, "X marks the spot!"/),rep115=P[ch115].match(/And (.+) shouted, "And we found the lot!"/);if(call115&&rep115){if(new RegExp('\\b'+call115[1]+'\\b').test(rep115[1]))add('115 the caller of the cheer also shouts the reply',at(ch115));const hp115=(s.plan||{}).helper;if(hp115&&!new RegExp('\\b'+hp115+'\\b').test(rep115[1]))add('115 the reply crowd leaves the helper out',at(ch115))}}}}
{ { // 166: cluster B - Lost Teddy + Treasure Hunt corners. Premise before the journey, helper watching as arranged, a fitted tour, lead-back goodbye at the way out; teddy described once, cousin placed before the solve, deduction attributed, no song paper; treasure singing wakes the dots, no spade, click beside visible magic.
if(bk==='teddy'||bk==='treasure'){const T165=P.join(' '),pl165=s.plan||{};
if(!/had planned/.test(T165))add('166 no planned-visit premise stands',k);
if(!/watching for (them|him|her)/.test(T165))add('166 the helper is not watching as arranged',k);
const bespoke165=(bk==='teddy'&&['museum','river'].includes(pl165.place))||(bk==='treasure'&&pl165.place==='beach');
if(!bespoke165&&!/showed (them|him|her) around/.test(T165))add('166 no fitted tour stands',k);
if(bk==='treasure'&&pl165.place==='beach'){if((T165.match(/Goodbye, Clem/g)||[]).length>1)add('166 Clem is farewelled twice',k)}
else if(!/led [^.]* back/.test(T165))add('166 the helper does not lead the party back to the way out',k);
if(pl165.keeper&&o.transport==='secret'&&!/Hello,/.test(T165))add('166 the gatekeeper is not greeted',k);
if(bk==='teddy'){if(/among the rubbish|slipped from [^.]* pocket/.test(T165))add('166 the song paper route stands again',k);
const d165=(T165.match(/soft old teddy/g)||[]).length;if(d165!==1)add('166 Mr Buttons is described '+d165+' times, not once',k);
const ci165=P.findIndex(t=>/littlest cousin had come to visit/.test(t)),si165=P.findIndex(t=>/littlest cousin/.test(t)&&/borrowed him/.test(t));
if(si165>=0&&(ci165<0||ci165>si165))add('166 the cousin is not placed before the solve',k);
P.forEach((t,j)=>{if(/thought hard/.test(t)&&!/said/.test(t))add('166 the deduction quote is unattributed',at(j))});
if(/trotted behind|listening ride/.test(T165)&&!/slid down|climbed down/.test(T165))add('166 the ride ends with no dismount',k);
if(pl165.place==='museum'&&!/hook beside the cupboard|hung [^.]*key/.test(T165))add('166 the museum key is not placed on its hook',k)}
if(bk==='treasure'){if(/\bspade\b/.test(T165))add('166 a spade is fetched from nowhere',k);
const s2_165=P.findIndex(t=>/sang [^.]* again/.test(t)),dt165=P.findIndex(t=>/dots had appeared|glowing dots|dots were glowing/.test(t));
if(s2_165>=0&&!(dt165>s2_165))add('166 the second singing does not wake the dots',k);
const pre165=P.slice(0,Math.max(0,P.findIndex(t=>/read (out )?the words/.test(t)))).join(' ');
if(/dotted line|big red X/.test(pre165))add('166 the map already carries its dots or X at the start',k);
if(pl165.papa){const ck165=P.filter(t=>/clicked (his|her) fingers/.test(t));if(ck165.length===1&&!/dots|clickety-clack|turned into|began to talk|flew|soared|climbed on|Climb on|rode|riding|clip-clop|trotted|travelling into the future|My Magic Diary|Spell Book|songs page/.test(ck165[0]))add('166 the click stands beside no visible magic',k)}}
}}
// 116: V4.88 - a companion goodnights once, in every adventure (the lullaby rule, engine-wide by Laurence's concurrence): where the party's spoken goodnight already names every leaver, the going-home paragraph may not say the word again.
const lv116=P.findIndex(t=>/^Then (.+) said goodnight, and set off (home to|for home)/.test(t));if(lv116>=0){const lvrs116=P[lv116].match(/^Then (.+) said goodnight, and set off/)[1].split(/, | and /).filter(Boolean),esc116=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(P.some((t,j)=>j!==lv116&&lvrs116.every(nm=>new RegExp('"Goodnight[^"]*," said [^.]*\\b'+esc116(nm)+'\\b').test(t))))add('116 a companion says goodnight twice',at(lv116))}}
{ // 117: V4.88 kit-side - the baddy native lists (Laurence's ruling): every kit baddy carries its places, and the fits the brief names hold.
{ // 118: V4.88 - the magic object belongs to the Treasure Hunt alone (Laurence): there it is found in the story (an ofind beat at the solve), never brought (no ohave) and never used as a finder (no ouse - the sudden helper in another form); in every other adventure no object is drawn at all.
{ // 119: V4.88 - the special power is killed (Laurence): no story carries a chosen power - no plan entry, no introduction (phave), no use (puse) - however the choice arrived, and the seeded children carry profile powers ('strong', 'fly'), so this fires on any build where the dimension survives. Adventure-native changes of form (the Secret Way's, a transformation premise) are not the chosen power and stand outside this class.
{ // 120: V4.88 - conflict is fixed per adventure and the strength is a World fact (Laurence): no story carries a free conflict - no plan entry, and no free-floating conflict beat (cstart/cmend, the arcs that announce their own premise). Each adventure keeps the conflict built into its own frame, which lives in its telling and stands outside this class.
{ // 121: V4.88 - the story's theme is selected from the lead child's growth theme (Laurence): bravery for the frightened and the giving-up, generosity for the sharing and the greedy, patience for the cross and the waiting, kindness for the unkind and the jealous, including for the show-off; a growth theme that maps to none (newfood, bedtime, screens) imposes no theme, and no growth theme means no theme at all.
const th121=(s.plan||{}).themes||[],w121=(s.plan||{}).worry,MAP121={shy:'bravery',dark:'bravery',worries:'bravery',giveup:'bravery',sharing:'generosity',greedy:'generosity',cross:'patience',waiting:'patience',unkind:'kindness',jealous:'kindness',showoff:'including'};if(!w121&&th121.length)add('121 a theme stands with no growth theme behind it',k);if(w121&&MAP121[w121.key]&&!(th121.length===1&&th121[0]===MAP121[w121.key]))add('121 the theme is not the growth theme\'s own',k);if(w121&&!MAP121[w121.key]&&th121.length)add('121 a theme stands for a growth theme that maps to none',k)}
{ // 122: V4.89 - the grown-up leads or walks with the children, never behind them (Laurence's fourth Treasure Hunt pass: "If he is following, he is not looking after") - in the beach telling: no "close behind" or "just behind" tag on him anywhere, and on the train his own boarding stands (he takes the children to the station and they climb aboard together).
const pl122=s.plan||{},esc122=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(bk==='treasure'&&pl122.place==='beach'&&pl122.papa){const pp122=esc122(pl122.papa);P.forEach((t,j)=>{if(new RegExp(pp122+' close behind|with '+pp122+' just behind').test(t))add('122 the grown-up trails the party',at(j))});if(pl122.transport==='train'&&!P.some(t=>new RegExp(pp122+' took .+ to the station\\.').test(t)))add('122 the grown-up\'s own boarding does not stand on the train',k)   // V4.92: the anchor is dropped - the boarding sentence stands inside the boarding paragraph, after the planned-trip lead (Laurence's fourth pass), so the anchored form could never match and the guard had no teeth; proved on the V4.91 build, where the same draws fail the anchored form 114/114 while the sentence itself stands in every one
}
if(pl122.papa){const pp122=esc122(pl122.papa),re122=new RegExp(pp122+' was there too|'+pp122+' was still there|'+pp122+' stayed close by\\.|with '+pp122+' close by|with '+pp122+' just behind|with '+pp122+' close behind');P.forEach((t,j)=>{if(re122.test(t))add('122 a grown-up presence tag stands in the generic kit',at(j))})}}   // V4.91 (class A): the guard leaves the beach telling and covers the whole kit - the presence-tag forms ("was there too, close by", "was still there, close by", "stayed close by.", "with {papa} close by", "just behind", "close behind") may not stand in ANY story with a grown-up along; the V4.90 demonstrations found them alive in the den and the duckling, whose tellings are generic
{ // 123: V4.89 - the bottle discovery in Laurence's staging (fourth pass): the paper comes out inside the discovery (cork out, old paper, its words at the TOP and its drawing underneath, everyone leans in, a hero cries what it is) - and the retired shapes are gone: no map taken out of the bottle in a beat of its own, no presence tag on the closer look.
const pl123=s.plan||{};if(bk==='treasure'&&pl123.place==='beach'){if(!P.some(t=>/pulled out the cork and gently took out a piece of paper/.test(t)))add('123 the bottle is not opened in the discovery',k);if(!P.some(t=>/At the top were some words\. Underneath was a drawing\./.test(t)))add('123 the words and the drawing are not in their places (words at the top)',k);if(!P.some(t=>/It's a map!" cried/.test(t)))add('123 no hero cries that it is a map',k);P.forEach((t,j)=>{if(/gently removed the map from the bottle/.test(t))add('123 the map is taken out of the bottle in the retired beat',at(j));if(/looked at the bottle more closely, with/.test(t))add('123 the presence tag stands on the closer look',at(j))})}}
{ // 124: V4.89 - Kerry's Ice Cream Shop is named, on Clem's tour and in the first clue (Laurence's fourth pass): the steps are counted from a fixed point, because the bottle could have washed up anywhere; Count, not Walk - the counting aloud is the join-in.
const pl124=s.plan||{};if(bk==='treasure'&&pl124.place==='beach'){if((P.join(' ').match(/Kerry's Ice Cream Shop/g)||[]).length<2)add('124 Kerry\'s Ice Cream Shop is not named on the tour and in the clue',k);if(!P.some(t=>/Count ten steps from Kerry's Ice Cream Shop towards the sea, then look down\./.test(t)))add('124 the first clue does not count from the shop',k)}}
{ // 125: V4.89 - the map dialogue is cast from whoever is present (Laurence's fourth pass): the singing is proposed by a named speaker in every form, and the magic is shown, not announced - the glowing dots appear on the map; the two-sides cave checking and the empty caves are retired. A flight to the cave (the friend's own idea, or her skill) arrives by itself and stands outside the dots.
const pl125=s.plan||{};if(bk==='treasure'&&pl125.place==='beach'){if(pl125.friend){if(!P.some(t=>/remembered the (map|singing words)/.test(t)&&/Let's sing it again/.test(t)))add('125 the friend\'s proposal does not stand in her exchange (cluster B cast form)',k)}else if(!P.some(t=>/Let's sing (it all together|it again)/.test(t)&&/said [A-Z]/.test(t)))add('125 the singing is proposed with no owner',k);P.forEach((t,j)=>{if(!pl125.friend&&/sing it altogether/.test(t))add('125 the retired floating proposal stands',at(j));if(/both were empty|crossed to the other side/.test(t))add('125 the retired cave checking stands',at(j))});if(!P.some(t=>/Climb on my back|Just like the song!/.test(t))&&!P.some(t=>/The dots were glowing\./.test(t)))add('125 the glowing dots do not appear on the map',k)}}   // the friend's form stands as before (Laurence's fourth pass): she remembers, asks, and proposes in her own continuing speech; the floating shape is retired only where it floated - the forms with nobody to own it, which now carry the attributed exchange
{ // 126: V4.89 - the X is painted on the boat's side, with an arrow pointing down (Laurence's fourth pass): the boat itself is the marker, a picture a child keeps; an X standing beside it is retired.
const pl126=s.plan||{};if(bk==='treasure'&&pl126.place==='beach'){if(!P.some(t=>/Painted on its side was a big red X\. And an arrow, pointing down\./.test(t)))add('126 the painted X does not stand on the boat',k);P.forEach((t,j)=>{if(/right beside it was a big red X/.test(t))add('126 the X stands beside the boat in the retired shape',at(j))})}}
{ // 127: V4.89 - the digging is by hands, on the guide's knowledge (Laurence's fourth pass): the spade errand is cut (a carried crab cannot run errands, and a crab's spade would dig nothing); Clem contributes what a guide can - "Treasure is never lying on top" - and a hand finds what is hard.
const pl127=s.plan||{};if(bk==='treasure'&&pl127.place==='beach'){if(!P.some(t=>/"Treasure is never lying on top," said/.test(t)))add('127 the guide\'s knowledge line does not stand',k);if(!P.some(t=>/dug with (their|his|her) hands/.test(t)))add('127 the party does not dig with their hands',k);P.forEach((t,j)=>{if(/came back with a little spade|with a clonk/.test(t))add('127 the spade errand or its sound stands',at(j))})}}
{ // 128: V4.89 - the telling's own farewell (Laurence's fourth pass, his text): the summing-up, the lateness as the clock, and the guide walking home by his own choice - and no stock "Before going home" farewell standing beside it.
const pl128=s.plan||{},hn128=pl128.helper,esc128=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(bk==='treasure'&&pl128.place==='beach'&&hn128){if(!P.some(t=>/would find treasure sweeties/.test(t)))add('128 the telling\'s own farewell does not stand',k);if(!P.some(t=>new RegExp(esc128(hn128)+' said (he|she) was quite happy to walk home alone').test(t)))add('128 the guide does not choose to walk home',k);P.forEach((t,j)=>{if(/^Before going home,/.test(t)&&t.includes(hn128))add('128 the stock farewell stands beside the telling\'s own',at(j))})}}
{ // 129: V4.90 - the grown-up frame (Laurence's rulings): the introduction and the whispered ending are a matched pair, and the pair stands WHENEVER a grown-up came along, in every adventure and place and whatever shape the close takes - the introduction (always there to look after them; the Wizard lines, this check's grown-up being Papa, who is he) and the exchange in the close's last two paragraphs (the question mumbled, the MAYBE whispered, the children already fast asleep), the goodnight still last where the exchange closes the story. Where no grown-up came along, NEITHER half stands. And no "Shhh" stands in any story (his standing rule).
const pl129=s.plan||{},J129=P.join('\n'),T129=P.slice(-2).join('\n'),L129=P[P.length-1]||'';
if(pl129.papa){if(!/always there to look after/.test(J129)||!/used to be a Wizard/.test(J129)||!/would not say, but magic seemed to follow/.test(J129))add('129 the grown-up introduction does not stand',k);if(!/Perhaps it came from a (wizard|lizard)/.test(T129))add('129 the whispered ending does not stand in the close',k);else{if(!/mumbled/.test(T129)||!/Where did the magic come from today\?/.test(T129))add('129 the mumbled question does not stand in the close',k);if(/Perhaps it came from a (wizard|lizard)/.test(L129)&&!/Goodnight(?:, [^.!]*)?\.$/.test(L129.trim()))add('129 the goodnight is not last after the whispered ending',k)}}
else{if(/Perhaps it came from a (wizard|fairy|lizard|dairy)/.test(J129))add('129 the whispered ending stands with no grown-up along',k);if(/always there to look after/.test(J129)&&/used to be a (Wizard|Fairy)/.test(J129))add('129 the grown-up introduction stands with no grown-up along',k)}
P.forEach((t,j)=>{if(/[Ss]hh{2,}/.test(t))add('129 a Shhh stands in a story',at(j))})}
{ // 130: V4.91 (class B) - the frame exchange keeps the closing-lines order: the falling-asleep beats, then the exchange, then "happily ever after" (which must stand immediately before the goodnight cluster), the goodnight last. The V4.90 fallback put the exchange after the happily line in the den demonstration, and shapes stuttered (fast asleep before the exchange, almost asleep twice).
const pl130=s.plan||{};if(pl130.papa){const J130=P.join('\n'),ex130=J130.indexOf('Perhaps it came from a '),ha130=J130.indexOf('lived happily ever after');if(ex130>=0&&ha130>=0&&ha130<ex130)add('130 the whispered ending stands after happily ever after',k);const ep130=P.findIndex(t=>/Perhaps it came from a (wizard|fairy|lizard|dairy)/.test(t));if(ep130>=0){const pre130=P[ep130].slice(0,P[ep130].indexOf('Perhaps it came from')).replace(/whole house is fast asleep/g,'');if(/fast asleep/.test(pre130))add('130 the close is fast asleep before the whispered ending',at(ep130));if((P[ep130].match(/almost asleep/g)||[]).length>1)add('130 the close says almost asleep twice in one paragraph',at(ep130))}const hp130=P.findIndex(t=>/lived happily ever after/.test(t));if(hp130>=0&&!/lived happily ever after\.\s*(Goodnight|Good night|Night night|Sweet dreams|Sleep tight)/.test(P[hp130]))add('130 happily ever after does not stand immediately before the goodnight cluster',at(hp130))}}
{ // 131: V4.91 (class C) - the grown-up's introduction is Laurence's standalone paragraph in every seat: no seat compresses it into a clause inside another sentence (the gate's go line did, in the den demonstration: "crawled inside, with Papa, the grown-up who lived with..."), and by the Secret Way the standalone form stands, with its coming-along sentence.
const pl131=s.plan||{},esc131=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(pl131.papa){const pp131=esc131(pl131.papa);P.forEach((t,j)=>{if(new RegExp('with '+pp131+', the grown-up who').test(t))add('131 the grown-up introduction is compressed into a clause',at(j))});if(pl131.transport==='secret'&&!P.some(t=>new RegExp('^'+pp131+' was the grown-up who lived with').test(t)))add('131 the standalone introduction does not stand by the Secret Way',k)}}
{ // 132: V4.91 (class D) - the clock is honest: a vehicle journey is a day trip (its boarding lead says "That day"), so no night-framed opening stands over it (the stars opening, the pink evening sky), no tonight line opens it (the bridge, the magic promise, a friend's "This evening,"), and no owls hoot on the bike's ride home.
const pl132=s.plan||{};if(pl132.transport&&pl132.transport!=='secret'&&!(kit.problems[bk]||{}).eveningTrip){   /* V4.114: a telling whose premise fixes an evening trip is not a day trip on any vehicle - its evening opening is the honest clock */if(/stars come out early|evening sky was turning pink/.test(P[0]||''))add('132 a night-framed opening stands over a day trip',at(0));P.slice(0,4).forEach((t,j)=>{if(/And tonight,/.test(t)||/Tonight, magic would happen/.test(t)||/^This evening,/.test(t))add('132 a tonight line stands over a day trip',at(j))});if(pl132.transport==='bike'&&P.some(t=>/owls hooted/.test(t)))add('132 owls hoot on the day trip\'s ride home',k)}}
{ // 133: V4.91 (class E) - a generic helper seed gives the join its beat: the party asks, the helper accepts, and only then does she come along. The bespoke meeting seeds (the museum's, the river's, the forest lullaby's, the beach's) are Laurence's own shapes and stand outside, as in class 56.
const si133=P.findIndex(t=>/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived|On the beach, close to the station,) /.test(t));if(si133>=0&&!/Close to the museum lived /.test(P[si133])&&!/Down by the river lived /.test(P[si133])&&!((s.plan||{}).problem==='lullaby'&&(s.plan||{}).place==='forest')&&!((s.plan||{}).problem==='treasure'&&(s.plan||{}).place==='beach')&&!((s.plan||{}).problem==='den'&&(s.plan||{}).place==='forest')){if(!/Will you come with (us|me)\?/.test(P[si133])&&!/waiting to meet|were coming, and was waiting|watching for/.test(P[si133]))add('133 a generic helper seed joins with no invitation',at(si133))}}
{ // 134: V4.91 (class F) - the found-words reading fits the transport: on a journey where a grown-up cannot sit and read (the Secret Way, the bike, the broomstick, the carpet, the balloon, the horse, the tractor) the words travel unread - no reading beat, no "time has gone so quickly" - and simply fall out on arrival.
const pl134=s.plan||{};if(pl134.papa&&pl134.transport&&['secret','bike','broom','carpet','balloon','horse','tractor'].includes(pl134.transport))P.forEach((t,j)=>{if(/read it with a smile|The time has gone so quickly/.test(t))add('134 the grown-up reads on a journey that cannot carry reading',at(j))})}
{ // 135: V4.92 - the den's premise stands before the journey, and the Spell Book is dumped for the adventure (Laurence's design, 2026-12-10): the premise (the children's idea, the place's guide named as the promised teacher) stands in every den story, ahead of the journey; no found-words beat stands in a den story (no Spell Book, no crumpled paper, no pocket fall); and the guide teaches the building song instead, before its first appearance.
if(bk==='den'){const pr135=sg.findIndex(x=>/^premise\./.test(x)),j135=sg.findIndex(x=>/^(tset|tjour|gate|arrive)\./.test(x));if(pr135<0)add('135 a den story has no premise',k);else if(j135>=0&&pr135>j135)add('135 the den premise stands after the journey begins',k);if(!P.some(t=>/had had an idea\. /.test(t)&&/wanted to build a (wooden )?den/.test(t)&&/had said (he|she) would show (them|him|her) how to do it/.test(t)))add('135 the den premise is not Laurence\'s shape (the idea, and the guide promised as teacher)',k);P.forEach((t,j)=>{if(/Spell Book|crumpled piece of paper|words of a little song for making a den/.test(t))add('135 a found-words beat stands in a den story',at(j))});if(!P.some(t=>/had a little song for making a den, and (he|she) taught it to/.test(t)))add('135 the guide never teaches the building song',k)}}
{ // 136: V4.92 - Old Owl is male, everywhere and in every telling (Laurence's ruling): no sentence gives Old Owl a feminine pronoun. The kit guard after the loop holds the source (the forest helper's hshe field, from which every Owl pronoun in the kit flows).
P.forEach((t,j)=>{t.split(/(?<=[.!?])\s+/).forEach(sn136=>{if(/Old Owl/.test(sn136)&&(/lived Old Owl\. She/.test(sn136)||/Old Owl[^.]*\bshe (said|was|had|smiled|looked|took|stood|nodded|sighed|taught|sang|called|blinked|hooted)\b/.test(sn136)||/Old Owl[^.]*\bher (tour|song|tree|words|idea|den)\b/.test(sn136)))add('136 Old Owl is given a feminine pronoun',at(j)+': '+sn136.slice(0,60))})})}
{ // 137: V4.92 - the hat letters (the den in the forest, by the Secret Way, Laurence's design): where the grown-up came along, each child's hat carries their own initial, the grown-up's hat carries the frame letter (W for the Wizard form, F for the Fairy form, the same fitting as the introduction and the whispered ending), the cover stands in the tunnel (Wise for the Wizard; for the Fairy she pauses and thinks, and says Funny), and at the meeting Old Owl answers only that the letter can stand for many things. The secret is never confirmed or denied, and no hat beat stands where no grown-up came along to wear a hat.
const pl137=s.plan||{};if(bk==='den'&&pl137.place==='forest'&&pl137.transport==='secret'){if(pl137.papa){const HL137=/used to be a Fairy/.test(P.join(' '))?'F':'W';(pl137.heroes||[]).forEach(h137=>{if(!P.some(t=>new RegExp('On '+h137.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+"'s hat was the letter "+(h137[0]||'').toUpperCase()+'( too)?\\.').test(t)))add('137 a child\'s hat does not carry their initial ('+h137+')',k)});   // a later child's line carries "too" ("On Flora's hat was the letter F too."), as the engine writes it - the guard admits both forms
const gm137=P.join(' ').match(/But on [^ ]+'s hat was an? (W|F)\./);if(!gm137)add('137 the grown-up\'s hat carries no letter',k);else if(gm137[1]!==HL137)add('137 the grown-up\'s hat letter disagrees with the frame ('+gm137[1]+' against '+HL137+')',k);if(HL137==='W'&&!P.some(t=>/W must stand for Wise/.test(t)))add('137 the Wizard cover (Wise) does not stand in the tunnel',k);if(HL137==='F'&&!P.some(t=>/paused and thought\. "I think it must stand for Funny/.test(t)))add('137 the Fairy cover (a pause to think, then Funny) does not stand in the tunnel',k);if(!P.some(t=>new RegExp(HL137+' can stand for many things').test(t)))add('137 Old Owl never answers that the letter can stand for many things',k)}else if(P.some(t=>/hat was the letter|can stand for many things/.test(t)))add('137 a hat beat stands in a den story with no grown-up along',k)}}
{ // 138: V4.92, reordered V4.95 - the glade collecting and the premise's payoff (the den in the forest): the tour is wonder only; at the glade the building things are collected with their uses explained - the rocks first (they will hold the bottom of the den to the forest floor), the long sticks for the walls, the big leafy branches for the roof - and the finished den stands on the rocks, as promised, its blanket the one brought from home. Where the grown-up came along, the rocks in the glade are his work (the premise's heavy lifting).
if(bk==='den'&&(s.plan||{}).place==='forest'){if(!P.some(t=>/started (his|her) tour of the forest/.test(t))||!/They will hold the bottom of the den to the forest floor/.test(P.join(' '))||!/Sticks for the walls/.test(P.join(' '))||!/Branches for the roof/.test(P.join(' ')))add('138 the glade collecting does not explain the building things\' uses',k);if(!P.some(t=>/The big rocks held the bottom of the den fast to the forest floor/.test(t)))add('138 the finished den does not stand on the rocks (the premise does not pay off)',k);if(!/Its floor was a blanket of flowers/.test(P.join(' ')))add('138 the blanket of flowers is never said',k);if((s.plan||{}).papa&&!P.some(t=>/gathered plenty of big rocks, armful after heavy armful/.test(t)))add('138 the rocks in the glade are not gathered in ring quantity by the grown-up, though he came along',k)}}
{ // 143: V4.95 - the collecting and building reordered and corrected (Laurence, 2026-12-10): the forest tour is wonder only (waterfall, tallest tree, signpost, sunny glade) with NOTHING collected on it and nobody carrying anything through it, or it gets confused and Papa is carrying heavy rocks for ages; at the glade Old Owl takes them around it, showing them everything they would need; the collecting happens in the glade, each use explained; the building follows with the song; the rocks are collected once and used once, in the ring; at other places the same order stands with that place's guide and site (site, survey, collecting at the site, building).
if(bk==='den'){const T143=P.join(' '),ix143=re=>T143.search(re),pl143=s.plan||{};
if(pl143.place==='forest'){const ord143=[/big waterfall/,/tallest tree in the forest/,/A signpost stood at the junction/,/beautiful sunny glade/,/What a lovely place for a den/,/took (them|him|her) around the glade, showing (them|him|her) everything (they|he|she) would need to build a den/,/Rocks first/,/Sticks for the walls/,/Branches for the roof/,/had a little song for making a den/,/Bit by bit, and side by side/,/den began to grow/,/den wobbled/,/Let\'s build a better one/,/den was finished/,/we built a den to snuggle inside/].map(ix143);
if(ord143.some(x=>x<0)||ord143.some((x,i)=>i&&x<ord143[i-1]))add('143 the den middle is not Laurence\'s order (wonder, glade, survey, collecting, song, building, fall, rallying, finished)',k);
const gl143=ix143(/beautiful sunny glade/);P.forEach((t,j)=>{if(T143.indexOf(t)<gl143&&/gathered (as many|those|the|long|big)|picked up the (biggest|big|long)|carried the (big|long)|Rocks first|Sticks for the walls|Branches for the roof/.test(t)&&!/crawled|tunnel|hat/.test(t))add('143 something is collected or carried on the tour, before the glade',at(j))});
if((T143.match(/gathered plenty of big rocks, armful after heavy armful/g)||[]).length!==1)add('143 the rocks are not collected exactly once, in ring quantity',k);
if((T143.match(/set the rocks [^.]* had collected in a ring/g)||[]).length!==1)add('143 the ring is not set exactly once, from the rocks already collected',k);
if(/carried the big rocks|put everything down in the sunny glade/.test(T143))add('143 a duplicated rocks beat stands (carrying, or putting everything down)',k)}
else{const ord143=[/What a place for a den|best den ever, right here/,/showed (them|him|her) everything (they|he|she) would need to build a den/,/For the walls/,/For the roof/,/had a little song for making a den/,/den began to grow/,/den wobbled/,/Let\'s build a better one/,/den was finished/].map(ix143);
if(ord143.some(x=>x<0)||ord143.some((x,i)=>i&&x<ord143[i-1]))add('143 the den away from the forest is not in order (site, survey, collecting, song, building, fall, rallying, finished)',k);
if(/gathered whatever they could find/.test(T143))add('143 the old gather-whatever collecting stands',k)}
if(!/leaned on a thin, (rotten|stale) (stick|piece of driftwood|breadstick)/.test(T143)||!/Snap! The (stick|driftwood|breadstick) broke/.test(T143))add('143 the fall is not one child leaning on a rotten stick that gives way',k);
if(!/I have been using (rotten sticks|rotten driftwood|stale breadsticks) for years/.test(T143)||!/Today I have learnt better/.test(T143))add('143 the guide does not own the rotten sticks and the lesson',k);
if(/leaned on the wrong stick|letting go of sticks|Sticks will not stand up for me/.test(T143))add('143 the old fall or demonstration stands',k)}}
{ // 144: V4.96 - Laurence's reader notes on the V4.95 den demonstration: the gatekeeper is met properly (a greeting and a brief chat before anyone goes through, never ignored); the rocks are gathered in ring quantity and the ring is set from those already collected (no second collecting, no "more rocks", no two biggest); the old blanket is killed everywhere in the telling and the children cover the floor with fresh grass and flowers gathered at the site (fitted at the beach), the finished floor "a blanket of flowers"; the deep-breaths sentence is deleted and the stillness stands (silent, gazing at the damage); the leaning-together section is deleted and the lead child's rallying line stands ("Come on, let's build a better one!"); snuggled inside, the den becomes a home; and the closing beat - they want to sleep the night in the den, they have to go home, another night is promised, everyone must be told, nobody must worry (the guide says it where no grown-up came along).
if(bk==='den'){const T144=P.join(' '),pl144=s.plan||{};
if(/old blanket|blanket from home|soft blanket floor|blanket to hang up|brought an old blanket/.test(T144))add('144 the old blanket stands in the den telling',k);
if(/lean (sound )?sticks together|leaned together|hold each other up|not meant to stand alone/.test(T144))add('144 the leaning-together section stands',k);
const fall144=P.find(t=>/fell down flat/.test(t))||'';if(!/gazed at the damage to the den, in silence/.test(fall144)||/deep breath/.test(fall144))add('144 the fall does not end in the silent gaze',k);
if(!/\"Come on,\" said [^.]*\. \"Let\'s build a better one!\"/.test(T144))add('144 the rallying line does not stand',k);
if(pl144.place==='beach'){if(!/Its floor was soft sand, dotted with pretty shells/.test(T144))add('144 the beach den floor is not sand and shells',k)}else if(pl144.place==='pudding'){if(!/Its floor was soft icing grass, dotted with sugar flowers/.test(T144))add('144 the pudding den floor is not icing grass and sugar flowers',k)}else if(!/Its floor was a blanket of flowers/.test(T144))add('144 the blanket of flowers does not stand',k);
if(!/They snuggled together\. And then it felt like home\./.test(T144))add('144 the den does not feel like home',k);
if(!/wanted to sleep the night in the den/.test(T144)||!/could stay another night/.test(T144)||!/had to be told first/.test(T144)||!/anyone to worry|left to worry/.test(T144))add('144 the sleep-the-night closing beat is incomplete',k);
if(pl144.papa&&!/said [^.]* had to (go home|go back indoors)/.test(T144))add('144 the grown-up does not say they have to go home',k);
if(pl144.place==='forest'&&(/collected more rocks|biggest rocks of all, one under each arm|picked up as many rocks/.test(T144)))add('144 a second collecting, or two-rocks framing, stands',k);
if(pl144.transport==='secret'&&pl144.keeper){const ch144=T144.indexOf('\"Hello, '+pl144.keeper+',\"'),go144=T144.search(/crawled inside|went through|hurried through|stepped through|ducked through/);if(ch144<0||!/(We are|I am) going to build a den/.test(T144)||(go144>=0&&ch144>go144))add('144 the gatekeeper is not greeted and chatted with before going through',k)}}}
{ // 145: V4.97 - the wanting is the children's (Laurence's reader note on the V4.96 den demonstration: "Old toad didn't want to sleep in the den, the children did"). The sleep-the-night beat's subject is the children in every sentence - never the gatekeeper, never the guide, never the grown-up or the friend - and the beat runs in his order: the children wanted to sleep the night in the den; the grown-up (or the guide, where none came along) said they had to go home; another night is promised; everyone has to be told first; they did not want anyone to worry.
if(bk==='den'){const T145=P.join(' '),pl145=s.plan||{},m145=T145.match(/(?:^|\.[\"”]? )([^.]*) wanted to sleep the night in the den\./),subj145=m145?m145[1].trim():'',kids145=(pl145.heroes||[]).join(' and ').replace(/, ([^,]*)$/,' and $1');
if(subj145!==kids145)add('145 the wanting to sleep in the den is not the children\'s: "'+subj145+'"',k);
[pl145.helper,pl145.keeper,pl145.papa,pl145.friend].filter(Boolean).forEach(w=>{if(subj145.includes(w))add('145 '+w+' is wanting to sleep in the den',k)});
const ord145=[/wanted to sleep the night in the den/,/said [^.]* had to (go home|go back indoors)/,/could stay another night/,/had to be told first/,/did not want anyone to worry/].map(re=>T145.search(re));
if(ord145.some(x=>x<0)||ord145.some((x,i)=>i&&x<ord145[i-1]))add('145 the sleep-the-night beat is not in Laurence\'s order',k)}}
{ // 146: V4.98 - Laurence's reader notes on the V4.97 den demonstration ("another lovely story"): the inside beat names the WHOLE PARTY crawling in, in his line fitted to the cast ("Frankie, Flora and Papa crawled inside." - the grown-up where one came along, the friend where one travelled, children alone where neither did; the helper and gatekeeper never in that subject, the helper's cosiest corner standing after it); the tour's great tree is NOT the entry oak - another tree, the tallest tree in the forest, "It was so tall its top almost tickled the clouds", and the oldest-oak material stands nowhere; and the beat completes in his line, "And then it felt like home."
if(bk==='den'){const T146=P.join(' '),pl146=s.plan||{};
if(/huge old oak|oldest tree in the forest|Everyone squeezed inside|becomes a home/.test(T146))add('146 the entry oak, the squeezed-inside or the becomes-a-home line stands',k);
if(pl146.place==='forest'){const ord146=[/big waterfall/,/tallest tree in the forest/,/It was so tall its top almost tickled the clouds\./,/A signpost stood at the junction/].map(re=>T146.search(re));if(ord146.some(x=>x<0)||ord146.some((x,i)=>i&&x<ord146[i-1]))add('146 the tour does not show the tallest tree, in Laurence\'s line and order',k)}
const m146=T146.match(/(?:^|\. )([^.]*) crawled inside\. [^.]*got the cosiest corner\. They snuggled together\. And then it felt like home\./),subj146=m146?m146[1].trim():'';
if(!m146)add('146 the inside beat does not stand in Laurence\'s shape',k);
else{(pl146.heroes||[]).forEach(h146=>{if(!subj146.includes(h146))add('146 '+h146+' is not named crawling inside: "'+subj146+'"',k)});
if(pl146.papa&&!subj146.includes(pl146.papa))add('146 the grown-up is not named crawling inside: "'+subj146+'"',k);
if(pl146.friend&&!subj146.includes(pl146.friend))add('146 the friend is not named crawling inside: "'+subj146+'"',k);
[pl146.helper,pl146.keeper].filter(Boolean).forEach(w146=>{if(subj146.includes(w146))add('146 '+w146+' is named crawling inside with the party',k)})}}}
{ // 147: V4.99 - Laurence's reader notes on the V4.98 den demonstration: at the hollow log Papa was missing, just the girls went in, so every Secret Way going-through in the den telling names the whole party by name (the grown-up where one came along, the friend where one travelled, the children alone where neither did); and the long "When it was time to go home..." sentence is cut into pieces, one idea to a sentence, wherever that gate-home form stands in the den telling.
if(bk==='den'&&(s.plan||{}).transport==='secret'){const T147=P.join(' '),pl147=s.plan||{},party147=(pl147.heroes||[]).concat(pl147.papa?[pl147.papa]:[],pl147.friend?[pl147.friend]:[]),subj147=party147.length<2?(party147[0]||''):party147.slice(0,-1).join(', ')+' and '+party147[party147.length-1],esc147=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
if(!new RegExp('(^|\\. )'+esc147(subj147)+' (crept through|squeezed through|crawled inside(?: the hollow log)?|climbed into the boat|tiptoed inside|set off along it|tiptoed through|slipped inside|set off up the path)\\.').test(T147))add('147 the whole party is not named going through: "'+subj147+'"',k);
const lead147=P.findIndex(x=>/^When it was time to set off for home,/.test(x)),gate147=P.findIndex((x,j)=>j>lead147&&(/the magic gently faded/.test(x)||/was waiting at the entrance/.test(x))),home147=lead147>=0&&gate147>=0?P[lead147]+' '+P[gate147]:'';
if(!home147||!/^When it was time to set off for home, .+ (led the way|set off together)\./.test(home147))add('147 the den set-off sentence is not cut into pieces (V4.101 lead-back)',k);
else{home147.split(/(?<=[.!?])\s+/).forEach(x147=>{if(x147.split(/\s+/).filter(Boolean).length>18)add('147 a den gate-home sentence runs over 18 words: "'+x147.slice(0,110)+'"',k)});
if(pl147.keeper&&pl147.keeper!==pl147.papa&&pl147.keeper!==pl147.helper){const w147=home147.indexOf(pl147.keeper+' was waiting at the entrance'),f147=home147.indexOf('the magic gently faded');if(w147<0||(f147>=0&&w147<f147)||!new RegExp('"Goodbye, '+esc147(pl147.keeper)+'," said ').test(home147))add('147 the keeper goodbye is not spoken in person after the return and the fading (V4.100)',k)}}}}
// 148: V4.100 - the keeper's goodbye comes after the return journey and the magic fading (Laurence, 2026-12-10, proceeding on the V4.99 den comparison's finding: the goodbye to Old Toad stood before the tunnel home, although he waits at the garden entrance - an order fault the old long go-home sentence had hidden and cutting it into pieces exposed). One shared gate-home form for every adventure (the den's setting off stands in its V4.101 lead-back paragraph, and its return follows): setting off, the return legs in short pieces (each gate's back, one idea to a sentence), the magic fading on the way, the party seen arriving on the home side (each gate's arrive), and only then the keeper waiting at the entrance and the goodbye said to him in person, fitted to him (Old Toad blinks his big round eyes and repeats "Mind the roots"; every other keeper nods and asks them back). The old mid-return wave ({keeperBye} inside every gate's back) is extinct everywhere. The goodbye stands down where the keeper travelled with the party (a hero or friend, the grown-up, or the helper whose beats he carries) - nobody waits at an entrance they never left; the arrival sentence stands either way.
{if((s.plan||{}).transport==='secret'){const pl148=s.plan||{},T148=P.join(' '),esc148=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),lead148=P.findIndex(x=>/^When it was time to set off for home,/.test(x)),gate148=P.findIndex((x,j)=>j>lead148&&(/the magic gently faded/.test(x)||/was waiting at the entrance/.test(x))),home148=(bk==='den'||bk==='duckling'||bk==='trick'||bk==='alien'||bk==='lullaby')&&lead148>=0&&gate148>=0?P[lead148]+' '+P[gate148]:P.find(t=>/^When it was time to go home,/.test(t));
if(pl148.keeper&&new RegExp('(waving|waved) goodbye to '+esc148(pl148.keeper)+'\\b').test(T148))add('148 the old mid-return keeper wave stands',k);
if(!home148||!((bk==='den'||bk==='duckling'||bk==='trick'||bk==='lullaby')?/^When it was time to set off for home, .+ (led the way|set off together)\./:/^When it was time to go home, (they|she|he) set off\./).test(home148))add('148 the gate-home paragraph does not open with setting off',k);
else{home148.split(/(?<=[.!?])\s+/).forEach(x148=>{if(x148.split(/\s+/).filter(Boolean).length>18)add('148 a gate-home sentence runs over 18 words: "'+x148.slice(0,110)+'"',k)});
const kp148=pl148.keeper||'',wait148=kp148?home148.indexOf(kp148+' was waiting at the entrance'):-1,fade148=home148.indexOf('the magic gently faded');
if(kp148&&kp148===pl148.papa){if(wait148>=0)add('148 the grown-up is shown waiting at an entrance he never left',k)}
else if(kp148&&kp148!==pl148.helper){if(wait148<0)add('148 the keeper is not waiting at the entrance for the goodbye',k);
else{if(fade148>=0&&wait148<fade148)add('148 the keeper goodbye stands before the magic fading',k);
const before148=home148.slice(0,wait148).split(/(?<=[.!?])\s+/).filter(Boolean);if(!/^Then /.test(before148[before148.length-1]||''))add('148 the party is not seen arriving just before the keeper goodbye',k+': '+(before148[before148.length-1]||'').slice(0,90));
const seq148=[wait148,home148.indexOf('"Goodbye, '+kp148+'," said '),home148.indexOf('"Thank you for looking after the Secret Way."')];if(seq148.some(x=>x<0)||seq148.some((x,i)=>i&&x<seq148[i-1]))add('148 the keeper goodbye is not waiting, spoken goodbye, thanks, in that order',k);
if((T148.match(new RegExp(esc148(kp148)+' was waiting at the entrance','g'))||[]).length!==1)add('148 the keeper waiting stands more or less than once',k);
if(pl148.place==='forest'&&kp148==='Old Toad'&&!/Old Toad blinked his big round eyes\. "Mind the roots," he said\./.test(home148))add('148 Old Toad does not blink and repeat his warning at the goodbye',k)}}
else if(wait148>=0&&fade148>=0&&wait148<fade148)add('148 a keeper goodbye stands before the magic fading',k)}}}
// 149: V4.101 - Laurence agreed all three Paper Laurence predictions (2026-12-10): the den set-off is cut into pieces, one idea to a sentence; Old Owl leads them back himself (no signs left behind), and at every den place the guide leads the party back along that place's route to its way out and is said goodbye to there, in person, before the journey home - by the Secret Way before the return through the gate and the keeper's goodbye after the arrival. Where the guide is also the gate's keeper he has travelled with the party, so his goodbye stands at the way out and nobody waits at the home-side entrance; where the guide travelled in another role (the grown-up or the friend) he leads them back and travels on, with no goodbye at the way out; where the guide is a hero the party sets off together. The generic Before-going-home farewell never stands in a den story. And the song verdict is closed: the guide teaches the building song, in every den story.
{if(bk==='den'){const T149=P.join(' '),pl149=s.plan||{},esc149=x=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),leadIdx149=P.map((x,j)=>/^When it was time to set off for home,/.test(x)?j:-1).filter(j=>j>=0),lead149=leadIdx149.length===1?P[leadIdx149[0]]:'',route149=(((kit.problems.den||{}).leadBack||{})[pl149.place]||{})[pl149.transport==='secret'||(pl149.transport&&!['carpet','broom'].includes(pl149.transport)&&['fairyland','witchland','pudding'].includes(pl149.place))?'secret':'other']||'',guide149=pl149.helper||'',travels149=guide149&&(guide149===pl149.papa||guide149===pl149.friend),hero149=guide149&&(pl149.heroes||[]).includes(guide149);
if(leadIdx149.length!==1)add('149 the den lead-back paragraph stands '+leadIdx149.length+' times, not once',k);
if(/Before going home,/.test(T149))add('149 the generic Before-going-home farewell stands in a den story',k);
if(/followed the signs|signs [^.]* had left/.test(T149))add('149 signs left behind stand in a den story',k);
if(!/had a little song for making a den, and (he|she) taught it to/.test(T149))add('149 the guide does not teach the building song',k);
if(lead149){if(!/^When it was time to set off for home,/.test(lead149))add('149 the lead-back does not open with setting off',k);
lead149.split(/(?<=[.!?])\s+/).forEach(x149=>{if(x149.split(/\s+/).filter(Boolean).length>18)add('149 a lead-back sentence runs over 18 words: "'+x149.slice(0,110)+'"',k)});
if(route149&&!lead149.includes(route149))add('149 the guide does not lead them by the place route to the way out',k+': '+lead149.slice(0,140));
if(hero149){if(!/set off together\./.test(lead149)||new RegExp('Goodbye, '+esc149(guide149)+'\\b').test(lead149))add('149 a hero-guide den does not simply set off together',k)}
else if(travels149){if(!new RegExp('^When it was time to set off for home, '+esc149(guide149)+' led the way\\.').test(lead149))add('149 the travelling guide does not lead the way back',k);if(new RegExp('Goodbye, '+esc149(guide149)+'\\b').test(lead149))add('149 the travelling guide is said goodbye to at the way out, though he travels on',k)}
else{if(!new RegExp('^When it was time to set off for home, '+esc149(guide149)+' led the way\\.').test(lead149))add('149 the guide does not lead the way back',k);
const bye149=[lead149.indexOf(route149),lead149.indexOf('"Goodbye, '+guide149+'," said '),Math.max(lead149.indexOf('"Thank you for helping us."'),lead149.indexOf('"Thank you for helping me."')),lead149.indexOf('"Goodnight,"')];if(bye149.some(x=>x<0)||bye149.some((x,i)=>i&&x<bye149[i-1]))add('149 the guide goodbye is not route, goodbye, thanks, goodnight, in that order',k)}
if(P.length-leadIdx149[0]<3)add('149 no journey home stands after the guide lead-back',k);
if(pl149.transport==='secret'&&pl149.keeper&&pl149.keeper!==guide149&&pl149.keeper!==pl149.papa){const wait149=T149.indexOf(pl149.keeper+' was waiting at the entrance');if(wait149>=0&&wait149<T149.indexOf(lead149))add('149 the keeper goodbye stands before the guide lead-back',k)}}}}
// 150: V4.102 - the Lost Duckling lessons-applied pass (Laurence, 2026-12-10: the lessons already learnt are applied before his first reading). Premise before the journey, helper promised and watching, grown-up's work stated and shown, guide leads back with goodbye at the way out, no generic farewell, no presence tag, refrain sung in its own paragraph, helper datum honest, child's idea tagged, goodbye the children's names once, found-words pocket named.
{if(bk==='duckling'){const T150=P.join(' '),pl150=s.plan||{};
if(!/had planned to spend the day/.test(T150))add('150 the duckling premise does not stand before the journey',k);
if(!/was watching for (them|him|her), just as (he|she) had said (he|she) would/.test(T150))add('150 the duckling helper is not watching as promised',k);
if(pl150.papa&&!/would look after .* by the water/.test(T150))add('150 the grown-up work is not stated in the premise',k);
if(pl150.papa&&!/kept .* safely back from the water's edge/.test(T150))add('150 the grown-up work is not shown on the path',k);
if(!/When it was time to set off for home, .* led the way\. .* led [^.]* back/.test(T150))add('150 the guide does not lead them back',k);
if(/Before going home,/.test(T150))add('150 the generic farewell stands in a duckling story',k);
if(/was still with them|kept close beside them/.test(T150))add('150 a presence tag stands in a duckling story',k);
if(/said it again: "Waddle/.test(T150))add('150 the refrain is said, not sung',k);
if(/sound I heard as I came to join you/.test(T150))add('150 the helper datum false timeline stands',k);
if(/felt a little bit braver/.test(T150))add('150 bravery is announced, not shown',k);
if(/slipped out of (his|her) (pocket|jacket pocket|bag)/.test(T150))add('150 the found-words pocket owner is a floating pronoun',k);
if(/they all sang them together/.test(T150))add('150 the singing is announced before the refrain',k);
const gb150=P.find(t=>/waved to the duckling/.test(t))||'';
if(/"Goodnight, little duckling," [A-Z][^"]*,/.test(gb150))add('150 the duckling goodbye is a roll-call',k+': '+gb150.slice(0,120))}}
// 151: V4.103 - Laurence's duckling reader pass, built as classes, plus the mill's clock and refrain fittings. Grown-up in front from the start; nothing smells a colour; click only beside magic; bare join extinct; keeper met in sequence and tours; peep before find in a hiding place; Spell Book dictionary; worry names mummy; signpost rule spoken and followed home; in flew; no helper exact-confirmation; method credited; goodbye after third refrain, clock-fitted.
{P.forEach((t,j)=>{if(/smelled (cool and )?(green|blue|red|purple|pink|yellow)\b/.test(t))add('151 something smells a colour',at(j));if(/came along with (them|him|her|the friends)\b/.test(t))add('151 the bare came-along join stands',at(j));if(/That's it exactly/.test(t))add('151 the helper exact-confirmation stands',at(j));if(/One arm said [A-Z]|The other arm said [A-Z]/.test(t))add('151 the signpost arm list stands',at(j));if(/clicked (his|her) fingers\.$/.test(t)&&/arrived|landed|got off/.test(t)&&!/book|paper|song|turned into|began to talk/.test(t))add('151 a finger-snap stands bare on an arrival',at(j))});
const pl151=s.plan||{};if(pl151.papa&&pl151.transport==='bike'&&!/rode in front/.test(P.join(' ')))add('151 the grown-up does not ride in front on the bikes',k);
if(bk==='duckling'){const T151=P.join(' '),peep151=T151.search(/Peep, peep/),seen151=T151.search(/fluffy yellow duckling|little lost duckling was hiding/);
if(!/showed (them|him|her) around the (river|garden|park|farm)/.test(T151))add('151 the keeper does not show them around',k);
if(peep151<0||seen151<0||peep151>seen151)add('151 the duckling is seen before the peep is heard',k);
if(!/rabbit hole|tall reeds at the edge of the duck pond|soft hay in a corner of the barn/.test(T151))add('151 the duckling has no hiding place',k);
if(pl151.papa&&!/used it as a dictionary/.test(T151))add('151 the Spell Book dictionary explanation is missing',k);
if(!/What if we can't find her mummy\?/.test(T151))add('151 the worry does not name her mummy',k);
if(!/Mummy Duck will be by the water/.test(T151)||!/We will search that way/.test(T151))add('151 the signpost search is not spoken',k);
if(!/In flew Mummy Duck/.test(T151)||/In came Mummy Duck/.test(T151))add('151 Mummy Duck does not fly in',k);
if(!/That's Mummy Duck!/.test(T151)||!/Standing still and listening worked/.test(T151))add('151 the solve is not credited to the children method',k);
const r3151=P.findIndex(t=>/You found your mummy/.test(t)),gb151=P.findIndex(t=>/waved to the duckling/.test(t));
if(r3151<0||gb151<r3151)add('151 the duckling goodbye stands before the third refrain',k);
if(/Goodnight, little duckling|home to bed/.test(T151))add('151 a day-trip goodnight stands in the duckling',k);
if(pl151.papa){const tour151=P.findIndex(t=>/showed (them|him|her) around/.test(t)),seed151=P.findIndex(t=>/Nearby lived/.test(t)&&/watching for/.test(t)),edge151=P.findIndex(t=>/safely back from the water's edge/.test(t));if(!(seed151>=0&&tour151>seed151&&edge151>tour151))add('151 the keeper, tour and water-edge beats are out of sequence',k)}}}   // V4.105: one paragraph carries the leading in and the meeting at its end (Laurence's second duckling read)
// 152: V4.104 - the deaf guide's name game (Laurence's design, from his granddaughters' toy). Where the duckling's guide is a deaf guide (Grandpa Vole at the river, Mr Parkin in the park), the meeting carries the name game exactly once, after the seed and before the tour, the deafness is stated kindly, and the helper datum spends it: he hears the big quack, cannot pick out the peep, and the listening is the children's. Where the guide keeps his hearing (Mr Robin, Farmer Meg), no deafness stands anywhere. A mishearing is never a real name in the cast.
if(bk==='duckling'){const T152=P.join(' '),deaf152=['Grandpa Vole','Mr Parkin'].includes((s.plan||{}).helper),beat152=P.filter(t=>/I am a bit deaf/.test(t));
if(deaf152){if(beat152.length!==1)add('152 a deaf-guide duckling carries '+beat152.length+' name games, not exactly one',k);
const seed152=P.findIndex(t=>/Nearby lived/.test(t)&&/watching for/.test(t)),game152=P.findIndex(t=>/I am a bit deaf/.test(t)),tour152=P.findIndex(t=>/showed (them|him|her) around/.test(t));
if(!(seed152>=0&&game152>seed152&&tour152>game152))add('152 the name game does not stand between the greeting and the tour',k);
if(!/cannot pick out a peep/.test(T152)||!/You will have to do the listening/.test(T152))add('152 the deafness does no story work in the datum',k);
if(/That calling!/.test(T152))add('152 the hearing datum stands for a deaf guide',k)}
else if((s.plan||{}).wax){if(!/had a build-up of wax in (his|her) ears/.test(T152))add('152 the wax is not stated plainly in the premise',k);if(/I am a bit deaf/.test(T152))add('152 both deaf at once - the guide is deaf beside the wax',k);if(P.filter(t=>/It is the wax/.test(t)).length<2)add('152 the wax game and datum do not both stand',k);if(!/cannot pick out a peep/.test(T152)||!/You will have to do the listening/.test(T152))add('152 the wax does no story work in the datum',k)}
else if(/a bit deaf|build-up of wax|cannot pick out a peep|please tell [A-Z][a-z]+ here to speak more clearly/.test(T152))add('152 deafness stands where the guide keeps his hearing and no wax was drawn',k)}   // V4.107: where the guide keeps his hearing the grown-up may carry the gag instead, with the wax - never both deaf at once
// 153: V4.105 - Laurence's second duckling read. Mounted first, then the grown-up's place (bikes and horse, out and home); the shout line carries the misheard names in play; the joke keeps running - the deaf guide addresses the children by their wrong names in the tour and the datum until his goodbye, and gets every tour place wrong, the children correcting him at each stop.
{const pl153=s.plan||{},T153=P.join(' ');
if(pl153.papa&&pl153.transport==='bike'){const so153=P.find(t=>/rode in front/.test(t))||'';if(!/hopped onto[^.]*\. [^.]*rode in front/.test(so153))add('153 the grown-up rides in front before the party is on their bikes',k+': '+so153.slice(0,120));
const hm153=P.filter(t=>/rode in front/.test(t))[1]||'';if(hm153&&hm153.indexOf('climbed back on')>hm153.indexOf('rode in front'))add('153 the grown-up rides in front home before the party is back on their bikes',k+': '+hm153.slice(0,120))}
if(pl153.papa&&pl153.transport==='horse'){const so153=P.find(t=>/led the way\./.test(t))||'';if(so153&&!/climbed up onto[^.]*\. [^.]*led the way\./.test(so153))add('153 the grown-up leads before the party is aboard the horse',k+': '+so153.slice(0,120));
if(/led the way home/.test(T153)&&T153.indexOf('climbed back onto Chestnut')>T153.indexOf('led the way home'))add('153 the grown-up leads home before the party is back aboard',k)}
if(bk==='duckling'&&['Grandpa Vole','Mr Parkin'].includes(pl153.helper)){
if(pl153.place==='river'&&!/wooden Betty/.test(T153)||pl153.place==='river'&&!/Humpbacked Fridge/.test(T153))add('153 the deaf guide does not get the river places wrong',k);
if(pl153.place==='park'&&!/the wings/.test(T153)||pl153.place==='park'&&!/the handstand/.test(T153))add('153 the deaf guide does not get the park places wrong',k);
if(!/shouted [A-Z]/.test(T153))add('153 the children do not correct the deaf guide on the tour',k);
if(!/Come along, [A-Z]/.test(T153))add('153 the deaf guide does not address the children on the tour',k);
if(!/, yours are just right|\"Yours are just right/.test(T153))add('153 the deaf datum does not address the children',k);
if(/\"You will have to shout\.\"/.test(T153)&&/please tell [A-Z][a-z]+ here to speak more clearly/.test(T153))add('153 the shout line carries no misheard names though names are in play',k);
if(!/here we are back at the beginning/.test(T153))add('153 the deaf guide does not summarise the tour wrong again',k);
if(pl153.transport==='bike'&&!/Where is your Mike\?/.test(T153))add('153 the Mike beat is missing where they came by bike',k);
if(pl153.transport!=='bike'&&/your Mike/.test(T153))add('153 the Mike beat stands where they did not come by bike',k)}}


// 154: V4.106 - the final gag (Laurence, 2026-12-10) and Mr Parkin settled deaf ("This is too good to lose"). Where the deaf guide's mishearings have run through the duckling (Grandpa Vole at the river, Mr Parkin in the park) and a grown-up came along, the frame's whispered answer bends with the joke: "Perhaps it came from a lizard" (the Wizard form) or "a dairy" (the Fairy form). Where no deaf joke ran - hearing guides, every other adventure - the whisper stands straight (wizard or fairy), and no lizard or dairy whisper stands anywhere else. The children do not hear the answer; the goodnight remains last (classes 129/130).
{const pl154=s.plan||{},T154=P.join(' '),deaf154=bk==='duckling'&&(['Grandpa Vole','Mr Parkin'].includes(pl154.helper)||!!pl154.wax);   // V4.107: the whisper bends where the gag ran, whoever carried it - the deaf guide, or the grown-up with the wax
if(pl154.papa&&deaf154){if(!/Perhaps it came from a (lizard|dairy)/.test(T154))add('154 the bent whisper does not stand where the deaf joke ran',k);if(/Perhaps it came from a (wizard|fairy)/.test(T154))add('154 the straight whisper stands beside the gag',k)}
else{if(/Perhaps it came from a (lizard|dairy)/.test(T154))add('154 the bent whisper stands where no deaf joke ran',k);if(pl154.papa&&!/Perhaps it came from a (wizard|fairy)/.test(T154))add('154 the straight whisper does not stand outside the gag',k)}}
// 155: V4.107 - the grown-up's wax (Laurence's variant, 2026-12-10: "From time to time, Papa gets a buildup of wax in his ears. (Which is true.) Same gag, different character."). In one grown-up duckling story in four where the guide keeps his hearing (the garden, the farm), the grown-up carries the mishearing gag: the wax stated plainly in the premise, the name game at the meeting, the tour places wrong with the children correcting him, the summary wrong again, the Mike where they came by bike, the wrong names in his speech until the end, and the bent whisper. Never both deaf at once; no wax anywhere else.
{const pl155=s.plan||{},T155=P.join(' ');
if(pl155.wax){if(bk!=='duckling'||!pl155.papa||['Grandpa Vole','Mr Parkin'].includes(pl155.helper))add('155 the wax stands outside its seat (duckling, grown-up along, hearing guide)',k);
if(!/That day, [A-Z][^ ]* had a build-up of wax in (his|her) ears\. From time to time it happened\./.test(T155))add('155 the wax is not stated plainly when it starts',k);
const seed155=P.findIndex(t=>/Nearby lived/.test(t)&&/watching for/.test(t)),game155=P.findIndex(t=>/speak more clearly|COME ALONG!/.test(t)),tour155=P.findIndex(t=>/showed (them|him|her) around/.test(t));
if(!(seed155>=0&&game155>seed155&&tour155>game155))add('155 the wax game does not stand between the greeting and the tour',k);
if(pl155.place==='garden'&&!/snapple tree/.test(T155))add('155 Papa does not get the garden places wrong',k);
if(pl155.place==='farm'&&!/big red yarn/.test(T155))add('155 Papa does not get the farm places wrong',k);
if(!/shouted [A-Z]/.test(T155))add('155 the children do not correct Papa on the tour',k);
if(!/here we are back at the beginning/.test(T155))add('155 Papa does not summarise the tour wrong again',k);
if(pl155.transport==='bike'&&!/Where is your Mike\?/.test(T155))add('155 the Mike beat is missing where they came by bike',k);
if(pl155.transport!=='bike'&&/your Mike/.test(T155))add('155 the Mike beat stands where they did not come by bike',k);
if(!/by the water, [A-Z]/.test(T155))add('155 the signpost search is not spoken to the wrong names',k);
if(!/, yours are just right/.test(T155))add('155 the wax datum does not address the children by their wrong names',k);
if(/I am a bit deaf/.test(T155))add('155 both deaf at once',k)}
else if(/build-up of wax|It is the wax/.test(T155))add('155 the wax stands where it was not drawn',k)}

{ // 139: V4.93 - the magic's start is never announced, and a grown-up's gesture marks it (Laurence's ruling, 2026-12-10, revised the same day: "something magical began to happen" is a weak announcement that could stand anywhere; the grown-up does something small - he clicks his fingers, she clicks hers, the click for EVERY magic starting and both genders; the nose touch was not taken up, Laurence keeping the nose rub and the blink free for other uses - at the exact moment the magic starts, and the story never says the gesture caused it). No announcement form may stand in any story; the rejected nose touch may not stand either; and the gesture stands EXACTLY ONCE in every story with a grown-up along (at the transformation by the Secret Way, on a magical ride, at a friend's first talking, or on the arrival where the story's magic has no earlier start), and never in a story with no grown-up along.
P.forEach((t,j)=>{if(/something magical (began to happen|started to happen|was happening|happened)\b/.test(t))add('139 a magic-start announcement stands',at(j));if(/touched her nose/.test(t))add('139 the rejected nose touch stands',at(j))});
const pl139=s.plan||{};if(pl139.papa){const nm139=String(pl139.papa).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),hits139=(P.join(' ').match(new RegExp(nm139+' (often )?clicked (his|her) fingers','g'))||[]).length;if(hits139>1)add('139 a grown-up story carries the gesture '+hits139+' times, not exactly once',k);if((s.plan||{}).problem==='den'&&(s.plan||{}).place==='forest'&&(s.plan||{}).transport==='secret'&&!/heard a click/.test(P.join(' ')))add('139 the den tunnel story does not carry the heard click',k);if(pl139.transport==='train'&&!/clicked (his|her) fingers to the rhythm of the wheels/.test(P.join(' ')))add('139 a train story does not carry the click in time with the wheels',k);if(pl139.transport==='horse'&&!/clicked (his|her) fingers to the rhythm of the hooves/.test(P.join(' ')))add('139 a horse story does not carry the click in time with the hooves',k)}else if(/clicked (his|her) fingers|often clicked/.test(P.join(' ')))add('139 a gesture stands in a story with no grown-up along',k)}
{ // 140: V4.93 - the magic always wears off naturally (Laurence's standing rule, 2026-12-10): at the end of every story the magic fades of itself (the gate's change-back: "On the way, the magic gently faded, and ... turned back into ... again"); it is never ended by a counter-gesture, a counter-spell or an un-clicking, and the grown-up's click is never repeated or reversed.
P.forEach((t,j)=>{if(/clicked (his|her) fingers again|un-?clicked|counter-?spell|spell to end the magic|magic (stopped|ended) when/.test(t))add('140 the magic is ended by a counter-gesture, a counter-spell or an un-clicking',at(j))})}
{ // 141: V4.94 - the signpost in every adventure (Laurence's ruling, 2026-12-10): exactly one signpost moment in every drawn story, light-touch and never explained; where someone is lost (the teddy, the duckling, the lullaby notes) the Home arm stands, with the grown-up's name beside it as a second safe arm where a grown-up came along; the alien's signpost turns homeward late and the Home way is taken; the route adventures (treasure, trick, den) leave the promise arm standing. The den's forest signpost is Laurence's own text inside his tour.
const pl141=s.plan||{},sg141=P.filter(t=>/A signpost stood (there|at the junction)\./.test(t));
if(sg141.length!==1)add('141 a story carries '+sg141.length+' signpost moments, not exactly one',k);
else{const sp141=sg141[0];if(/\b(because|magic|knew|always points|never points|so that)\b/i.test(sp141))add('141 the signpost is explained',k+': '+sp141.slice(0,120));
if(['teddy','duckling','alien'].includes(bk)&&/One sign said Home\./.test(sp141)&&!/took the Home way/.test(sp141))add('141 safe arms stand while nobody is lost or late (V4.131)',k+': '+sp141.slice(0,120))
if(bk==='alien'&&/took the Home way/.test(sp141))add('141 the alien signpost turns homeward instead of taking tonight\'s way mid-search (V4.113)',k+': '+sp141.slice(0,120));
if(['treasure','trick','den'].includes(bk)){const pr141=bk==='den'&&pl141.place==='forest'?'Fairy Land':((kit.signposts||{})[pl141.place]||{}).promise;if(pr141&&!sp141.includes(pr141))add('141 a route story leaves no promise arm standing',k+': '+sp141.slice(0,120))}if(bk==='lullaby'){const tn141=((kit.signposts||{})[pl141.place]||{}).tonight;if(!/One sign said Lost Note\. The other sign said /.test(sp141)||(tn141&&!sp141.includes(tn141)))add('141 the lullaby arms do not name Lost Note and the promise place',k+': '+sp141.slice(0,120))}}}
{ // 142: V4.94 - the den reader notes since V4.93 (Laurence, 2026-12-10): the click heard in the hollow LOG, not the tunnel, the dismissal naming the log; the transformation in his sequence (log magically a tunnel, elves, the magic everywhere and the grown-up an elf, Elves are small, stand and walk); the grown-up's faintly glowing eyes and the roots, the squirrel line dead everywhere; the tour's purpose in place of the bare came-along join, and the tour itself in his order (ancient paths, waterfall, tallest tree (V4.98: not the entry oak), signpost, sunny glade, Frankie's line fitted to the lead child).
P.forEach((t,j)=>{if(/climb trees like a squirrel/.test(t))add('142 the dropped squirrel line stands',at(j))});
const pl142=s.plan||{};if(bk==='den'&&pl142.place==='forest'){const T142=P.join(' '),ix142=re=>T142.search(re);
const seed142=P.find(t=>/^Nearby lived/.test(t)&&/watching for/.test(t));if(!seed142||/came along with/.test(seed142))add('142 the forest den seed still carries the bare came-along join',k);
const tour142=[/started (his|her) tour of the forest/,/wonderful things that nature had created/,/ancient paths/,/little feet had made those paths/i,/big waterfall/,/tallest tree in the forest/,/its top almost tickled the clouds/,/Fairy Land — this way/,/Ancient Forest/,/made a note to come back this way another day/,/beautiful sunny glade/,/What a lovely place for a den/].map(ix142);
if(tour142.some(x=>x<0)||tour142.some((x,i)=>i&&x<tour142[i-1]))add('142 Old Owl\'s tour is not Laurence\'s, in his order',k);
if(pl142.transport==='secret'){const seq142=[/magically turned into a long, winding tunnel/,/turned into (a )?woodland el(?:f|ves), with pointy ears and (a )?pointy hat(s)?/,/The magic was everywhere\./,/Elves are small\./,/able to stand up and walk through the tunnel/,/No need to crawl any more\./,/faint glow|glow-worms shone/,/just enough (light )?to see by/,/walked carefully through the tunnel/,/ducked under the roots growing down from the tunnel roof/].map(ix142);
if(seq142.some(x=>x<0)||seq142.some((x,i)=>i&&x<seq142[i-1]))add('142 the transformation is not Laurence\'s sequence',k);
if(pl142.papa){if(!/crawled through the hollow log, [^ ]+ heard a click/.test(T142)||!/getting through the log instead/.test(T142))add('142 the click is not heard in the hollow log, with the dismissal naming the log',k);if(/crawled through the tunnel, [^ ]+ heard a click|getting through the tunnel instead/.test(T142))add('142 the click still stands in the tunnel, before the log has turned',k);if(!new RegExp(String(pl142.papa).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' turned into an elf, with a pointy hat').test(T142))add('142 the grown-up does not turn into an elf in the magic-everywhere beat',k);if(!/eyes had a faint glow/.test(T142))add('142 the grown-up\'s eyes do not glow faintly in the darkness',k)}
else if(!/tiny glow-worms shone along the tunnel roof/.test(T142))add('142 the no-grown-up tunnel walk has no light to see by',k)}}}
{ // 159: V4.111 - the Clever Trick finished telling: premise before the journey with the guide promised and watching and a destination beyond the bridge; the guide's tour; the signpost's tonight arm is that destination and the promise arm stands; observation, then the guide's datum, then the child's idea; the destination reached; the guide leads back over the bridge past the blocker waving them through, goodbye at the way out; no presence tag, no generic farewell, no feelings beat at the puzzle; a chosen baddy is the blocker in his own name and shape, never Bertram the toad.
if(bk==='trick'){const pl159=s.plan||{},T159=P.join(' '),dest159=((kit.signposts||{})[pl159.place]||{}).tonight;
if(!sg.some(x=>x.startsWith('premise.')))add('159 a trick story has no premise',k);
if(!/watching for (them|him|her)/.test(T159))add('159 the trick guide is not watching as promised',k);
if(!sg.some(x=>x.startsWith('tour.')))add('159 the trick guide gives no tour',k);
if(dest159&&!T159.includes('take them to the '+dest159)&&!T159.includes('take her to the '+dest159)&&!T159.includes('take him to the '+dest159))add('159 the trick destination is not promised in the premise',k);
if(dest159&&!T159.includes('reached the '+dest159)&&!T159.includes('stood on the '+dest159))add('159 the trick destination is never reached',k);
const obs159=P.findIndex(t=>/looked round for an audience|counted the stones on the bridge/.test(t)),dat159=P.findIndex(t=>/at teatime|counted every step home/.test(t)),sol159=sg.findIndex(x=>x.startsWith('solve.'));
if(!(obs159>=0&&dat159>obs159&&sol159>dat159))add('159 observation, datum and solve are out of order',k);
if(!sg.some(x=>x.startsWith('denlead.')))add('159 the trick guide does not lead the party back',k);
if(!/waved (them|her|him) through/.test(T159))add('159 the blocker does not wave the party through on the lead-back',k);
P.forEach((t,j)=>{if(/was still with (them|him|her)|kept close beside (them|him|her)/.test(t))add('159 a presence tag stands in the trick telling',at(j));if(/^Before going home,/.test(t))add('159 the generic farewell stands in the trick telling',at(j));if(/I feel (disappointed|frustrated|a bit worried)/.test(t))add('159 a feelings beat fires at the trick puzzle',at(j))});
if(pl159.naughty&&/\bBertram\b|enormous toad/.test(T159))add('159 Bertram the toad survives a chosen baddy rename',k);
if(pl159.papa&&!/look after [^.]* on the path/.test(T159))add('159 the grown-up\'s work is not stated in the trick premise',k)}}
{ // 160: V4.112 - Bertram stays where it is wet (Laurence's ruling, 2026-12-11: streams, rivers and lakes, anywhere wet). A trick story with no chosen baddy stands only at a wet place (kit.bertramPlaces) with Bertram in it; a trick story at a dry place stands only with a chosen baddy as blocker, in their own name, with no Bertram and no toad anywhere. The kit side: the wet list is a subset of the trick places, holds the river and the custard river, and keeps the forest, the desert, the North Pole and the USA dry.
const wet160=kit.bertramPlaces||[],trick160=(kit.adventurePlaces||{}).trick||[];
if(!wet160.length||wet160.some(x=>!trick160.includes(x)))add('160 the wet list is empty or strays outside the trick places','kit');
['river','pudding','garden','park','beach','japan'].forEach(x=>{if(!wet160.includes(x))add('160 a wet place is missing from Bertram\'s list',x)});
['forest','desert','northpole','usa'].forEach(x=>{if(wet160.includes(x))add('160 a dry place stands in Bertram\'s wet list',x)});
if(bk==='trick'){const pl160=s.plan||{},T160=P.join(' ');
if(!pl160.naughty&&!wet160.includes(pl160.place))add('160 Bertram stands at a dry place',k+': '+pl160.place);
if(!pl160.naughty&&!/\bBertram\b/.test(T160))add('160 a wet trick story has lost Bertram',k+': '+pl160.place);
if(pl160.naughty&&/\bBertram\b|enormous toad|boastful toad/i.test(T160))add('160 Bertram the toad survives a chosen baddy (wet rule separation)',k+': '+pl160.place)}}
{ // 167: Cluster D - the trick and den corners. One bridge, definite and the only way across (the garden's stepping stones never become a bridge; a dry riverbed is deep and steep); the counting rule is true, the count heard finishing at a hundred while the party crosses; the boast takes {inPlace} (on the beach, never in it); premise and seed say it once; the friend and the grown-up cross, look at the destination and are led back by name. The den site is the signpost's tonight arm, reached with its picture; materials are seen lying there before gathering and are the place's own (driftwood, breadsticks, sugar flowers); walls are held before the roof; no presence tag; the click never stands beside the song-teaching.
if(bk==='trick'){const pl165=s.plan||{},T165=P.join(' ');
if(!/only way across/.test(T165))add('167 the trick bridge is not established as the only way across',k+': '+pl165.place);
if(pl165.place==='garden'&&/stepping stones/.test(T165))add('167 the garden stepping stones become a bridge',k);
if(pl165.naughty&&(!/counted on/.test(T165)||!/one hundred/.test(T165)))add('167 the counting rule is broken - the count is not heard finishing',k+': '+pl165.place);
if(pl165.naughty&&/cleverest toad/.test(T165))add('167 a chosen baddy boasts as a toad',k+': '+pl165.place);
if(/in the beach|come to show (them|him|her) around/.test(T165))add('167 the boast place or the seed repeats the premise',k+': '+pl165.place);
if(pl165.friend&&(!/came across too/.test(T165)||!T165.includes(pl165.friend+' looked too')))add('167 the friend vanishes at the bridge or the destination',k+': '+pl165.place);
if(pl165.papa&&!T165.includes(pl165.papa+' looked too'))add('167 the grown-up does not look at the destination',k+': '+pl165.place);
const lb165=P.find(t=>/led the way\. (He|She) led/.test(t));if(pl165.papa&&(!lb165||!lb165.includes(pl165.papa)))add('167 the grown-up drops out of the lead-back',k+': '+pl165.place)}
if(bk==='den'){const pl165=s.plan||{},T165=P.join(' '),dest165=((kit.signposts||{})[pl165.place]||{}).tonight;
if(pl165.place!=='forest'&&dest165&&!P.some(t=>/led/.test(t)&&t.includes(dest165)))add('167 the den signpost destination is never reached as the site',k+': '+pl165.place);
if(pl165.place!=='forest'&&!/lay (drying|stacked|ready)|grew (beside|all round)|had (brought|gathered)/.test(T165))add('167 den materials come from nowhere',k+': '+pl165.place);
if(/was still with (them|him|her)|kept close beside (them|him|her)/.test(T165))add('167 a presence tag stands in the den telling',k+': '+pl165.place);
if(['beach','pudding'].includes(pl165.place)&&/wooden den|rotten stick|sound sticks|broken stick/.test(T165))add('167 stick material copy-over at a driftwood/breadstick den',k+': '+pl165.place);
if(pl165.place==='pudding'&&/blanket of flowers/.test(T165))add('167 the pudding floor is real flowers, not sugar',k);
const roof165=T165.search(/over the top, for the roof/),hold165=T165.search(/held the walls steady/);if(roof165>=0&&(hold165<0||hold165>roof165))add('167 the roof goes on before the walls are held',k+': '+pl165.place);
if(/clicked (his|her) fingers\. [^.]*had a little song/.test(T165))add('167 the click stands beside the song-teaching, with no magic',k+': '+pl165.place);
if(pl165.place==='zoo'&&!/elephant/i.test(T165))add('167 the zoo den never uses the zoo',k)}}
{ // 161: V4.113 - the Little Lost Alien finished telling: premise before the journey (planned evening, guide promised and watching, tour promised, first star to watch for); the guide's tour with the wish jar introduced; one landing start; the signpost mid-search with the safe arms standing (Home, and the grown-up beside it); observation, then the guide's datum, then the child's idea; the antennae dance and bow; the guide leads back, goodbye at the way out; no presence tag, no generic farewell, no feelings beat at the puzzle.
if(bk==='alien'){const pl161=s.plan||{},T161=P.join(' ');
if(!sg.some(x=>x.startsWith('premise.')))add('161 an alien story has no premise',k);
if(!/watching for (them|him|her)/.test(T161))add('161 the alien guide is not watching as promised',k);
if(!sg.some(x=>x.startsWith('tour.')))add('161 the alien guide gives no tour',k);
if(!/little glass jar/.test(T161))add('161 the wish jar is not introduced on the tour',k);
const sign161=P.find(t=>/A signpost stood there/.test(t))||'';
if(!/sign said Home/.test(sign161))add('161 the alien signpost has no safe Home arm',k);
if(false&&pl161.papa&&!/sign said (Papa|Mama)/.test(sign161))add('161 the alien signpost has no grown-up safe arm',k);
const obs161=P.findIndex(t=>/antennae turned to the sky/.test(t)),dat161=P.findIndex(t=>/trying to answer/.test(t)),sol161=P.findIndex(t=>/asking the star for light/.test(t));
if(!(obs161>=0&&dat161>obs161&&sol161>dat161))add('161 observation, datum and idea are out of order',k);
if(!/antennae wiggled to the song/.test(T161)||!/tied in a bow/.test(T161))add('161 the antennae dance or bow is missing',k);
if(!sg.some(x=>x.startsWith('denlead.')))add('161 the alien guide does not lead the party back',k);
P.forEach((t,j)=>{if(/was still with (them|him|her)|kept close beside (them|him|her)/.test(t))add('161 a presence tag stands in the alien telling',at(j));if(/^Before going home,/.test(t))add('161 the generic farewell stands in the alien telling',at(j));if(/I feel (disappointed|frustrated|a bit worried)/.test(t))add('161 a feelings beat fires at the alien puzzle',at(j))});
if(pl161.papa&&!/look after [^.]* as it grew dark/.test(T161))add('161 the grown-up\'s work is not stated in the alien premise',k)}}
{ // 162: V4.114 - Laurence's alien reader notes, as classes: the setting-off bridge stands before the signpost (no stationary inspection handing straight to a junction); a songs page, never the song's page, in any story; the worry reassurance stays with her (no keep mending); the second refrain is introduced; the button search opens with its reminder (the button is lost too); the datum names who answers and the question (the star keeps blinking, the ship blinks back, trying to answer the star); the third refrain rhymes (blink/wink); the homecoming close runs finally home, tired, teeth brushed, jumped into bed, cuddle in bed; the evening clock holds on a vehicle journey.
P.forEach((t,j)=>{if(/song's page/.test(t))add('162 the song\'s page stands (a songs page)',at(j))});
if(bk==='alien'){const T162=P.join(' ');
const br162=P.findIndex(t=>/So off they went to look for the button/.test(t)),sg162=P.findIndex(t=>/A signpost stood there/.test(t));
if(!(br162>=0&&sg162>br162))add('162 the alien signpost has no setting-off bridge before it',k);
if(!/picked the little spaceship up very carefully/.test(T162))add('162 nobody carries the spaceship on the button search',k);
if(!/Pling trotted along beside/.test(T162))add('162 Pling is not seen setting off with the party',k);
if(/keep mending together/.test(T162))add('162 the keep-mending reassurance stands',k);
if(!/Then we shall stay with her/.test(T162))add('162 the worry reassurance does not stay with her',k);
const ri162=P.findIndex(t=>/sang the little song to cheer Pling up/.test(t)),r162=P.map((t,j)=>/Beep, boop, (zoom|blink)/.test(t)?j:-1).filter(x=>x>=0);
if(!(ri162>=0&&r162.length===3&&ri162<r162[1]&&r162[0]<ri162))add('162 the second alien refrain has no introduction',k);
if(!/All the while, they had been looking for the big red button\. They looked high and low for it\./.test(T162))add('162 the button search opens without its one honest reminder',k);
if(!/The star keeps blinking\. And Pling's ship blinks back at it\. Faint as you like, the ship is trying to answer the star\./.test(T162))add('162 the datum does not name who answers the star',k);
if(!/Home safe, home safe, quick as a wink!/.test(T162)||/beneath the moon/.test(T162))add('162 the third alien refrain does not rhyme',k);
const last162=P[P.length-1]||'';
if(((s.plan||{}).place!=='garden'&&!/Finally, (they|he|she) got home\./.test(last162))||!/brushed (their|his|her) teeth and jumped into [^.]*\./.test(last162))add('162 the alien homecoming close is missing Laurence\'s shaping',k);   // alien corners: in the garden they are already home, so the finally-home arrival stands down there and the teeth-and-bed shaping stands alone
if(/goodnight cuddle/.test(last162)&&last162.indexOf('goodnight cuddle')<last162.search(/jumped into /))add('162 the cuddle stands before the bedtime routine',k);
if(/And today,|Today, magic would happen/.test(T162))add('162 a today opening stands against the planned evening trip',k)}}
{ // 168: alien corners - one honest button reminder (never lost too); Pling introduced as she and said goodbye to; tonight's signpost arm names the middle tour stop where the button is found, safe arms standing; no song paper among rubbish; the guide leads back to the vehicle they came by (never jetty before train, never silver rocket before carpet) and the garden close has no second arrival; the friend's ride carries Pling, ship and guide; no first star out among the stars; the snack planted before the hunger; hands jobs go to hands; no unprompted Already with no journey; the chosen ending stands in the song, stars and wish jar, never brought-in furniture.
if(bk==='alien'){const pl165=s.plan||{},T165=P.join(' ');
if((T165.match(/had been looking for the big red button/g)||[]).length!==1||/button was lost too/.test(T165))add('168 the button reminder is duplicated or dishonest',k);
if(!/My name is Pling\." She had three eyes/.test(T165))add('168 Pling is her before she is introduced as she',k);
if(!/"Goodbye, Pling,"/.test(T165))add('168 nobody says goodbye to Pling',k);
const sign165=P.find(t=>/A signpost stood there/.test(t))||'',arm165=(kit.problems.alien.signTonightByPlace||{})[pl165.place];
if(arm165&&!sign165.includes(arm165))add('168 tonight\'s signpost arm does not name the middle tour stop',k+': '+sign165.slice(0,120));
if(/crumpled piece of paper among the rubbish/.test(T165))add('168 the song paper stands among rubbish',k);
const lead165=P.find(t=>/led (them|her|him) back/.test(t)&&/Goodbye/.test(t))||'';
if(pl165.transport==='train'&&/jetty/.test(lead165))add('168 the lead-back goes to a jetty before a train',k);
if(pl165.transport&&pl165.transport!=='secret'&&pl165.transport!=='rocket'&&/silver rocket/.test(lead165))add('168 the lead-back goes to a silver rocket they never came by',k);
if(pl165.place==='garden'&&/Finally, (they|he|she) got home/.test(T165))add('168 the garden close arrives home twice',k);
P.forEach((t,j)=>{if(/Climb on my back/.test(t)&&!(/Pling climbed on/.test(t)&&/spaceship/.test(t)&&t.includes(pl165.helper)))add('168 the friend\'s ride vanishes Pling, ship or guide',at(j))});
if(['moon','space','planet'].includes(pl165.place)&&/first star|first bright star|first stars/.test(P.slice(0,-1).join(' ')))add('168 a first star stands out among the stars',k);
const sp165=P.findIndex(t=>/little snack/.test(t)&&/saved just in case/.test(t)),hun165=P.findIndex(t=>/tummy rumbled/.test(t));
if(!(sp165>=0&&hun165>sp165))add('168 the snack is not planted before the hunger',k);
if(s.heroKind==='animal'&&(pl165.heroes||[]).some(h=>new RegExp(h+' (picked it up|pressed the red button|untied the bow|bent the wing|read them out)').test(T165)))add('168 an animal hero does a hands job with paws',k);
if(pl165.place==='garden'&&/Already\?/.test(T165))add('168 an unprompted Already stands with no journey',k);
if(/music began|jam sandwiches|paper lanterns|cake with pink icing|warm drinks and sweet strawberries/.test(T165))add('168 the ending brings in furniture from nowhere',k)}}
{ // 163: V4.115/V4.116 - Laurence's pantomime shaping and encore in the Clever Trick. Bertram's loud NOs throw his arms wider and his grin bigger; the pantomime is named and a child heckles for a twirl; he lifts one foot and puts it down because nobody is clapping; the guide's datum and the child's clapping idea earn the twirl - arms widest, grin biggest, eyes shut, still grinning, splash into the place's own water, covered in weed, carrying on with the show while the party crosses and a child calls the water behind him; the teatime bow is paid off in the water, "You looked. You all looked! And you clapped!!" stands, the encore bow dips his whole face in and he comes up smiling with weed (custard in Pudding Land) hanging out of his mouth, the heckler shouts "Encore!" as they walk away and Bertram answers with a distant bow in the water, and he climbs back onto his bridge before the destination and the lead-back wave. A chosen baddy keeps the counting trait and none of the pantomime.
if(bk==='trick'){const pl163=s.plan||{},T163=P.join(' ');
if(!pl163.naughty){const seq163=[/held both arms wide/,/grinned a great big grin/,/held both arms wider/,/grin grew bigger/,/threw both arms wider still/,/grin grew bigger still/,/lifted one foot/,/Nobody was clapping/,/put it down/,/at teatime/,/He wants (us|me) to clap/,/let's clap him on/,/(clapped|stomped) and (clapped|stomped)/,/threw both arms widest of all/,/grin was biggest of all/,/shut his eyes\. He was still grinning/,/Then he twirled/,/Splash! He fell off the bridge into the/,/came up covered in (weed|custard)/,/carried on with the show/,/led the way across/,/bowed in the/,/nose touched the (water|custard)/,/(Weed|Custard) dripped from his chin/,/You looked," he said\. "(You all looked|You looked)! And you clapped!!"/,/Bertram bowed again\. His nose dipped down\. His whole face went into the (water|custard)\. Up he came, smiling\. A bit of (weed|custard) hung out of his mouth\./,/You can come past any time/,/Thank you, Bertram/,/As they walked away, [A-Z][a-z]+ turned\. (He|She) smiled\. "Encore!" (he|she) shouted\. Bertram bowed in the [a-z ]+ again\./,/climbed back onto the bridge/,/waved (them|her|him) through/].map(re=>T163.search(re));
if(seq163.some(x=>x<0)||seq163.some((x,i)=>i&&x<seq163[i-1]))add('163 Bertram\'s pantomime shaping is missing or out of order',k+': '+seq163.join('/'));
{const p163=T163.search(/I think he thinks he is pantomime/),h163=T163.search(/give us a twirl/),b163=T163.search(/it's behind you!/),f163=T163.search(/lifted one foot/),c163=T163.search(/led the way across/);if((p163>=0&&p163>f163)||(h163>=0&&(p163<0||h163<p163||h163>f163))||(b163>=0&&b163<c163))add('163 the pantomime lines stand out of order',k)}
if(/puff as big as a balloon|round as a balloon|bobbed over their heads|drifted down beside the bridge/.test(T163))add('163 the killed balloon solve stands',k)}
else if(/pantomime|give us a twirl|Encore!|covered in (weed|custard)|it's behind you|carried on with the show|And you clapped|hung out of his mouth/.test(T163))add('163 Bertram\'s pantomime stands over a chosen baddy',k)}}
if((s.plan||{}).conflict)add('120 a free conflict stands in a story plan',k);if(sg.some(x=>/^(cstart|cmend)\./.test(x)))add('120 a free-floating conflict beat stands in a story',k)}
if((s.plan||{}).powers&&(s.plan||{}).powers.length)add('119 a chosen power stands in the story plan',k);if(sg.some(x=>/^(phave|puse)\./.test(x)))add('119 a chosen-power beat stands in a story',k)}
const po118=(s.plan||{}).object;if(po118){if(bk!=='treasure')add('118 a magic object is drawn outside the Treasure Hunt',k);if(!sg.some(x=>/^ofind\./.test(x)))add('118 the object is not found in the treasure story',k);if(sg.some(x=>/^ouse\./.test(x)))add('118 the object leads to the find in a treasure story',k);if(sg.some(x=>/^ohave\./.test(x)))add('118 the object is brought along, not found',k)}}
const BF117=(k117,p117)=>{const n117=(kit.naughty||{})[k117];return !!(n117&&n117.onlyIn&&n117.onlyIn.includes(p117))};if(!BF117('troll','river')||BF117('troll','beach'))add('117 Grizzle is not native to the river only (of the wet places)','kit');if(!BF117('goblin','museum')||BF117('goblin','beach'))add('117 Gobbo is not native to the museum','kit');if(!BF117('witch','fairyland')||!BF117('witch','witchland'))add('117 the witch is not native to Fairy Land and Witch Land','kit');if(BF117('magpie','sea')||!BF117('magpie','beach'))add('117 the magpie\'s native list is wrong (she cannot fly over the sea, and the beach is hers)','kit');if(!BF117('fox','forest')||!BF117('giant','giantland'))add('117 the fox or the ogre lost a native place','kit');Object.keys(kit.naughty||{}).forEach(k117=>{if(!Array.isArray((kit.naughty[k117]||{}).onlyIn))add('117 a baddy carries no native list',k117)})}
{ // 100: V4.83 - the found-words pattern (Laurence's general design): the refrain's words are a physical thing discovered in the story, and the introduction names the undertaking, never the blanket "journey". In the five adventures that take the generic introduction, the introduction paragraph (seg rintro) is a discovery - the pocket route's fall, the book fallen open, or the rubbish route's crumpled paper - naming the song for its undertaking; where the pocket route ran, the reading beat (seg fwread) stands earlier in the story, smiling, surprised and careless. The Treasure Hunt is route (a): its map carries the words, no discovery paragraph stands, and its first appearance reads them out. Adventures with an introduction of their own (the museum and river teddy tellings, the lullaby, the trick) are outside this class.
P.forEach((t,j)=>{if(/for a journey like this/.test(t))add('100 the blanket journey introduction stands (the undertaking is never named)',at(j))});
if(['teddy','treasure','duckling','den','alien'].includes(bk)){const pl100=s.plan||{},K100=kit.problems[bk]||{},atB100=(K100.at||{})[pl100.place]||{},atP100=((K100.plot2||{}).at||{})[pl100.place]||{},bespoke100=!!(atB100.refrainIntro||atP100.refrainIntro||K100.refrainIntro||(K100.plot2||{}).refrainIntro);   // V4.83: a telling with its own refrain introduction stands outside the pattern (the museum and river teddy tellings carry theirs under plot2.at; the lullaby's under at)
if(!bespoke100){const ri100=P.findIndex(t=>/words of a little song for|taught (them|him|her) a little song for the search|Pling hummed a little tune|had a little song for making a den|knew a little (tiptoe |creep )?song for searching|read out the words/.test(t));   // the introduction is found by its text, not its seg - the segs drift from the paragraphs wherever a pass splices one list without the other
if(bk==='treasure'){if(ri100>=0)add('100 a found-object adventure was given a discovery introduction (the map carries the words)',at(ri100));if(!P.some(t=>/read out the words at the top of the map/.test(t)))add('100 the treasure words are never read out from the map',k)}
else if(ri100<0)add('100 the refrain has no found-words introduction',k);
else{const tx100=P[ri100];if(!/words of a little song for (a search|a treasure hunt|making a den|a mystery|getting Pling home)|taught (them|him|her) a little song for the search|a song for getting Pling home|had a little song for making a den|knew a little (tiptoe |creep )?song for searching/.test(tx100))add('100 the introduction does not name the undertaking (songFor)',at(ri100));if(!/taught (them|him|her) a little song for the search/.test(tx100)&&!/slipped out of|fell open|fallen open|book fell from|crumpled piece of paper/.test(tx100)&&!(bk==='alien'&&/Pling hummed a little tune/.test(tx100))&&!/had a little song for making a den|knew a little (tiptoe |creep )?song for searching/.test(tx100))add('100 the words are not discovered as a physical thing',at(ri100));   // alien corners: with no grown-up along Pling herself hums and teaches her song - no paper among rubbish on the Moon, and no animal hero reading aloud
if(/slipped out of|fell open/.test(tx100)){const fw100=P.findIndex(t=>/read it with a smile/.test(t)&&/stuffed/.test(t)&&/not very carefully/.test(t)),tr100=(s.plan||{}).transport,owed100=bk!=='duckling'&&!(bk==='alien'&&!tr100)&&(!tr100||['train','car','boat','hovercraft','submarine','plane','rocket'].includes(tr100));if(owed100&&(fw100<0||fw100>ri100))add('100 the words fell out, but the journey never showed them being read, smiled over and carelessly stuffed away',at(ri100))}}}}}   // V4.91 (class F): the reading is owed only where the journey can carry it - a sitting journey (train, car, boat and the like) or no journey at all (he reads at home, before they set off). By the Secret Way and on the carrying transports (bike, broom, carpet, balloon, horse, tractor) the words travel unread and simply fall out; class 134 guards that side
{ // 101: V4.83 - the beach Treasure Hunt telling (Laurence's reader pass): no presence reminder tag stands in it (the lullaby's ruling, extended - Clem is placed by his waiting, his tour and his claw-work); Clem waits in his rock pool; the tour, the bottle and the map stand in the start; Clem lifts the pebble to the second clue; and the ways to the beach and home carry Laurence's shapes (the coastal train approach, the slicky-slack home).
if(bk==='treasure'&&(s.plan||{}).place==='beach'){const pl101=s.plan||{};
P.forEach((t,j)=>{if(/\b(was there too, close by|was still there, close by|stayed close by|was still with (them|him|her)|kept close beside (them|him|her))\./.test(t))add('101 a presence reminder tag stands in the beach treasure telling',at(j))});
if(!P.some(t=>/waiting in a rock pool, watching for/.test(t)))add('101 Clem is not waiting in his rock pool',k);
if(!P.some(t=>/smelly seaweed/.test(t)))add('101 Clem never gives the tour (the smelly seaweed)',k);
if(!P.some(t=>/unusual bottle/.test(t)))add('101 the unusual bottle is never found on the tour',k);
if(!P.some(t=>/could see something inside/.test(t)&&/It's a map!/.test(t)))add('101 the map is never discovered in the bottle',k);   // V4.89: the discovery is staged (Laurence's fourth pass) - something is seen inside, the paper comes out, and a hero cries what it is; the old "saw... a map!" inside one look is retired with the staging that replaced it
if(!P.some(t=>/lifted the big pebble with/.test(t)&&/second clue/.test(t)))add('101 Clem does not lift the pebble to the second clue',k);   // V4.86: THE big pebble now - the place is shown first (a pile of seaweed and a big pebble), so the lift names the pebble the party has seen
if(pl101.transport==='train'&&!P.some(t=>/ran along the coast/.test(t)))add('101 the train never runs along the coast',k);
if(pl101.transport==='train'&&!P.some(t=>/Slicky-slack/.test(t)))add('101 the journey home has no slicky-slack softening',k);
// V4.86: the second reader pass, guarded in the telling - Clem is placed by the station (not "Nearby"); the pebble's place is shown before Clem lifts it; the pointing belongs to the Look! cry; the frustration is killed and no feelings beat fires at the puzzle; the chain runs as dialogue (Sparkle asks, the reader answers, the singing is proposed); the flight states its errand and carries Clem.
if(!P.some(t=>/^On the beach, close to the station,/.test(t)&&/waiting in a rock pool, watching for/.test(t)))add('101 Clem is not placed on the beach, close to the station',k);
if(!P.some(t=>/there was a pile of seaweed and a big pebble/.test(t)))add('101 the pebble place is never shown before the lift',k);
P.forEach((t,j)=>{if(/kicked at the sand|not going the way (they|he|she) had hoped/.test(t))add('101 the killed caves frustration stands in the beach telling',at(j));if(/I feel (disappointed|frustrated|a bit worried)/.test(t))add('101 a feelings beat fires at the caves puzzle (the slot is closed in this telling)',at(j));if(/pointed along the beach/.test(t))add('101 the pointing stands apart from the cry that owns it',at(j))});
if(!P.some(t=>/pointing along the beach/.test(t)))add('101 nobody points along the beach from the Look! cry',k);
if(pl101.friend&&!P.some(t=>/remembered the (map|singing words)/.test(t)))add('101 the friend never remembers the singing words (cluster B cast form)',k);   // V4.86: with no friend along, the question and the answer fall together by design (the answer carries {fhim}) and the proposal stands alone - the ask is only owed when a friend is there to ask it
if(!P.some(t=>/Let's sing (it all together|it altogether|them again)/.test(t)))add('101 the singing is never proposed in the caves chain',k);   // V4.89: the proposal's words follow its form - "all together" where a hero or the grown-up's exchange proposes it (Laurence's fourth pass), "altogether" in the friend's own continuing speech, as before
if(P.some(t=>/Climb on my back/.test(t))){if(!P.some(t=>/take a closer look at those caves/.test(t)))add('101 the flight idea does not state its errand (a closer look at those caves)',k);if(!P.some(t=>/picked Clem up, and (held|climbed on too)/.test(t)))add('101 Clem is left behind on the flight',k)}}}
if(k==='teddy'&&(s.plan||{}).place!=='museum')P.forEach((t,j)=>{if(/That humming/.test(t)&&/chimneys/.test(t))add('84 the deduction claims chimneys away from the museum',at(j))});   // keyed on the BUILT place (plan.place), as class 83's river guard is not: the engine re-draws the place when the requested one does not fit the adventure, and a museum telling can stand under another request's label
{const lv=P.findIndex(t=>/said goodnight, and set off (home to|for home)/.test(t));if(lv>=0){const hm=P.findIndex(t=>/^(Back home|Home at last|When [A-Z][a-z]+ got home)/.test(t)||/climbed back|carried.* home|sailed home|flew home|drove slowly home|pedalled slowly home|chugged home|sat on the magic carpet again|When it was time to go home/.test(t));if(hm>=0&&lv<hm)add('83 a companion went home before the journey home that carries him',at(lv))}}
if(k==='teddy'&&/Toy/.test(String(s.title||'')))for(let i=0;i<P.length;i++)if(/\bborrowed him\b|\bsinging him to sleep\b|\bhummed him\b|\bhe might not be lost\b|\bhe looked lonely\b|\btook him out\b|\bsung to sleep with him\b|\bdoing his job\b|\bpuffed himself slowly back up\b|\bvery pleased with himself\b|\bkeep him quite safe\b|\bHe was locked safely away\b|\bHe can't be gone\b|\bBut he was\b|\bsafe place to hide him\b|\blistening might find him\b|\bour teddy bear\b|\bHe was a soft brown bear\b|\bMr Buttons\b/.test(P[i]))add('83 an Ellie story calls the lost one him',at(i));   // word-bounded: the swapped "she might not be lost" and "she looked lonely" contain the old strings as substrings and are the CORRECT text   // V4.75: the list is now the whole Ellie audit (440 draws read sentence by sentence) - every phrase about the lost one the swap list owns a pair for, her bear shape, and her very name, which may never survive in her own story
{ // 194: V4.145 - Laurence reader notes (2026-12-14): tidy children; getting ready, lead child decides to take Mr Buttons; best-friend reassurance with lots of stuff and one day, last sentence cut; seaside street home where boat/harbour; teddy wet before tour, gone after; Sam took him for a cuddle, pebble and bed his, forgiveness and chosen friend, Sam in ending and goodbye, dance music introduced; listening cut from generic telling (museum/river bespoke stand).
const T194=P.join(' '),pl194=s.plan||{};
if(/could not bear anyone moving|You listened when it mattered|Best friends are met somewhere|Borrowed Teddy|Finding who borrowed|Then the music began/.test(T194))add('194 a reader-note fault stands',k);
if(pl194.transport==='boat'&&pl194.seaside&&!/seaside town/.test(T194))add('194 boat journey without seaside street home',k);
if(pl194.transport==='boat'&&pl194.seaside&&/end of (a|the) country lane/.test(T194))add('194 country lane home with harbour boat',k);
if(/I wish I had a best friend/.test(T194)&&!/You do lots of stuff/.test(T194))add('194 best-friend reassurance missing',k);
if(bk==='teddy'){
 if(!/decided to take Mr Buttons/.test(T194))add('194 getting-ready decision missing',k);
 if(!/Goodbye, (Sam|Jamie)/.test(T194))add('194 Sam not said goodbye to',k);
 if(pl194.ending==='dance'&&!/hummed a different song, a lively one/.test(T194))add('194 dance music not introduced',k);
 if(!['museum','river'].includes(pl194.place)){
  if(/littlest cousin|listening for the lullaby|humming a lullaby|asked to help with the search/.test(T194))add('194 cousin or listening stands in generic telling',k);
  if(!/I have no friends\. I wanted a cuddle/.test(T194))add('194 Sam confession missing',k);
  if(!/But I forgive you/.test(T194))add('194 forgiveness missing',k);
  if(!/little bed somebody had made/.test(T194))add('194 little bed not found',k)}
 if(pl194.place==='beach'&&pl194.transport==='boat'){
  const wet194=P.findIndex(t=>/left him in the little boat to dry out/.test(t)),tour194=P.findIndex(t=>/showed .* around/.test(t)),gone194=P.findIndex(t=>/After the tour, .* went back to the little boat\. Mr Buttons was gone/.test(t));
  if(!(wet194>=0&&tour194>wet194&&gone194>tour194))add('194 wet-tour-gone sequence broken',k)}}}
{ // 195: V4.146 - Laurence reader notes (2026-12-14): no used-to-be Fairy; Sam's footprints child-sized; rowing boat right way up, introduced once; tiptoed-away cut; lively dance, Sam in the middle, bumping and laughing; Sam's parents, ice creams, tomorrow arranged.
const T195=P.join(' '),pl195=s.plan||{};
if(/used to be a Fairy|old rowing boat turned upside down|hummed the tiptoe song, very slowly/.test(T195))add('195 a reader-note fault stands',k);
if(bk==='teddy'&&!['museum','river'].includes(pl195.place)){
 if(/tiny footprints|no bigger than buttons|tiptoed away, .*Mr Buttons is coming back/.test(T195))add('195 tiny footprints or tiptoed-away stands',k);
 if(pl195.ending==='dance'&&!/in the middle of it all/.test(T195))add('195 Sam not in the middle of the dance',k);
 if(pl195.place==='beach'){
  if((T195.match(/an old rowing boat/g)||[]).length!==1)add('195 rowing boat not introduced once',k);
  if(!/In the old rowing boat, fast asleep/.test(T195))add('195 Sam not asleep in the boat',k);
  if(!/lived nearby in the seaside town/.test(T195)||!/ice creams for everyone/.test(T195)||!/meet the very next day/.test(T195))add('195 Sam parents, ice creams or tomorrow missing',k)}}}
{ // 221: V4.175 - Laurence Gina/Mr Claws reader notes: a seaside town (more than one), pronouns in the grown-up introduction, children slept in their bedroom in their beds, cross occasions very rare normally tired/hungry, no purse distraction in the Claws treasure beach, visit him at the beach, engine phut phut phut and quite noisy, water splattered, children stepped onto the beach, Mr Claws cuts (asked them, Nobody ever said why, always grown up), one introduction with welcome in the meeting, gulls nests eggs safe, Clem named suits him, mind cliffs with the gulls, dots lead to signpost points to correct cave in one paragraph, chest note share, feed the animals, very dear animals never pointed at.
const T221=P.join(' ');
if(/stood in a street in the seaside town|lived in the seaside town/.test(T221)) // Sam lived nearby in the seaside town is a later definite reference and standsadd('221 the seaside town stands',k);
if(/Some people thought that (?:Gina|Mum|Papa) (?:might be|used to be)/.test(T221))add('221 grown-up name repeated where pronoun is clear',k);
if(/got cross very quickly/.test(T221)&&!/But those occasions were very rare, and normally only when (?:they|he|she) got tired or hungry/.test(T221))add('221 cross trait last sentence missing',k);
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'&&!s.plan.friend&&/^(Papa|Gina)$/i.test(s.plan.papa||'')&&/Mr Claws/.test(T221)){
 if(/\bpurse\b/i.test(T221))add('221 purse distraction stands',k);
 if(!/promised them a guided tour of the beach/.test(T221))add('221 guided tour promise missing',k);
 if(!/gulls had nests high up on the cliffs\. It helped to keep their eggs safe/.test(T221))add('221 gulls nests eggs missing',k);
 if(!/I call him Clem\. Do you think the name suits him\?"/.test(T221))add('221 Clem naming missing',k);
 if(!(T221.indexOf('mind the cliffs')>=0&&T221.indexOf('mind the cliffs')<T221.indexOf('I call him Clem')))add('221 mind cliffs not with gulls',k);
 if(!P.some(t221=>/line of dots/.test(t221)&&/path split two ways/.test(t221)&&/signpost is pointing to that cave/.test(t221)))add('221 dots signpost cave not merged',k);
 if(!/needed to go home to feed the animals/.test(T221))add('221 feed animals missing',k);
 if(!/What animals does Mr Claws have\?" "Some animals that are very dear to him,"/.test(T221))add('221 dear animals missing',k);
 if(/\bdeer\b/i.test(T221))add('221 deer pointed at',k);
}
if(/Mr Claws/.test(T221)&&/He asked (?:them|him|her) what they had been hoping to find|Nobody ever said why|He has always been grown up/.test(T221))add('221 cut Mr Claws line stands',k);
if(bk==='treasure'&&!/Well done, you are the best, please share what's in my treasure chest!/.test(T221))add('221 chest note missing',k);
if(s.plan&&s.plan.transport==='boat'&&/engine went putt|good and noisy/.test(T221))add('221 old boat engine line stands',k);
}
{ // 222: V4.176 - Laurence's next Gina/Mr Claws notes: picturesque town near harbour/beach, explore/adventures/bath songs, Gina promised and slim full stop, normally only tired/hungry, climbed into boat/Gina engine/sea crashed, Mr Claws holidays, nobody heard him/sorry, colourful rock pools/Clem walked, shimmering dots, cleaned sand chest/melody/song, dig elsewhere/not December, life jackets/yawns, tea/cup top/camp/Gina camps/eyes closing.
const T222=P.join(' ');
if(/liked to explore and have adventures/.test(T222)&&!/often make up songs to sing in the bath afterwards/.test(T222))add('222 bath songs opening missing',k);
if(/pretty and slim(?:, with curly brown hair|, and Gina had curly brown hair)/.test(T222))add('222 slim comma stands',k);
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'&&!s.plan.friend&&/^(Papa|Gina)$/i.test(s.plan.papa||'')&&/Mr Claws/.test(T222)){
 if(s.plan.transport==='boat'&&!/picturesque town that was close to the sea/.test(T222))add('222 picturesque house missing',k);
 if(/Gina was a friend of the family/.test(T222)&&!/had promised to come along on any adventure( they went on)?[.,]/.test(T222))add('222 Gina promise missing',k);
 if(/Gina was a friend of the family/.test(T222)&&!/pretty and slim\. Gina had curly brown hair/.test(T222))add('222 slim Gina sentence missing',k);
 if(s.plan.transport==='boat'&&!/jumped into the boat and Gina started the engine/.test(T222))add('222 jumped into boat missing',k);
 if(s.plan.transport==='boat'&&!/quite noisy in the boat\. The engine went phut, phut, phut and the sea crashed against the side/.test(T222))add('222 boat noise missing',k);
 if(!/Mr Claws took lots of holidays/.test(T222))add('222 Mr Claws holidays subject missing',k);
 if(/mind the cliffs/.test(T222)&&(!/nobody heard him/.test(T222)||!/I am sorry/.test(T222)))add('222 nobody heard sorry missing',k);
 if(!/huge rocks that contained rock pools/.test(T222)||!/green seaweed, grey brown limpets and red anemones/.test(T222)||!/tiny fish/.test(T222)||!/Clem walked sideways/.test(T222))add('222 rock pools missing',k);
 if(/glimmering, on and off/.test(T222))add('222 glimmering stands',k);
 if(!/Whatever it was they pulled it out together\. When they cleaned off the sand they found it was a treasure chest!/.test(T222))add('222 cleaned sand chest missing',k);
 if(!/melody that would be great to dance to/.test(T222))add('222 dance melody missing',k);
 if(/Ho ho ho in every chorus/.test(T222)&&!/made up a song that went with the melody from the music box/.test(T222))add('222 music box song missing',k);
 if(!/When you come back, we will dig somewhere else next time/.test(T222)||!/please don't come in December/.test(T222))add('222 farewell missing',k);
 if(s.plan.transport==='boat'&&!/put on their life jackets and jumped into the boat/.test(T222))add('222 life jackets jumped missing',k);
 if(s.plan.transport==='boat'&&!/harbour lights came nearer and nearer and .* yawned/.test(T222))add('222 harbour yawns missing',k);
 if(/very dear to him/.test(T222)&&(!/made them a quick tea and gave them their drinks/.test(T222)||!/cup had a top and it was full up to the top/.test(T222)||!/one last treat/.test(T222)||!/pretend they were outside/.test(T222)||!/told them a story about a camping trip with Mr Claws/.test(T222)||!/falling asleep and their eyes were closing/.test(T222)))add('222 tea camp close missing',k);
}}
{ // 223: V4.177 - Laurence's next Gina/Mr Claws notes: end of a street, had had lots of adventures, second look after cut, cross cut for bedtime stories, guided tour promised, nobody would climb aboard/jumped in, looked to see if long nails, rocks fall down from there, miniature palaces, clues to the side, Gina reads first (girls cannot know yet) then sing them, key for the music box, note in lid of chest, by this time late, walked back to boat, camping trip, two mumbles one each.
const T223=P.join(' ');
if(bk==='treasure'&&/singing words|sing it again/.test(T223))add('223 singing words stands',k);
if(bk==='treasure'&&s.plan&&s.plan.papa&&!/looked at the words on the map\. "Shall I read it\?"/.test(T223))add('223 grown-up read first missing',k);
if(bk==='treasure'&&!/clues written to the side/.test(T223)&&/clues written under/.test(T223))add('223 clues under stands',k);
if(bk==='treasure'&&!/The key was the key for the music box!/.test(T223))add('223 music box key missing',k);
if(bk==='treasure'&&!/Tucked into the lid of the treasure chest was a note\./.test(T223))add('223 chest lid note missing',k);
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'&&!s.plan.friend&&/^(Papa|Gina)$/i.test(s.plan.papa||'')&&/Mr Claws/.test(T223)){
 if(/picturesque seaside town|at the end of a street in a picturesque/.test(T223))add('223 old seaside opening stands',k);
 if(/liked to explore and have adventures/.test(T223))add('223 lots of adventures missing',k);
 if((T223.match(/look after them/g)||[]).length)add('223 second look after stands',k);
 if(/got cross very quickly/.test(T223))add('223 cross section stands',k);
 if(!/promised them a guided tour of the beach/.test(T223))add('223 guided tour missing',k);
 if(s.plan.transport==='boat'&&(!/Nobody would climb aboard without one/.test(T223)||!/jumped into the boat and Gina started the engine/.test(T223)))add('223 boat boarding missing',k);
 if(!/looked to see if Mr Claws had long nails/.test(T223)||/name promised/.test(T223))add('223 nails check wrong',k);
 if(!/Rocks fall down from there/.test(T223)||!/miniature palaces/.test(T223))add('223 cliffs palaces missing',k);
 if(!/"X marks the spot," read Gina\./.test(T223))add('223 Gina reads refrain missing',k);
 if(!/The words on the map!" said [^.]+\. "Let's sing them\./.test(T223))add('223 sing them missing',k);
 if(!/By this time it was getting late/.test(T223))add('223 by this time missing',k);
 if(s.plan.transport==='boat'&&!/walked back to the boat, put on their life jackets and jumped into the boat/.test(T223))add('223 walked back boat missing',k);
 const m223=[...T223.matchAll(/"Gina," mumbled ([A-Za-z]+)\./g)].map(x=>x[1]);
 if(/very dear to him/.test(T223)&&(m223.length!==2||m223[0]===m223[1]))add('223 mumbles not one each',k);
}}
{ // 224: V4.178 - Laurence's Gina/Mr Claws notes: the promised sentence is two ideas cut into two (promise and dress stand apart, a bit of text added where sentences ran short, sentence music), and after the rock pools they came to the ice-cream place.
const T224=P.join(' ');
if(/had promised to come along on any adventure[^.]*, and (she|he) always wore/.test(T224))add('224 promise and dress joined',k);
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'&&!s.plan.friend&&/^(Papa|Gina)$/i.test(s.plan.papa||'')&&/Mr Claws/.test(T224)){
 if(/Gina was a friend of the family/.test(T224)&&!/had promised to come along on any adventure they went on\./.test(T224))add('224 Gina promise sentence missing',k);
 if(!/After the rock pools, they came to the ice-cream place\./.test(T224))add('224 ice-cream place missing',k);
 if(/Then came Kerry's Ice Cream Shop/.test(T224))add('224 then came Kerry stands',k);
}}
{ // 225: V4.179 - Laurence's Hazel telling: an adult chosen among the heroes is the grown-up along (introduced as the adult, possibly a witch, magic following her; click at the singing/dots; whisper; puts the children to bed; goodnight children only), never a third child. Gina stock is Gina's alone. Motor boats floated tied to the harbour wall, using it to go to the beach, bumped against the sand. Clem under the stones used to live there when young; cave drips the only noise; dots lead to signpost to cave; come back and we'll dig; clouds trait cut in this telling.
const T225=P.join(' '),pl225=s.plan||{};
if(/pretty and slim/.test(T225)&&!/^Gina$/i.test(pl225.papa||''))add('225 Gina stock on another grown-up',k);
if(bk==='treasure'&&pl225.place==='beach'){
 if(/walked into things, looking up|clouds were looking down/.test(T225))add('225 clouds trait stands in beach treasure',k);
 if(pl225.transport==='boat'&&(/harbour stood a motor boat/.test(T225)||!/tied to the harbour wall, floated/.test(T225)||!/going to use it to go to the beach/.test(T225)||!/bumped against the sand/.test(T225)||/bumped to a stop against the sandy beach/.test(T225)))add('225 boat stood or beach purpose missing',k);
 if(!pl225.friend&&!/Mr Claws/.test(T225)&&/Clem/.test(T225)){
  if(!/hid under the stones\. "I used to live there when I was young," said Clem\./.test(T225))add('225 Clem young missing',k);
  if(!/only noise was the splash of the water as it dripped from the ceiling/.test(T225))add('225 cave drips missing',k);
  if(/Come back and dig somewhere else/.test(T225))add('225 well dig missing',k);
  if(!P.some(t225=>/line of dots/.test(t225)&&/path split two ways/.test(t225)&&/signpost is pointing to that cave/.test(t225)))add('225 dots signpost cave not merged',k);
  const d225=T225.indexOf('line of dots'),sp225=T225.indexOf('pointing the way was a signpost');
  if(!(d225>=0&&sp225>d225))add('225 dots after signpost',k);
 }
 if(pl225.papa){
  if(!new RegExp(pl225.papa+' was the grown-up who lived with|'+pl225.papa+' was a friend of the family').test(T225))add('225 grown-up introduction missing',k);
  if(!/Perhaps it came from a (wizard|fairy|witch|lizard|dairy|sandwich)/.test(T225))add('225 whisper missing',k);
  if(!new RegExp(pl225.papa+' put .* to bed|made them a quick tea').test(T225))add('225 puts to bed missing',k);
  if(new RegExp('Goodnight, [^.]*'+pl225.papa+'\\.$').test(T225.trim()))add('225 goodnight names grown-up',k);
 }
}}
{ // 226: V4.180 - Laurence read the Hazel telling whole: first paragraph appalling (lived twice, little twice, loved twice, two-idea welded sentences), fix all problems. Openings one idea, no repeats; frame sentences split; treasure beach waiting/biscuit jammed rest, grown-up starts engine and reads words before singing, signpost not duplicated, dig where arrow points, extra coin named, no Back home fragment.
const o226=P[0]||'',T226=P.join(' ');
if((o226.match(/\blived\b/g)||[]).length>1)add('226 lived twice in opening',at(0));
if((o226.match(/\blittle\b/g)||[]).length>1)add('226 little twice in opening',at(0));
if(/loved to explore\. .*loved to go out on adventures|loved to explore, and/.test(o226))add('226 loved twice in opening',at(0));
if(/, and (they|she|he) (lived|loved|liked)/.test(o226))add('226 opening welded two ideas',at(0));
if(/came along on all their adventures, and/.test(T226))add('226 frame welded two ideas',k);
if(bk==='treasure'&&/picturesque seaside town|not far from the harbour and not far from the beach/.test(T226))add('226 old seaside opening stands',k);
if(bk==='treasure'&&(s.plan||{}).place==='beach'){
 if(/did not like waiting|one biscuit left in the tin|certainly an unusual bottle|long queue stood outside|signpost pointed to one of the caves|slipped an extra coin into her pocket|^Back home\. /m.test(T226))add('226 a struck Hazel fault stands',k);
 if(/Shall I read it/.test(T226)&&!/read the words aloud/.test(T226))add('226 words sung before read',k);
}}
{ // 227: V4.181 - Laurence: Flora joins signpost, cave and X in one noticing. Treasure beach with the Treasure sign: the child's line stands, the duplicated narration-plus-entrance form never does.
const T227=P.join(' ');
if(bk==='treasure'&&(s.plan||{}).place==='beach'&&/One sign said Treasure\./.test(T227)&&/entrance (?:is shaped )?like an X/.test(T227)){
 if(!/The signpost is pointing to that cave, the one that has an entrance like an X!/.test(T227))add('227 signpost cave X not one noticing',k);
 if(/signpost pointed to one of the caves|entrance is shaped like an X/.test(T227))add('227 signpost cave duplicated',k);
}}
{ // 228: V4.182 - Laurence: once upon a time there were two girls called Frankie and Flora; they lived in a small house in a picturesque town that was close to the sea. Fitted to every opening, who and where separate, nothing twice. Dots along a sandy path to a junction, path split two ways, signpost pointing the way. Whole Hazel read residues: unusual once, no loose hands, shimmering alone, Clem dance unpaid melody cut, farewell waved back.
const T228=P.join(' '),o228=P[0]||'';
if(/There lived .* in (?:a|the) (?:small |little )?house|picturesque seaside town|not far from the harbour and not far from the beach/.test(o228))add('228 old opening stands',at(0));
if((s.plan||{}).seaside&&!/picturesque town that was close to the sea/.test(o228))add('228 seaside opening not placed',at(0));
if(bk==='treasure'&&(s.plan||{}).place==='beach'){
 const dp228=P.find(t228=>/line of dots/.test(t228)&&/One sign said Treasure\./.test(t228));
 if(dp228&&(!/followed the dots along a sandy path until it came to a junction\. Here the path split two ways, and pointing the way was a signpost\./.test(dp228)||/Step by step, .* followed the dots|A signpost stood there/.test(dp228)))add('228 dots sandy path missing',k);
 if(/dots were glowing/.test(T228))add('228 dots glowing stands',k);
 if((T228.match(/\bunusual\b/g)||[]).length>1)add('228 unusual twice',k);
 if(/bottle looked unusual|turned it round in (?:their|her|his) hands/.test(T228))add('228 bottle fault stands',k);
 if(!/Mr Claws/.test(T228)&&/melody that would be great to dance to/.test(T228))add('228 dance melody unpaid',k);
 if(/Come back and we'll dig somewhere else next time/.test(T228)&&!/waved back/.test(T228))add('228 farewell unanswered',k);
}}
if(Q.helperKnown){guard[k]=guard[k]||[0,0];guard[k][0]++;if(sg.some(x=>/#known$/.test(x)))guard[k][1]++}}
// V4.44: P1's kit data, guarded once - every place with a helper carries a seed variant of the one shape (opens "Nearby lived {helper}.", joins with "came along with {tThem}", promises nothing).
Object.entries(kit.places).forEach(([pk,pp])=>{if(pp.helper){if(!Array.isArray(pp.seed)||!pp.seed.length)add('56 a place with a helper but no seed variant',pk);(pp.seed||[]).forEach(sd=>{if(!/^Nearby lived \{helper\}\./.test(sd)||!/led the way/.test(sd)||/came along to help|came to help/.test(sd))add('56 a seed variant off the shape',pk+': '+String(sd).slice(0,60))})}});
// V4.92: Old Owl is male (Laurence's ruling) - the forest helper's pronouns ride on the one hshe field, from which every Owl pronoun in every telling flows; class 136 scans the stories themselves.
if(kit.places.forest.hshe!=='he')add('136 Old Owl is not male in the kit','kit');
// V4.94: every place carries its signpost fitting - a junction, tonight's arm and the promise arm, named directions fitted to that world, neither explaining itself.
Object.keys(kit.places).forEach(pk141=>{const sp141=(kit.signposts||{})[pk141];if(!sp141||!sp141.junction||!sp141.tonight||!sp141.promise)add('141 a place has no signpost fitting',pk141);else if(sp141.tonight===sp141.promise||/because|magic/i.test(sp141.tonight+' '+sp141.promise))add('141 a signpost fitting explains itself or points both ways at once',pk141)});
{ // 178 kit-side (V4.129): the wonder, home and comfort tables cover every lullaby place and spot; the datum hears, never sees.
const L178=kit.problems.lullaby;
(kit.adventurePlaces.lullaby||[]).forEach(pk178=>{if(!(L178.homeWonderByPlace||{})[pk178])add('178 no home wonder for a lullaby place',pk178);if(!(L178.comfortByPlace||{})[pk178]||!/everything would be alright in the morning/.test(L178.comfortByPlace[pk178]))add('178 no comforting voice for a lullaby place',pk178);const pp178=kit.places[pk178];if(pp178&&pp178.spots)pp178.spots.forEach(sp178=>{if(!(L178.tourWonderBySpot||{})[sp178])add('178 no tour wonder for a spot',pk178+': '+sp178)})});
(kit.faraway.scenes||[]).forEach(sc178=>{if(!(L178.tourWonderBySpot||{})[sc178.spot])add('178 no tour wonder for a faraway scene',sc178.spot)});
if(!/pirates and puddings/.test(String((L178.tourWonderBySpot||{})['a whispering tree']||'')))add('178 the whispering tree does not tell of pirates and puddings','kit');
if(/I saw the last note|another friend|sparkly branch/.test(JSON.stringify(L178)))add('178 a killed fault stands in the lullaby pieces','kit');
if(!(L178.helper||[]).every(h178=>/heard/.test(h178)&&/heading back the way we came/.test(h178)))add('178 a datum does not hear the note heading back','kit')}
// V4.45: no journey arrives "At last" - it implies a long journey; every ride now slows to its stop (Laurence's reader redesign).
Object.entries(kit.transport).forEach(([tk,tp])=>{if(/At last/.test(tp.journey||''))add('61 a journey that arrives At last',tk);if(tp.river&&/At last/.test(tp.river.journey||''))add('61 a river journey that arrives At last',tk)});
// V4.47: the second reader pass, guarded in the kit data itself - the train begins at home and sounds twice on the track, its arrival split; the friend intro opens "This evening,"; the goblin's welcome and sorry keep Laurence's words; the museum telling keeps its anchored seed, its once-heard humming and its flight meeting.
{const M63=kit.problems.teddy.plot2.at.museum;if(M63){if(!/^Close to the museum lived /.test(M63.seed[0]))add('63 the museum seed is not anchored to the museum','kit');if(/most nights/.test(M63.helper[0]))add('63 the museum deduction still hears it most nights','kit');if(!/on my rounds/.test(M63.helper[0]))add('63 the museum deduction lost its rounds','kit');if(!M63.meetGobbo)add('63 the museum telling has no flight meeting','kit');if(!/sang on, searching softly/.test(kit.problems.teddy.plot2.refrain[1]))add('63 the refrain lost its searching frame','kit')}}
{const TR63=kit.transport.train;if((String(TR63.journey).match(/clickety-clack on the track/g)||[]).length<2)add('63 the train journey lost a clickety-clack on the track','kit');if(!/puffed to a stop\. Then \{tThey\} climbed out of the train \{trainStop\}/.test(TR63.journey))add('63 the train arrival sentence is not split (or does not name its stop)','kit');if(!/walked to the station/.test(TR63.setoff))add('63 the train journey does not begin at home','kit')}
// V4.48 kit guards: the museum telling's pointing and step are the humming (no second footprint), its confession shows the watching; the generic telling's datum is the once-heard humming; both train soundings stand before the {magic} slot.
{const M64=kit.problems.teddy.plot2.at.museum;if(M64){if(/footprint/.test(M64.powerStep))add('64 the museum powerStep is a footprint again','kit');if(!/humming/.test(M64.powerStep)||!/dinosaur hall/.test(M64.powerStep))add('64 the museum powerStep does not point at the humming towards the find','kit');if(/footprint/.test(String(M64.step||''))||(M64.steps||[]).some(x=>/footprint/.test(x)))add('64 the museum step is a footprint again','kit');const sv64=M64.solve[0];if(!/was hiding/.test(sv64)||!/put Mr Buttons in the cupboard/.test(sv64))add('64 the museum confession lost the watching of the putting-in','kit')}
const G64=kit.problems.teddy.plot2.helper[0];if(/most nights/.test(G64))add('64 the generic deduction still hears it most nights','kit');if(!/a little while ago/.test(G64)||!/only the wind\./.test(G64))add('64 the generic deduction lost its once-heard datum','kit');if(/chimneys/.test(G64))add('64 the generic deduction still claims chimneys (V4.73: the line travels to chimneyless places)','kit');   // V4.73: the once-heard datum's wind is place-true now - "only the wind", no chimneys (class 84c)
const J64=String(kit.transport.train.journey),f64=J64.indexOf('clickety-clack on the track'),s64=J64.indexOf('clickety-clack on the track',f64+1),m64=J64.indexOf('{magic}');if(!(f64>=0&&s64>f64&&m64>s64))add('64 the train soundings do not both stand before the magic slot','kit')}
// V4.73 kit guards (class 84): teddy's plot 2 is marked always (plot 1 extinct), and the eleven junior adventures stand parked in PROBLEMS_OFF (Laurence, 2026-12-08) - a junior adventure leaves the list only through his reader-pass programme, one at a time.
{if(!(kit.problems.teddy.plot2||{}).always)add('84 teddy plot 2 is not marked always in the kit','kit');['staircase','compass','bell','postbox','shrinkgiant','shadow','recipe','echo','upsidedown','clockwork','comet'].forEach(jk=>{if(!PROBLEMS_OFF.includes(jk))add('84 a junior adventure is not parked',jk)});if(!/Somebody is singing\. Let's ask them/.test(String(((kit.problems.teddy.plot2.at||{}).museum||{}).search||'')))add('84 the museum search lost its staged singing (the singer is to be asked)','kit')}
// V4.74 kit guard (class 85): the generic search carries the staged ask, as the museum's and the river's do - the extension Laurence's concurrence rule decided.
{if(!/Somebody is singing\. Let's ask them if they have seen Mr Buttons/.test(String(kit.problems.teddy.plot2.search[0])))add('85 the generic search lost its staged singing (the singer is to be asked)','kit');if(/Somebody is singing Mr Buttons to sleep/.test(String(kit.problems.teddy.plot2.search[0])))add('85 the generic search still announces what the singing is for','kit')}
{ // 88 kit-side (V4.77): the lullaby's own pieces carry the second reader pass, and the openers spend {homeFirst}, never {home} - a first mention may not presuppose.
const L88=kit.problems.lullaby;if(!/to see \{helperName\}/.test(String((L88.tripLead||[])[0]||''))||/another friend/.test(JSON.stringify(L88)))add('88 the lullaby tripLead does not name the visit purpose, or another friend stands','kit');if(!/Slicky-slack/.test(String(((L88.softHome||{}).train)||''))||/Clickety-clack, clickety-clack went the wheels/.test(String(((L88.softHome||{}).train)||''))||!/^With tired steps/.test(String(((L88.softHome||{}).train)||''))||/climbed back aboard/.test(String(((L88.softHome||{}).train)||'')))add('88 the lullaby soft home is missing, still clatters, or lost its tired boarding','kit');const W88=JSON.stringify(L88.wonNaughty||'');if(!/sorry to hurry past/.test(W88)||!/would hate for \{place\} to lose its lullaby/.test(W88))add('88 the lullaby Grizzle exchange is not written for this errand','kit');if(!/^After a short walk/.test(String((L88.solve||[])[0]||'')))add('88 the lullaby solve does not walk to the hollow','kit');if(!/watching for \{tThem\}/.test(String((((L88.at||{}).forest||{}).seed||[])[0]||'')))add('88 the forest Owl seed is not watching for them','kit');const LJ88=JSON.stringify({s:L88.search,sb:L88.setback,r:L88.refrain,sv:L88.solve});if(/,\s+laa*\b/.test(LJ88)||/"laa*\b/.test(LJ88)||/\blaa* and laa*\b/.test(LJ88))add('88 a note name stands lowercase in the lullaby pieces','kit');if(/humm\w*[^".]{0,40}?"[^"]*where can/i.test(String((L88.refrain||[])[0]||'')))add('88 the refrain words are hummed in the piece','kit');kit.openings.forEach((op,oi)=>{if(/\{home\}/.test(op))add('88 an opener still spends {home} at the first mention','kit:'+oi)});if(!kit.person.homeA)add('88 the persons home has no first-mention form','kit')}   // V4.79: the soft home opens with the tired steps now, and the old boarding is extinct inside it
{ // 89 kit-side (V4.78): the third lullaby pass, carried in the pieces themselves - the forest approach, the noticed Bird, the Owl's lone watching, the whole-forest ride and its leader, Papa's tickets, the invitation, Grizzle's own ideas, his goodbye home, the knight's challenge, and the muddle's hour.
const L89=kit.problems.lullaby,F89=(L89.at||{}).forest||{},NL89=(kit.nearLines||{}).forest||{};
if(/light turned green/.test(String(NL89.ground||'')))add('89 the forest approach still turns the light green','kit');if(!/went deeper into the forest/.test(String(NL89.ground||'')))add('89 the forest seeming lost its deepening','kit');
if(!/has not sung/.test(String((L89.start||[])[0]||''))||!/Something must be wrong/.test(String((L89.start||[])[0]||'')))add('89 the lullaby start does not notice the Bird','kit');
if(/came along with|coming to see/.test(String((F89.seed||[])[0]||'')))add('89 the forest Owl seed still announces her','kit');if(!/watching for \{tThem\}\./.test(String((F89.seed||[])[0]||''))||!/show \{tThem\} around the forest/.test(String((F89.seed||[])[0]||'')))add('89 the forest Owl seed does not watch and show around','kit');
if(!/search the whole forest/.test(String(F89.rideFlight||''))||!/leading the way through the forest/.test(String(F89.rideFlight||'')))add('89 the forest ride lost the whole-forest search or its leader','kit');
if(!/had bought the tickets at the station/.test(String(L89.papaTicket||'')))add('89 the lullaby has no Papa ticket line','kit');
if(F89.papaTour)add('89 the forest grown-up tour override is back (V4.121: the tour is Old Owl\'s)','kit');
if(!/join the search/.test(JSON.stringify(L89.wonNaughty||'')))add('89 the lullaby Grizzle exchange has no invitation','kit');
if(!L89.naughtyHelp||!/ideas of \{nhis\} own/.test(String(L89.naughtyHelp[0]||''))||/turned out to be a big help/.test(String(L89.naughtyHelp[0]||'')))add('89 the lullaby Grizzle help is not his own ideas','kit');
if(!/time to go home/.test(String(L89.naughtyBye||''))||!/set off back to \{nhis\} bridge/.test(String(L89.naughtyBye||'')))add('89 the lullaby Grizzle goodbye lost its home time or its bridge','kit');
if(!/\{knight\}/.test(String(L89.challenge||''))||!/Who goes there/.test(String(L89.challenge||'')))add('89 the lullaby has no Bramble challenge','kit');
if(!/right order/.test(String((L89.setback||[])[1]||''))||/muddled|getting late/.test(String((L89.setback||[])[1]||'')))add('89 the lullaby setback lost the known order','kit')}
{ // 90 kit-side (V4.79): the fourth lullaby pass, carried in the pieces themselves - the whole party in the search, the reached bridge, the blocker's answer, the invitation before the acceptance, the landed flight, the tired boarding.
const L90=kit.problems.lullaby,F90=(L90.at||{}).forest||{};
if(!/\{party\} went looking/.test(String((L90.search||[])[0]||'')))add('90 the lullaby search does not spend the whole party','kit');if(!/^\{party\} lined/.test(String((L90.search||[])[1]||'')))add('90 the lullaby lining-up does not spend the whole party','kit');
if(!L90.meetTroll||!/decided to carry on searching/.test(L90.meetTroll)||!/path brought/.test(L90.meetTroll)||/path through the trees/.test(L90.meetTroll)||/^Soon they came to/.test(L90.meetTroll))add('90 the lullaby has no reached-bridge meeting (or it still jumps, or it plants the forest everywhere)','kit');   // V4.81: the base meeting is place-neutral; the trees stand in the forest override only
if(!F90.meetTroll||!/path through the trees/.test(F90.meetTroll))add('90 the forest meeting lost its trees (Laurence text stands in at.forest)','kit');if(!/whole stream/.test(String((F90.naughtyHelp||[])[0]||''))||!/ferns and the brambles/.test(String((F90.naughtyHelp||[])[0]||'')))add('90 the forest help lost its stream or its ferns','kit');if(/whole stream|ferns and the brambles/.test(String((L90.naughtyHelp||[])[0]||'')))add('90 the base help still claims the forest stream and ferns','kit');   // V4.81: Grizzle's forest furniture lives at the forest only (the matrix sweep)
if(!L90.naughtyAnswer||!/guarding this bridge/.test(L90.naughtyAnswer)||!/only job I have/.test(L90.naughtyAnswer))add('90 the lullaby blocker has no answer (name, guarding, sadly)','kit');
{const W90=(L90.wonNaughty||[])[0]||[];if(!(W90.length>=3&&/sorry to hurry past/.test(W90[0])&&/join the search/.test(W90[1])&&/I will!/.test(W90[2])))add('90 the lullaby win is out of order (greet, invite, accept)','kit')}
if(!/landed softly/.test(String(F90.rideFlight||''))||!/slid down from \{friend\}'s back/.test(String(F90.rideFlight||'')))add('90 the forest flight does not land (or the hero does not slide down)','kit');
if(!/^With tired steps/.test(String(((L90.softHome||{}).train)||'')))add('90 the lullaby soft home does not board with tired steps','kit')}
if(/his house/.test(String((kit.places.giantland||{}).snug||'')))add('94 Giant Land snug still carries the narrator phrase (in his house)','kit');   // V4.81: Rumble names his own snug in his own speech
{ // 97 kit-side (V4.82): the lullaby's refrain stands in two voices in the kit itself - three appearances, each carrying the {answerers} slot and its answer; the one-voice text is extinct, so no appearance may stand without an answering voice written into it.
const L97=kit.problems.lullaby;if((L97.refrain||[]).length!==3)add('97 the lullaby refrain does not stand at three appearances in the kit','kit');(L97.refrain||[]).forEach((r97,i97)=>{if(!/\{answerers\} answered/.test(String(r97)))add('97 a lullaby refrain appearance in the kit has no answering voice','kit:'+i97)});if(/sang \{Name\} softly to \{him\}self| sang everyone,/.test(JSON.stringify(L97.refrain||'')))add('97 a one-voice refrain appearance is back in the kit','kit')}
{ // 102 kit-side (V4.83): the reader pass's lines, carried in the data itself - Papa's Wizard introduction in its three homes and the fat/hero line gone from them; the magic's hour-free, source-free line; the undertakings named (songFor) on the five generic-introduction adventures; the Treasure Hunt's found-object mark, its read-out-then-sung first appearance and Papa's reading of it; the beach telling's waiting seed, tour, bottle, pebble, X-cave flight and slicky-slack home; and the beach's coastal train approach.   // V4.89: two of its shapes follow Laurence's fourth pass - the map's cry stands in the bottleOut beat now (the discovery is finished inside the bottle paragraph), with the words at the top of the paper; and the setback's Papa form is the fourth-pass exchange (a hero remembers and asks, Papa repeats the words verbatim - "...said Papa" - and the hero proposes the singing), the old {fhim} answer having fallen away with the friend it answered
[kit.papaIntro,kit.papaCame,kit.papaThere].forEach((t102,i102)=>{if(!/\{papaMagicWas\}/.test(String(t102))||!/magic seemed to follow/.test(String(t102)))add('102 a Papa introduction lost the magic lines','kit:'+i102);if(/always a hero/.test(String(t102)))add('102 a Papa introduction still carries the fat/hero line','kit:'+i102)});   // V4.90: the kit texts carry the fitted {papaMagic} token now (Wizard for he, Fairy for she), so the kit-side shape is the token; the rendered Wizard lines in a Papa story are class 129's half of the pair
if(/magic had happened|Tonight the magic was everywhere/.test(String(kit.gateText.animal))||!/said it again, just to hear it/.test(String(kit.gateText.animal)))add('102 the arrival magic is announced instead of shown','kit');   // global template pass: the talking is the wonder, said again to hear it; no sentence announces that magic had happened
['teddy','treasure','duckling','den','alien'].forEach(k102=>{if(!(kit.problems[k102]||{}).songFor)add('102 an adventure lost its undertaking (songFor)',k102)});
const TR102=kit.problems.treasure;if(!TR102.foundObject)add('102 treasure lost its found-object mark (route (a) of the found-words pattern)','kit');if(!/read out the words at the top of the map/.test(String(TR102.refrainIntro||''))||!/Shall we sing them/.test(String(TR102.refrainIntro||''))||!/words had a rhyme/.test(String(TR102.refrainIntro||''))||/X marks/.test(String(TR102.refrainIntro||'')))add('102 the treasure introduction does not read the words out unquoted and propose singing them for their rhyme (cluster B)','kit');if(!TR102.refrainIntroPapa||!/read out the words at the top of the map/.test(TR102.refrainIntroPapa)||!/Shall we sing them/.test(TR102.refrainIntroPapa)||!/words had a rhyme/.test(TR102.refrainIntroPapa))add('102 treasure has no Papa reading of the map words (or the rhyme does not ground his proposal)','kit');
if(!/\{oneName\} smiled and cried/.test(String(TR102.refrain[2]))||!/in reply/.test(String(TR102.refrain[2])))add('102 the treasure cheer is not call and reply','kit');if((TR102.solve||[]).some(sv=>!/chocolate coin each/.test(String(sv))||/music box, all together/.test(String(sv))))add('102 the treasure sharing does not count a coin each (or the trailing tag is back)','kit');
const B102=(TR102.at||{}).beach||{};if(!/^On the beach, close to the station,/.test(String((B102.seed||[])[0]||''))||!/waiting in a rock pool, watching for/.test(String((B102.seed||[])[0]||'')))add('102 the beach seed is not placed by the station, waiting in the rock pool','kit');if(!/smelly seaweed/.test(JSON.stringify(B102.start||''))||!/unusual bottle/.test(JSON.stringify(B102.start||''))||!/It's a map!/.test(String(B102.bottleOut||''))||!/At the top were some words/.test(String(B102.bottleOut||'')))add('102 the beach start lost the tour, the bottle or the map','kit');if(!/lifted the big pebble with \{hhis\} claws/.test(String((B102.search||[])[0]||''))||!/there was a pile of seaweed and a big pebble/.test(String((B102.search||[])[0]||'')))add('102 Clem does not lift the pebble with his claws (or its place is not shown first)','kit');if(!/I have an idea/.test(String(B102.rideFlight||''))||!/shaped like an X/.test(String(B102.rideFlight||''))||!/rowing boat/.test(String(B102.rideFlight||''))||!/take a closer look at those caves/.test(String(B102.rideFlight||''))||!/picked \{helperName\} up/.test(String(B102.rideFlight||'')))add('102 the beach flight lost the idea, the X cave, the boat, its errand or Clem\'s carry','kit');if(!B102.rideFlightPapa||!/picked \{helperName\} up/.test(String(B102.rideFlightPapa))||!/take a closer look at those caves/.test(String(B102.rideFlightPapa)))add('102 the beach flight has no Papa form carrying Clem','kit');if(!/four caves/.test(String((B102.setback||[])[0]||''))||!/sing them again/.test(String((B102.setback||[])[0]||''))||!/singing words/.test(String((B102.setback||[])[0]||''))||/X marks/.test(String((B102.setback||[])[0]||''))||/kicked at the sand/.test(String((B102.setback||[])[0]||'')))add('102 the beach setback lost the four caves, the dialogue chain or the singing proposal (or the killed frustration is back)','kit');if(!B102.setbackPapa||!/held the map steady/.test(String(B102.setbackPapa))||!/sing them again/.test(String(B102.setbackPapa)))add('102 the beach setback has no Papa form holding the map steady (cluster B)','kit');if(B102.noFeel!==true)add('102 the beach telling\'s feelings slot is not closed (noFeel)','kit');if(!/Slicky-slack/.test(String(((TR102.softHome||{}).train)||'')))add('102 the treasure hunt has no slicky-slack way home','kit');if(!/ran along the coast/.test(String(((kit.nearLines||{}).beach||{}).groundTrain||'')))add('102 the beach has no coastal train approach','kit')}
{ // 105 kit-side (V4.86): every place carries its station - the shared train journey climbs out at {trainStop}, which fell back to the bare inPlace at 29 of 30 places until this build (the forest's railway station, V4.76, was the only one written).
Object.entries(kit.places).forEach(([pk,pp])=>{const ts105=pk==='faraway'?(pp.make?pp.make().trainStop:null):pp.trainStop;if(!ts105||!/station|platform/.test(ts105))add('105 a place has no station for its trains',pk)})}
{ // 106 kit-side (V4.86): each friend's bed line may glow only a feature her introduction lit - the feature word in the bed's "X glowing" must stand in the about as "X that glowed".
Object.entries(kit.friends).forEach(([fk,ff])=>{const bg106=String(ff.bed||'').match(/(\w+) glowing/);if(bg106&&!new RegExp(bg106[1]+' that glowed','i').test(String(ff.about||'')))add('106 a friend\'s close glows a feature her introduction never lit',fk)})}
{ // 107 kit-side (V4.86): both gate texts send the changed friend quiet until the next adventure, and the old wording stands nowhere in the kit.
const KJ107=JSON.stringify(kit);if(/until the next time/.test(KJ107))add('107 the next time stands in the kit','kit');if((KJ107.match(/until the next adventure/g)||[]).length<2)add('107 a gate text lost the next adventure','kit')}
{ // 109 kit-side (V4.86): both Ready exchanges open on the {readyFrame} slot.
if(!/^\{readyFrame\}/.test(kit.friendIntros[0]))add('109 the friend Ready exchange lost its frame slot','kit');if(!/^\{readyFrame\}/.test(((kit.sibling||{}).intros||[])[0]||''))add('109 the sibling Ready exchange lost its frame slot','kit')}
{ // 91 kit-side (V4.80): the forest flight opens with the friend's idea, the search is named before the climb is called, and the landed slide down stands as class 90 left it.
const F91=((kit.problems.lullaby.at||{}).forest||{});if(!/^\"I have an idea!\"/.test(String(F91.rideFlight||'')))add('91 the forest flight does not open with the idea','kit');if(String(F91.rideFlight||'').indexOf('Climb on my back')<String(F91.rideFlight||'').indexOf('search the whole forest'))add('91 the forest flight calls the climb before naming the search','kit')}
{if(!/^This evening,/.test(kit.friendIntros[1]))add('63 the friend intro still opens with Tonight','kit');const GB63=kit.naughty.goblin;if(/in \{nhis\} own way/.test(GB63.helps[0]))add('63 the goblin helps still has in-his-own-way','kit');if(!/would love for you to join/.test(GB63.won[1]))add('63 the goblin welcome lost the join-us line','kit');if(!/surprised to find that saying sorry/.test(GB63.won[1]))add('63 the goblin sorry lost its surprise','kit');if(/, with a mane of every colour/.test(kit.friends.unicorn.full))add('63 the unicorn intro carries the mane again','kit')}
// V4.49 kit guards: the destText glue is extinct (the lead-in names the destination; nothing may say it again); the museum's near line has nobody on its steps; and neither generic teddy start may claim the party jointly brought their favourite teddy along - the boarding paragraph names the carrier, and at the museum the telling's own start hands him to Walter.
{if(kit.destText)add('65 the destText glue is back in the kit','kit');const NL67=(kit.nearLines||{}).museum||{};if(/busy with people/.test(String(NL67.ground||'')))add('67 the museum near line is busy with people again','kit');if(/favourite teddy along/.test(kit.problems.teddy.start[0])||/favourite teddy along/.test(kit.problems.teddy.plot2.start[0]))add('66 a generic teddy start still brings the favourite teddy along','kit')}
// V4.50 kit guards: the third reader pass, kept in the pieces themselves - the museum seed ends at the meeting; both tellings lose the hope and the echo; the meeting bosses the museum people, never "everybody"; the flight lands and the party slides down; the find opens In the snug, gives the hug, sees the friends before the sorry, varies the confession's Ands, points at the teddy and names the friends; the goblin's speech says lonely once; the bed line says comfy.
{const M68=kit.problems.teddy.plot2.at.museum,G68=kit.problems.teddy.plot2,GB68=kit.naughty.goblin;
if(/came along with/.test(M68.seed[0]))add('68 the museum seed still brings Walter along','kit');if(!/to meet \{tThem\}\. \{helperName\}'s littlest cousin had come to visit/.test(M68.seed[0]))add('68 the museum seed does not place the cousin after the meeting (cluster B)','kit');
if(/being very gentle/.test(M68.search[1])||/being very gentle/.test(G68.search[1]))add('68 a teddy search still hopes the answer','kit');
if(/you followed it/.test(M68.helper[0])||/you followed it/.test(G68.helper[0]))add('68 a teddy deduction still ends in the echo','kit');
if(/everybody/.test(M68.meetGobbo))add('68 the museum meeting still bosses everybody (the crowd pass would name them)','kit');if(!/museum people/.test(M68.meetGobbo))add('68 the museum meeting does not boss the museum people','kit');
if(/\{Name\} climbed down and went over to the goblin/.test(M68.rideFlightGobbo))add('68 the flight still climbs down after flying down','kit');if(!/slid down from \{friend\}'s back/.test(M68.rideFlightGobbo))add('68 the flight lost its slide down from the friend\'s back','kit');
if(!/^In \{snug\}/.test(M68.solve[0])||!/^In \{snug\}/.test(G68.solve[0]))add('68 a teddy find does not open In the snug','kit');
if(/with Mr Buttons in a great big hug/.test(M68.solve[0]))add('68 the museum find still with-holds the hug instead of giving it','kit');if(!/she was giving Mr Buttons a great big hug/.test(M68.solve[0]))add('68 the museum find lost the given hug','kit');
if(/with Mr Buttons in a great big hug/.test(G68.solve[0]))add('68 the generic find still with-holds the hug instead of giving it','kit');if(!/she was giving Mr Buttons a great big hug/.test(G68.solve[0]))add('68 the generic find lost the given hug (Laurence, 22:18 addition)','kit');
if(/they were the very best of friends/.test(G68.solve[0])&&!/she and Mr Buttons were the very best of friends/.test(G68.solve[0]))add('68 the generic best of friends are not named (Laurence, 22:18 addition)','kit');
if(!/rubbed her eyes\. She saw \{Name\}/.test(M68.solve[0]))add('68 the cousin does not see the friends before her sorry','kit');
{const s68=M68.solve[0].split(/(?<=[.!?])\s+/);for(let i=1;i<s68.length;i++)if(/^And /.test(s68[i])&&/^And /.test(s68[i-1])){add('68 the confession (or its piece) opens two sentences in a row with And','kit');break}}
if(!/pointing at the teddy bear/.test(M68.solve[0]))add('68 the museum solve lost the pointing at the teddy bear','kit');
if(!/she and Mr Buttons were the very best of friends/.test(M68.solve[0]))add('68 the museum solve does not name the best of friends','kit');
if(!M68.naughtyByeInFarewell)add('68 the museum telling lost its farewell fold','kit');
if(!/can't find him/.test(String(((M68.feelSwap||[])[0]||[])[1]||'')))add('68 the museum telling lost its named worry (feelSwap)','kit');
if(!(kit.problems.teddy.notTeddy||[]).some(([a])=>/can't find him/.test(String(a))))add('68 the notTeddy swaps lost the worry pair (Ellie would fear for a "him")','kit');
if(/It must be lonely, shouting/.test(GB68.won[1]))add('68 the goblin kind speech still says lonely twice','kit');
if(/snug beds/.test(kit.person.bedMany)||/own snug bed/.test(kit.person.bed))add('68 the person bed line still says snug','kit')}
// V4.72 kit guards: the river telling's pieces carry Laurence's reader-pass lines themselves - the meeting seed ends at the meeting with no came-along; the start names the worry, the reeds and the drag line and asserts no borrowing; the search asks rather than announces, and its humming is louder; the helper's second variant is his replacement exchange (louder every time, a possibility, the quiet given its reason) and neither variant carries a retired line; the solve finds the hollow and carries the waking, the gentle claim and the carrying answer; the refrain's third appearance walks back to the jetty; the troll's winning is his asked-properly exchange; and the swap list owns the deduction's pronouns for Ellie.
{const R83=kit.problems.teddy.plot2.at.river;if(!R83)add('83 the river telling is missing from the kit','kit');else{
if(/came along with/.test(R83.seed[0]))add('83 the river seed still brings the Vole along','kit');if(!/to meet \{tThem\}\. \{helperName\}'s littlest cousin had come to visit/.test(R83.seed[0]))add('83 the river seed does not place the cousin after the meeting (cluster B)','kit');
if(!/safe place to hide him/.test(R83.start[0])||!/long reeds/.test(R83.start[0]))add('83 the river start lost the worry or the safe place','kit');if(!/smooth line/.test(R83.start[0]))add('83 the river start lost the drag line','kit');if(/Somebody has borrowed/.test(R83.start[0]))add('83 the river start asserts the borrowing','kit');
if(/singing Mr Buttons to sleep/.test(R83.search[0]))add('83 the river search announces the singing','kit');if(!/louder/.test(R83.search[1]))add('83 the river search humming is not louder','kit');
if(!/louder every time/.test(R83.helper[1])||!/It is possible someone is singing to Mr Buttons/.test(R83.helper[1])||!/Let's follow the humming a bit further/.test(R83.helper[1])||!/Let's be as quiet as possible in case it stops/.test(R83.helper[1]))add('83 the river helper lost Laurence replacement lines','kit');
if(/softer every time|doing his job|hold my breath/.test(R83.helper.join(' ')))add('83 a retired helper line is back in the river telling','kit');
if(!/found \{snug\}/.test(R83.solve[0]))add('83 the river solve does not find the hollow','kit');if(!/looked startled and hugged Mr Buttons even more tightly/.test(R83.solve[0]))add('83 the river solve lost the waking line','kit');if(!/Don't be scared/.test(R83.solve[0])||!/pulled him along/.test(R83.solve[0]))add('83 the river solve lost the gentle claim or the carrying answer','kit');
if(!/walked back to the jetty/.test(R83.refrain[2])||/tiptoed away/.test(R83.refrain[2]))add('83 the river refrain third appearance does not walk back to the jetty','kit');
if(!/only has one eye/.test(String(((R83.wonNaughty||[])[0]||[])[0]||''))||!/I would hate to lose my teddy bear/.test(String(((R83.wonNaughty||[])[0]||[])[1]||'')))add('83 the river telling lost Laurence troll exchange','kit');
if(!(kit.problems.teddy.notTeddy||[]).some(([a])=>/they have borrowed him/.test(String(a))))add('83 the notTeddy swaps lost the deduction pair (Ellie would be borrowed as a "him")','kit')}}
// V4.75 kit guards (class 86): the swap list owns every phrase about the lost one that the V4.75 Ellie audit found unowned (the generic helper's "sung to sleep with him" was the flagged one; the audit found eleven more in the same state). If a pair is ever lost, an Ellie story somewhere calls her "him" again - the suite must say so even on a run where no Ellie story happens to be drawn.
{const NT86=kit.problems.teddy.notTeddy||[];['sung to sleep with him','doing his job','He was a soft brown bear','puffed himself slowly back up','very pleased with himself','keep him quite safe','He was locked safely away',"He can't be gone",'But he was','safe place to hide him','listening might find him','our teddy bear'].forEach(ph=>{if(!NT86.some(([a])=>String(a).includes(ph)))add('86 the notTeddy swaps lost the pair for "'+ph+'" (an Ellie story would call the lost one him)','kit')})}
// V4.76 kit guards (class 87): the lullaby reader pass's lines, carried in the pieces themselves - the forest approach seems rather than grows, the train climbs out of the train at its stop and the forest's stop is its railway station, the third note hides, the muddle setback feeds on the party and not on {tEvery}, the lullaby carries its own refrain introduction and its named worry, and its helper beat ends clean.
{const F87=(kit.nearLines||{}).forest||{};if(/trees grew taller/.test(String(F87.ground||'')))add('87 the forest approach grows its trees','kit');if(!/seemed taller/.test(String(F87.ground||'')))add('87 the forest approach lost its seeming','kit');
if(!/climbed out of the train \{trainStop\}/.test(String(kit.transport.train.journey||'')))add('87 the train arrival does not climb out of the train at its stop','kit');
if(!/forest railway station/.test(String((kit.places.forest||{}).trainStop||'')))add('87 the forest has no railway station for the train','kit');
const L87=kit.problems.lullaby;if(/floating/.test(String(L87.search[0])))add('87 a lost note still floats in the search','kit');if(!/tucked beside \{spot3The\}/.test(String(L87.search[0])))add('87 the third note is not hiding','kit');
if(/\{tEvery\}/.test(String(L87.setback[1])))add('87 the muddle setback still feeds on everyone (the folk swap spends an unintroduced crowd)','kit');
if(!L87.refrainIntro)add('87 the lullaby has no introduction of its own for its refrain','kit');if(!(L87.feelSwap||[]).some(([a,b])=>/can't do it/.test(String(a))&&/can't find it/.test(String(b))))add('87 the lullaby worry does not name its object (feelSwap)','kit');
(L87.helper||[]).forEach(h=>{if(/said \{helper\}\."$/.test(String(h)))add('87 a lullaby helper still ends in the stray quote','kit')})}
// V4.52 kit guard (global pass M3): no kit piece opens two sentences in a row with "And", apart from the two exempt designs (the museum flight beat; the sleepy feelings close).
{const EX70=new Set(['kit.problems.teddy.plot2.at.museum.rideFlightGobbo','kit.feelings.end[1]']),seen70=new Set(),walk70=(o,path)=>{if(typeof o==='string'){if(seen70.has(o))return;seen70.add(o);if(EX70.has(path))return;const ss=String(o).split(/(?<=[.!?])["']?\s+/).filter(x=>x.trim());for(let i=1;i<ss.length;i++)if(/^["“]?And\b/.test(ss[i].trim())&&/^["“]?And\b/.test(ss[i-1].trim())){add('70 a kit piece opens two sentences in a row with And',path);break}}else if(Array.isArray(o))o.forEach((x,i)=>walk70(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk70(o[kk],path+'.'+kk))};walk70(kit,'kit')}
// 71: the global pass, M1 (V4.53 round 1, V4.54 round 2, V4.55 round 3) - Laurence's standing rule of thumb (confirmed 2026-12-07): sentences no longer than about 18 words, honest exceptions for refrains and lists that must breathe. Phase 1 counted 941 of 7,971 template sentences over 18 words, 432 over 22 and 111 over 30. Round 1 cleared the over-30 band, round 2 the 24-30 band, round 3 the 22-23 band: every sentence in those bands split at its own joints, every idea, fact and premise plant kept, every resulting sentence at 18 words or under by the token count, no refrain words and no closing lines touched. Two standing rules for any split came out of round 2's check failures: never break a phrase another class keys on (class 12's comet evidence marker), and never mint a bare "Everyone" subject where the original kept the cast unnamed (the crowd pass expands it into the cast, including anyone who has already left - classes 13/31). The guard is kit-side and uses the phase-1 method (distinct strings, tokens count as one word), with one honesty: a string is first split on {magic}, because that slot prints as its own paragraph, so a journey's two halves are judged as the sentences a listener hears. Eleven strings are exempt by design, and listed for Laurence: seven refrain carriers, whose length is the refrain itself (the bean song twice, the treasure map's words, the duckling's, the storm's, the elves' and the birthday refrains - the carrier clauses alone are short); the spider's "look", a verb-less description the engine sets inside a sentence of its own, which cannot be split without breaking its host; the Fairyland and Dinosaur gates' ways back, continuation fragments whose split would disturb the {keeperBye} expansion that lands inside them; and the fireworks ending's scene, whose first sentence is machinery - the engine's time-forwards rewrite (V3.55) and three place swaps key on its exact wording, colon and all, so it stands verbatim at 23 words. No other template sentence may run over 18 words. V4.58 (Laurence, 2026-12-08: these stories are for small children who might read them themselves - split them) cleared the whole 19-21 band, 396 sentences on the V4.57 tree, every one split at its own joints with every idea, fact and premise plant kept, and the guard line came down from 21 to 18. Three strings joined the exempt list at V4.58, and are listed for Laurence to confirm: the buttercup fairy's and the pirate's looks in kit.looks, verb-less picture-prompt descriptions of the spider's own class that never appear in story text, so there is no sentence in them to split; and the Bonfire Night intro sentence (kit.seasons.bonfire.intro[0], 20 words), which is machinery-keyed of the fireworks class - three kindSwap swaps key on its exact wording, comma and all - so it stands verbatim. With those three, fourteen strings are exempt.
// V4.100: the Fairyland and Dinosaur gates' ways back leave the exempt list - every gate's back is short sentences now, one idea to a sentence, with the keeper's goodbye after the arrival (class 148); thirteen strings are exempt.
// V4.83: the treasure map's words in Papa's voice (kit.problems.treasure.papaRefrain) join the exempt carriers below - the same refrain, read out by the grown-up instead of the hero; its carrier clauses alone are short, as the hero's own form's are. Fifteen strings are exempt.
{const EX71=new Set(['kit.problems.bean.refrain[1]','kit.problems.bean.refrain[2]','kit.problems.treasure.refrain[0]','kit.problems.treasure.papaRefrain','kit.problems.duckling.refrain[1]','kit.problems.storm.refrain[0]','kit.problems.elves.refrain[2]','kit.problems.birthday.plot2.refrain[1]','kit.endingsList.fireworks.scene','kit.startChars[2].look','kit.looks.buttercup','kit.looks.pirate','kit.seasons.bonfire.intro[0]']),seen71=new Set(),walk71=(o,path)=>{if(typeof o==='string'){if(seen71.has(o))return;seen71.add(o);if(EX71.has(path)||path.includes('.leadBack.'))return;String(o).split('{magic}').forEach(part=>{part.split(/(?<=[.!?])["']?\s+/).forEach(sent=>{const w=sent.replace(/\{[^}]*\}/g,'{T}').split(/\s+/).filter(Boolean).length;if(w>18)add('71 a kit sentence over 18 words ('+w+')',path+': '+sent.slice(0,60))})})}else if(Array.isArray(o))o.forEach((x,i)=>walk71(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk71(o[kk],path+'.'+kk))};walk71(kit,'kit')}
// V4.51 kit guards (global pass M4): the filler-timing phrase is out of the goblin's helps and the elf's skill, and the giant's helps ends at "a big help."
{if(/in no time at all/.test(kit.naughty.goblin.helps[0]))add('69 the goblin helps has its filler timing back','kit');if(/in no time at all/.test(kit.charTypes.elf.skill[0]))add('69 the elf skill has its filler timing back','kit');if(/big help in the end/.test(kit.naughty.giant.helps[0]))add('69 the giant helps is a big help in the end again','kit')}
// V4.57 kit guards: the river keeps both its ground lines - the train's own approach (Laurence's agreed words, his air sentence verbatim) and the shared line the other vehicles still draw.
{const RV73=(kit.nearLines||{}).river||{};if(!/The train was noisy/.test(String(RV73.groundTrain||''))||!/felt cool and fresh/.test(String(RV73.groundTrain||''))||!/journey would soon end/.test(String(RV73.groundTrain||'')))add('73 the river lost its train approach','kit');if(!/sound of running water came nearer/.test(String(RV73.ground||'')))add('73 the river ground line no longer serves the other vehicles','kit')}
// 74: V4.59 (Laurence's ruling, 2026-12-08) - the campaign's J2 closers: a feelings-arc overcome or a conflict mend may not narrate, after the beat has shown it, the lesson it has just enacted (a decided-that tail, a named "secret", a learned-something-important moral, a general rule in the narrator's voice). Laurence: leave the beats, but re-express the moral positively - a forward-looking picture of the good outcome. The extinct tails are guarded here, in the worries and conflicts data only (the patience theme's echo and acts carry some of the same words by their own design, and stand).
{const EX74=['decided that sharing was something','all that trying had really helped',"That's the secret.",'Being calm had helped much more than being cross','Some of the best things are worth waiting for','might try something new again','had learned something important','had found out something wonderful','a tidy room is much nicer to sleep in','because telling the truth is the bravest thing of all','felt even better than showing off','Friends always feel better after making up','Hard things feel much better when you do them together','And {he} was right.'],walk74=(o,path)=>{if(typeof o==='string'){EX74.forEach(ph=>{if(o.includes(ph))add('74 a restated moral tail is extinct (V4.59)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk74(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk74(o[kk],path+'.'+kk))};walk74(kit.worries,'kit.worries');walk74(kit.conflicts,'kit.conflicts')}
// 75: V4.60 kit guard - the museum telling carries its own refrain: the first appearance chanted, the second still framed by the searching, the third still the whispered tiptoe-away. (The plot's own refrain opens whispered - the generic telling's tiptoe manner, which stands there; its introduction is the song, which claims no volume, and the museum's bespoke "clear and strong" was the only manner claim of its species in the kit.)
{const M75=(kit.problems.teddy.plot2.at||{}).museum;if(!M75||!M75.refrain)add('75 the museum telling has no refrain of its own','kit');else{if(!/chanted/.test(M75.refrain[0])||/whispered/.test(M75.refrain[0]))add('75 the museum refrain opens whispered, not chanted','kit');if(!/continued searching, very softly/.test(M75.refrain[1]||''))add('75 the museum refrain lost its searching second appearance','kit');if(!/tiptoed away/.test(M75.refrain[2]||'')||!/whispered/.test(M75.refrain[2]||''))add('75 the museum refrain lost its whispered tiptoe-away','kit')}}
// 76: V4.61 (launch-gate round 1, 2026-12-08) - the verified classes of the first post-V4.60 random batches, fixed in the pieces. Extinct phrasings, guarded here: the duckling solve's broken simile ("flapping, like brakes"); the shadow solve's moving air against its own perfectly still evening (the lantern flickers and wobbles, and is set down safe and sheltered); the unanchored owl flourish on the detectives search style; the postbox's torn sack stated twice in two sentences; a helper's spade presupposed by the seed-shortening rewrite ("had brought a little spade" - she now holds one out); the den finish's raw place noun in the superlative ("the cosiest place in the whole of the river"); the recipe's blank page re-announced as a discovery on the return to the book, and its high jar teleported into the cake (it is now climbed for and brought down); the bell start's shaking narrated after the loss (the shake belongs to the polishing, before the putting-away); the jealous closer's attribution fragment ("{Name} said." before the speech); the lullaby's shy-note datum variant, which lacked the settle premise its solve names the snug from (it now says the note will only settle where everything sleeps); and the compass find spreading its cloth twice. The shrinkgiant find's motive contradiction (the heroine crediting the cake smell in the breath before the giant credits the music) is variant-shaped and stands as judgement, not a phrase guard.
{const EX76=['flapping, like brakes','Very determined owls','sack had torn. It tore','had brought a little spade','cosiest place in the whole of {place}','right at the back, was {step}'],walk76=(o,path)=>{if(typeof o==='string'){EX76.forEach(ph=>{if(o.includes(ph))add('76 a launch-gate extinct phrase is back (V4.61)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk76(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk76(o[kk],path+'.'+kk))};walk76(kit,'kit')}
{const SH76=JSON.stringify(kit.problems.shadow||{});['flickered in a draught','flickered in the breeze','out of the draught','out of the breeze'].forEach(ph=>{if(SH76.includes(ph))add('76 the shadow solve moves air in a still evening (V4.61)','kit.problems.shadow: '+ph)});const BE76=JSON.stringify((kit.problems.bell||{}).start||[]);if(/could find where it had been put\. The grown-ups said it did not matter\. When they shook it/.test(BE76))add('76 the bell start shakes the bell after losing it (V4.61)','kit.problems.bell.start');const LU76=[];const walkL=(o)=>{if(typeof o==='string')LU76.push(o);else if(Array.isArray(o))o.forEach(walkL);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkL(o[kk]))};walkL(kit.problems.lullaby||{});LU76.forEach(t=>{if(/shyest thing alive/.test(t)&&!/settle/.test(t))add('76 a lullaby datum names the shy note without the settle premise (V4.61)','kit.problems.lullaby')});const RE76=[];const walkR=(o)=>{if(typeof o==='string')RE76.push(o);else if(Array.isArray(o))o.forEach(walkR);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkR(o[kk]))};walkR(kit.problems.recipe||{});RE76.forEach(t=>{if(/dusty and patient/.test(t)&&!/brought the little jar down/.test(t))add('76 the recipe jar is at the high place but never fetched (V4.61)','kit.problems.recipe')});const CO76=[];const walkC=(o)=>{if(typeof o==='string')CO76.push(o);else if(Array.isArray(o))o.forEach(walkC);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkC(o[kk]))};walkC(kit.problems.compass||{});CO76.forEach(t=>{if(/spread out like a table/.test(t)&&/So they spread the cloth/.test(t))add('76 the compass find spreads its cloth twice (V4.61)','kit.problems.compass')});const WO76=[];const walkW=(o)=>{if(typeof o==='string')WO76.push(o);else if(Array.isArray(o))o.forEach(walkW);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkW(o[kk]))};walkW(kit.worries||{});WO76.forEach(t=>{if(/said\. "I felt jealous/.test(t))add('76 the jealous closer attribution is a fragment again (V4.61)','kit.worries')})}
// 77: V4.62 (launch-gate round 2, 2026-12-08) - the verified classes of the second post-V4.60 random batches. Extinct phrasings guarded here: the seed rewrite's held-out spade (the fetch form now, as with the jar, class 43); the bell helperFound's hedgehog prickles on any helper ("prickled all over", "one old lot of prickles" - the sensing is species-neutral now); the bell solve's raw place noun ("Below, in the beach" - it uses {inPlace} now); trick's pond-ducks anecdote in any place; the comet vanishing by hiccup after a sneeze; the compass search style "the way compasses do"; the trace-shaped powerSteps (clockwork's one zigzag track, compass's one jammy paw print - in the powerStep string and in the sweep's hardcoded empty-place line - and shrinkgiant's one enormous footprint: all three are continuing phenomena now, V4.26); the snug-spot pass's corruption signature inside a helper intro ("ran a quiet little corner" - the pass now touches search paragraphs only); and the postbox solve variant's treetop mixed with the damp grass. Guarded positively: both lullaby datum variants name {snug} as the cosiest place in {place} (the helper's local knowledge; the child's line is the application); alien and trick carry powerSteps (the ship's blinking light; Bertram's shadow) so friend and power pieces point at a continuing phenomenon instead of the adventure's step or solve resource; both alien starts establish the waiting mummy the solve's ending pays off; and the teddy rest start closes the hero's eyes for a moment, so the loss has its gap. The sharing-order pass (class X) is text-anchored in app_main and stands as judgement, verified by draws, like round 1's shrinkgiant motive; France's crowd phrase ("the people in the town") lives in app_main's table and likewise stands as judgement.
{const EX77=['held out a little spade','prickled all over','lot of prickles','Below, in the beach','puffed himself up at the ducks','hiccupped itself somewhere else','the way compasses do','one tiny zigzag track, printed in the dust','one jammy paw print, pressed into the earth','Nothing there but the empty place, and one jammy paw print','one enormous footprint, as long as a boat','ran a quiet little corner','It stood up out of the damp grass'],walk77=(o,path)=>{if(typeof o==='string'){EX77.forEach(ph=>{if(o.includes(ph))add('77 a launch-gate round-2 extinct phrase is back (V4.62)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk77(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk77(o[kk],path+'.'+kk))};walk77(kit,'kit')}
{const LU77=(kit.problems.lullaby||{}).helper||[];LU77.forEach(t=>{if(!/heard (the last note|it) go/.test(t)||!/heading back the way we came/.test(t)||!/That is the cosiest place/.test(t)||!/\{snugShort(Cap)?\}/.test(t))add('77 a lullaby datum does not give the principle for the child to name the snug','kit.problems.lullaby.helper')});if(!/blinking on and off/.test(String((kit.problems.alien||{}).powerStep||'')))add('77 alien lost its blinking-light powerStep (V4.62)','kit.problems.alien');/* V4.111: the trick shadow powerStep is killed with the chosen-power machinery's last trick remnant - the shadow stands in the refrain introduction, beside the click; class 159 guards the killed variants */const TE77=[];const walkTe=(o)=>{if(typeof o==='string')TE77.push(o);else if(Array.isArray(o))o.forEach(walkTe);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkTe(o[kk]))};walkTe((kit.problems.teddy||{}).start||[]);TE77.forEach(t=>{if(/sat down to rest, with Mr Buttons/.test(t)&&!/closed \{his\} eyes/.test(t))add('77 the teddy rest start lost its closed-eyes gap (V4.62)','kit.problems.teddy.start')});((kit.problems.alien||{}).start||[]).forEach(t=>{if(/spaceship/.test(t)&&!/mummy will be waiting/.test(t))add('77 an alien start does not establish the waiting mummy (V4.62)','kit.problems.alien.start')})}
// 78: V4.63 (launch-gate round 3, 2026-12-08) - the verified classes of the V4.62 batches. Extinct phrasings guarded here: the trust overcome's unmade promise ("had promised to help", and its end line "A promise kept" - the button variant, which makes its promise on the page, keeps it); the bell datum's completed finding in V4.62's own wording ("That is how we found it" - it now looks forward: "we shall find it"); the compass leaning test's wrong object ("is a jar", "The jar was close then" - the lean is the hamper's); the comet start's located silence ("embarrassed silence, from behind" a spot the search then passed); the shrinkgiant greeting's misdescribed trail ("tiptoe prints, all the way" - the trail began enormous); the teddy start's second introduction of Mr Buttons ("a soft brown bear with one button eye" after the carrier line's description); and the storm passage's "holding hands" for a party that may include a dog and a bat. Guarded positively: the unkind wobble's mishap variant names the mishap (the same place looked in three times). The three ordering passes (the "still thinking" recall to the wind-down, the telling after the journey home, clockwork's ring hypothesis before its conclusion) and the moon's earthrise are text-anchored in app_main and stand as judgement, verified by draws, like classes X and 77's France.
{const EX78=['had promised to help','A promise kept','That is how we found it','The jar was close then','a soft brown bear with one button eye','holding hands so that nobody got lost','tiptoe prints, all the way','embarrassed silence, from behind'],walk78=(o,path)=>{if(typeof o==='string'){EX78.forEach(ph=>{if(o.includes(ph))add('78 a launch-gate round-3 extinct phrase is back (V4.63)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk78(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk78(o[kk],path+'.'+kk))};walk78(kit,'kit')}
{const WO78=[];const walkWo=(o)=>{if(typeof o==='string')WO78.push(o);else if(Array.isArray(o))o.forEach(walkWo);else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walkWo(o[kk]))};walkWo(kit.worries||{});WO78.forEach(t=>{if(/got something a little bit wrong/.test(t)&&!/three times/.test(t))add('78 the unkind wobble does not show its mishap (V4.63)','kit.worries')})}
// 79: V4.65 (launch-gate round 4, 2026-12-08) - the lg4 residue classes, kit-side. Extinct: the grown-up intro's hard-coded plural (AV); the unkind overcome's second spending of the generous theme's superlative (AW2 - the generous moments keep "the biggest smile of the day", the overcome now grins from ear to ear); the carpet home's hard-coded "them" (AX - both sentences spend {tThem}); the alien telling's first-star claim in all five places it stood (BA - a star is shining, there's a star, the star dropped a sparkle, a bright star above the spot: the mechanism is starlight, not firstness, and a flying journey may already have filled the sky with twinkling stars); the upsidedown solve's hard-coded bridge (BB - it now spends the place's own {bridge}, crossed the right way, as the compare piece has it crossing the wrong way; the spot machinery half of BB is in app_main, the V2.13 snug-clash sort extended to upsidedown); the shadow line-up naming the lamp-lighter's shadow in the normal line (BC - his is the exception; the line now opens on one of the shadows); Japan's pagoda as its high (BD - a described sight no junior telling introduces; the cherry tree is Japan's furniture, in its spots, storm and wander); and the postbox setback's two assertions (BE - where the box was put down, and that nothing had fallen out: Spike's letter and the climbing-frame solve disprove both; the setback now ends not knowing).
{const EX79=['loved them too','smiled the biggest smile','carried them under a sky','The bridge was on the right side',"The lamp-lighter's shadow stretched towards",'put down where the trail stopped','Nothing had fallen out'],walk79=(o,path)=>{if(typeof o==='string'){EX79.forEach(ph=>{if(o.includes(ph))add('79 a launch-gate round-4 extinct phrase is back (V4.65)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk79(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk79(o[kk],path+'.'+kk))};walk79(kit,'kit')}
{const AL79=JSON.stringify(kit.problems.alien||{});['first star is out','First star is out','first star of the evening'].forEach(ph=>{if(AL79.includes(ph))add('79 the alien telling claims the first star again (BA)','kit.problems.alien: '+ph)});if(!/a bright star, twinkling just above/.test(AL79))add('79 the alien step lost its bright star (BA)','kit.problems.alien')}
{if(/pagoda/.test(String((kit.places.japan||{}).high||''))||/pagoda/.test(String((kit.places.japan||{}).highShort||'')))add('79 Japan climbs its unintroduced pagoda again (BD)','kit.places.japan')}
// 80: V4.66 kit guards (launch-gate round 5) - the extinct phrasings of classes BF-BW may not return to the pieces, and the positive shapes stand: the bell strong beat names the cart at the lift; the going-home farewell spends {NameAll}; both teddy rest-starts and the notTeddy swap spend {leadPoss}; the pony's ride lands the hero back on the ground.
{const EX80=['had no light, only courage','called "Me!" back at','away from that corner','They all turned at once','When they shook it, it made no sound at all','sat down where the tracks crossed thickest','{his} soft old teddy','The fish were in the sea.','everybody else wanted to stop','in a perfect, useless circle','path ran from the first drawing to the last',"tucked it round everyone's shoulders",'made all the difference, and soon everyone was helping each other','everyone knew just what to say'],walk80=(o,path)=>{if(typeof o==='string'){EX80.forEach(ph=>{if(o.includes(ph))add('80 a launch-gate round-5 extinct phrase is back (V4.66)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk80(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk80(o[kk],path+'.'+kk))};walk80(kit,'kit')}
{if(!/lifted the cart/.test(String((kit.problems.bell||{}).strong||'')))add('80 the bell strong beat does not name the cart at the lift (BW)','kit.problems.bell')}
{if(!/\{NameAll\} said goodbye/.test(String((kit.goingHome||[])[0]||'')))add('80 the going-home farewell does not spend the heroes list (BU)','kit.goingHome')}
{if(!/\{leadPoss\} soft old teddy/.test(String(((kit.problems.teddy||{}).start||[])[1]||'')||''))add('80 the plot-1 rest-start lost its named carrier (BS)','kit.problems.teddy')}
{if(!/\{leadPoss\} soft old teddy/.test(String((((kit.problems.teddy||{}).plot2||{}).premise||''))))add('80 the plot-2 premise lost its named carrier (BS, cluster B: the description stands once, in the premise)','kit.problems.teddy.plot2')}
{if(!/slid down from \{fhis\} back/.test(String(((kit.friends.pony||{}).skill||[])[0]||'')))add('80 the pony ride lost its landing (BJ)','kit.friends.pony')}
// 81: V4.67 kit guards (launch-gate round 6) - the extinct phrasings of classes BX-CN may not return to the pieces, and the positive shapes stand: the alien's Witch Land telling keeps its cloud-gap star in helper, solve and step, and its non-storm form is untouched; the shrinkgiant measurement keeps its fading heel marks; the recipe starts name the snug as the cosiest place; staircase, compass and recipe declare the smell sense.
{const EX81=['never once thought to ask where it would choose','I never thought to look where it would choose to be','could see the meeting-place','rolled off the cart','like a bar of soap','I passed her a while ago','Everyone held hands','smaller answer lived in {snug}','cosiest place in {place}'],walk81=(o,path)=>{if(typeof o==='string'){EX81.forEach(ph=>{if(o.includes(ph))add('81 a launch-gate round-6 extinct phrase is back (V4.67)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk81(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk81(o[kk],path+'.'+kk))};walk81(kit,'kit')}
{const AL81=(kit.problems.alien||{}),W81=((AL81.at||{}).witchland||{});if(!W81.helper)add('81 alien lost its Witch Land telling (BX)','kit.problems.alien');else{if(!/opened, just a crack/.test(W81.helper[0]))add('81 the Witch Land helper variants lost the cloud gap (BX)','kit.problems.alien.at.witchland');if(!/Through the gap in the clouds/.test(JSON.stringify(W81.solve||[])))add('81 the Witch Land solve lost the cloud gap (BX)','kit.problems.alien.at.witchland');if(!/gap in the clouds/.test(String(W81.step||'')))add('81 the Witch Land step lost the cloud gap (BX)','kit.problems.alien.at.witchland')}if(!/keep turning to that star/.test((AL81.helper||[])[0]||''))add('81 the non-storm alien helper form lost the antennae datum (V4.113)','kit.problems.alien')}
{const SG81=JSON.stringify((kit.problems.shrinkgiant||{}).search||[]);if(!/heel marks were fading/.test(SG81))add('81 the shrinkgiant measurement lost its fading heel marks (CA)','kit.problems.shrinkgiant')}
{((kit.problems.recipe||{}).start||[]).forEach(t=>{if(!/was the cosiest place \{inPlace\}/.test(t))add('81 a recipe start does not name the snug as the cosiest place (CH)','kit.problems.recipe.start')})}
{['staircase','compass','recipe'].forEach(a81=>{if((kit.problems[a81]||{}).stepSense!=='smell')add('81 a smell adventure lost its smell sense (CC)','kit.problems.'+a81)})}
// 82: V4.68 kit guards (the V4.67 comparison's verified classes) - the extinct phrasings may not return to the pieces, and the positive shapes stand: the cocoa blows before it sips; the staircase solve never sets off for home; the shadow blanket is fetched before it is flung; the shadow line-up checks one by one; the shadow powerStep notices the lean, not a second discovery; the shadow start has no tea in it; the zoo lion's roar is Papa's own, with no slimmer gloss; the teddy helper variant is two paragraphs.
{const EX82=['sipped it slowly, slowly. They blew on it first','Everybody started for home','{Name} flung a big blanket','every shadow there stretched','stretched the same way, except one','something dancing at the edge of the light','Just after tea, there was whispered and worrying news','The roar was the loudest of all'],walk82=(o,path)=>{if(typeof o==='string'){EX82.forEach(ph=>{if(o.includes(ph))add('82 a V4.68 extinct phrase is back',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk82(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk82(o[kk],path+'.'+kk))};walk82(kit,'kit')}
{if(!/They blew on it first, and sipped it slowly/.test(JSON.stringify(kit)))add('82 the cocoa beat lost its blow-before-sip order','kit')}
{if(String((kit.problems.shadow||{}).powerStep||'')!=='the runaway shadow, leaning over as if it were pointing')add('82 the shadow powerStep is not the leaning shadow','kit.problems.shadow')}
{if(!/came back with a big blanket/.test(JSON.stringify((kit.problems.shadow||{}).setback||[])))add('82 the shadow blanket is not fetched before it is flung','kit.problems.shadow.setback')}
{if(!/checked them one by one/.test(JSON.stringify((kit.problems.shadow||{}).search||[])))add('82 the shadow line-up does not check one by one','kit.problems.shadow.search')}
{if(!/\{[Pp]apaHis\} roar was the loudest of all/.test(JSON.stringify(kit)))add('82 the zoo lion roar lost its owner','kit')}   // V4.84: the piece opens on the roar now, so the owner token stands sentence-initial ({PapaHis})
{if(!Array.isArray((((kit.problems.teddy||{}).helper||[])[0])))add('82 the teddy helper variant is not two paragraphs','kit.problems.teddy.helper')}
// 103 kit-side (V4.84): the joke's shapes may not return to the pieces - the whole kit is walked, not only the transformation beats, so no new piece may carry it either. (The toyshop's toy spinning tops stand; the shape guarded is the joke's own "big, round spinning top".) The no-joke Papa variants are gone with the switch that chose them.
{const EX103=['a bit fat','slimmer than before','tight around the middle','big, round spinning top','bounce the biggest of all','was always a hero'],walk103=(o,path)=>{if(typeof o==='string'){EX103.forEach(ph=>{if(o.includes(ph))add('103 the retired bit fat joke is back in the pieces (V4.84)',path+': '+ph)})}else if(Array.isArray(o))o.forEach((x,i)=>walk103(x,path+'['+i+']'));else if(o&&typeof o==='object')Object.keys(o).forEach(kk=>walk103(o[kk],path+'.'+kk))};walk103(kit,'kit')}
{if(kit.papaCameNoJoke||kit.papaThereNoJoke)add('103 a no-joke Papa variant is back (the joke switch is retired)','kit')}
// 148 kit-side (V4.100): every one of the thirty gates carries a back in short pieces and an arrive sentence, no {keeperBye} stands anywhere in the kit, the shared gate-home form keeps its order, and no back or arrive sentence runs over 18 words by the token count.
{const G148=kit.gates||{};if(Object.keys(G148).length!==30)add('148 the gates do not number thirty','kit.gates');Object.entries(G148).forEach(([gk148,g148])=>{if(!g148.back||!g148.arrive)add('148 a gate lacks its back or its arrive','kit.gates.'+gk148);[g148.back||'',g148.arrive||''].forEach(t148=>t148.split(/(?<=[.!?])\s+/).forEach(x148=>{const w148=x148.replace(/\{[^}]*\}/g,'{T}').split(/\s+/).filter(Boolean).length;if(w148>18)add('148 a gate back/arrive sentence over 18 words ('+w148+')','kit.gates.'+gk148+': '+x148.slice(0,60))}))});if(JSON.stringify(kit).includes('{keeperBye}'))add('148 the old {keeperBye} stands in the kit','kit');const gh148=String((kit.gateText||{}).home||''),ord148=['set off.','{teddyHome}','{gateBack}','{changeBack}','{gateArrive}','{keeperHomeBye}'].map(x=>gh148.indexOf(x));if(ord148.some(x=>x<0)||ord148.some((x,i)=>i&&x<ord148[i-1]))add('148 the shared gate-home form is out of order','kit.gateText.home')}
// 149 kit-side (V4.101): every den place carries a lead-back route for the Secret Way and for any other way home; the guide teaches the building song (Laurence's ruling, verdict closed); and the set-off forms elsewhere are cut into pieces - the going-home pieces, the train and rocket homes and the soft train homes carry no boarding-and-journey in one long sentence.
{const D149=kit.problems.den||{},LB149=D149.leadBack||{};((kit.adventurePlaces||{}).den||[]).forEach(pl149=>{const r149=LB149[pl149];if(!r149||!r149.secret||!r149.other)add('149 a den place has no lead-back route','kit.problems.den.leadBack.'+pl149);else[r149.secret,r149.other].forEach(x149=>{if(x149.split(/\s+/).filter(Boolean).length>11)add('149 a lead-back route runs long','kit.problems.den.leadBack.'+pl149+': '+x149)})});
if(!/\{helper\} had a little song for making a den, and \{hshe\} taught it to/.test(String(D149.refrainIntro||'')))add('149 the den song is not taught by the guide','kit.problems.den.refrainIntro');
const GH149=(kit.goingHome||[]).join(' ');if(/said goodbye to \{helper\}, and set off|said \{Name\}, and \{tThey\} went slowly home/.test(GH149))add('149 a going-home set-off still stands in one long sentence','kit.goingHome');
const TH149=String(((kit.transport||{}).train||{}).home||''),RH149=String(((kit.transport||{}).rocket||{}).home||'');if(/climbed back aboard the steam train, and chugged home/.test(TH149)||/zoomed, and landed softly/.test(RH149))add('149 a transport home still boards and journeys in one sentence','kit.transport');
['treasure','lullaby'].forEach(pr149=>{const sh149=String((((kit.problems[pr149]||{}).softHome||{}).train)||'');if(/climbed into the steam train, and chugged home/.test(sh149))add('149 a soft train home still boards and journeys in one sentence','kit.problems.'+pr149+'.softHome')})}
{const D153=kit.problems.duckling||{};if(!D153.deafTour||!D153.deafTour.river||!D153.deafTour.park)add('153 the deaf tour stops are missing','kit.problems.duckling.deafTour');else['river','park'].forEach(pl153=>{const st153=D153.deafTour[pl153].stops||[];if(st153.length!==4)add('153 a deaf tour does not carry four stops','kit.problems.duckling.deafTour.'+pl153);st153.forEach(x153=>{if(!x153[0]||!x153[1]||!x153[2]||!x153[3])add('153 a deaf tour stop lacks its wrong name, correction, picture or summary clause','kit.problems.duckling.deafTour.'+pl153)})});
if((kit.mishearNames||{}).frankie!=='Hankie')add('153 Frankie does not mishear as Hankie (Laurence spelling)','kit.mishearNames');
if(!/\{duckYours\}/.test(String((D153.helperDeaf||[])[0]||'')))add('153 the deaf datum carries no wrong-name address','kit.problems.duckling.helperDeaf');
if(!/\{duckListen\}/.test(String(D153.worryHelper||'')))add('153 the reassurance carries no wrong-name address','kit.problems.duckling.worryHelper')}
{const J151=JSON.stringify(kit);if(/smelled cool and green/.test(J151))add('151 the smell of green is back in the pieces','kit');if(/came along with \{tThem\}/.test(J151))add('151 a bare seed join is back in the pieces','kit');if(/That's it exactly/.test(J151))add('151 the helper exact-confirmation is back in the pieces','kit');const D151=kit.problems.duckling||{};if(!D151.tourByPlace||!D151.hideByPlace||!D151.worryPapa)add('151 the duckling tour/hiding/worry pieces are missing','kit.problems.duckling')}
// 156: V4.108 backup folder - the machinery stands: folder choice, verified copies, repair by bracket ID, lapse banner, and the V3.24 class fixes (soft render, keep typed text). Story text itself is untouched by this build; the other classes prove it.
{if(typeof bkChooseFolder!=='function'||typeof bkCopyPending!=='function'||typeof bkRepairGo!=='function'||typeof bkBannerHtml!=='function'||typeof bkSoftRender!=='function'||typeof lgKeepForms!=='function')add('156 backup-folder machinery missing','bk');
 if(typeof BK_SUBS==='undefined'||BK_SUBS.join(',')!=='Recordings,Stories,Settings,Log')add('156 backup subfolders changed','BK_SUBS');
 if(typeof BK_SUPPORT==='undefined'||BK_SUPPORT!=='support.fairystory@gmail.com')add('156 log support address changed','BK_SUPPORT')}
// 157: V4.109 record pair - "Stop for now" stands beside the Record button in the same row (Laurence missed it below, 2026-12-11), and the finished form takes the same seat.
{const rh=String(recordHtml);const bi=rh.indexOf('recbig'),si=rh.indexOf('recstop'),ri=rh.indexOf('recrow');
 if(!(bi>=0&&si>bi&&ri>si))add('157 stop-for-now not beside the record button','recordHtml');
 if(!/recstop fin/.test(rh)||!/Stop for now/.test(rh))add('157 record pair words changed','recordHtml')}
// 158: V4.110 PIN seats (Laurence's ruling, 2026-12-11) - the PIN stops a child sending things off the phone, so choosing the backup folder and sending the log keep it, while Allow (waiting copies through) and Repair (only puts things back) carry none. Allow with no folder yet must route to the PIN'd first choice, never straight to the picker.
{if(/requirePin/.test(String(bkAllowAsk))||/requirePin/.test(String(bkRepairAsk)))add('158 Allow or Repair asks for the PIN again','bk');
 if(!/requirePin/.test(String(bkChooseAsk))||!/requirePin/.test(String(bkSendLogAsk)))add('158 choose-folder or send-log lost its PIN','bk');
 if(/bkChooseFolder/.test(String(bkAllowAsk))||/bkChooseFolder/.test(String(bkAllow)))add('158 Allow reaches the folder picker without the PIN','bk')}
// 159 kit-side (V4.111): every trick place carries a tour, a destination arrival and a lead-back route; one proven solve per trait; the inferior path start, counting solve without a counting trait, stone solve and shadow step are killed.
{const Q159=kit.problems.trick||{};((kit.adventurePlaces||{}).trick||[]).forEach(pl159=>{if(!(Q159.tourByPlace||{})[pl159])add('159 a trick place has no tour','kit.problems.trick.tourByPlace.'+pl159);if(!(Q159.destByPlace||{})[pl159])add('159 a trick place has no destination arrival','kit.problems.trick.destByPlace.'+pl159);const r159=(Q159.leadBack||{})[pl159];if(!r159||!r159.secret||!r159.other)add('159 a trick place has no lead-back route','kit.problems.trick.leadBack.'+pl159)});
if((Q159.start||[]).length!==1)add('159 the trick does not carry one proven start','kit.problems.trick.start');
if((Q159.solve||[]).length!==1||((Q159.withNaughty||{}).solve||[]).length!==1)add('159 the trick does not carry one solve per trait','kit.problems.trick.solve');
if(Q159.solveByStep||Q159.powerStep||Q159.cleverUse)add('159 a killed trick variant stands in the kit','kit.problems.trick')}
// 161 kit-side (V4.113): every alien place carries a tour and a lead-back route; one proven start and solve; the found-sitting start and the jar-arrival helper variants are killed.
{const Q161=kit.problems.alien||{};((kit.adventurePlaces||{}).alien||[]).forEach(pl161=>{if(!(Q161.tourByPlace||{})[pl161])add('161 an alien place has no tour','kit.problems.alien.tourByPlace.'+pl161);const r161=(Q161.leadBack||{})[pl161];if(!r161||!r161.secret||!r161.other)add('161 an alien place has no lead-back route','kit.problems.alien.leadBack.'+pl161)});
if((Q161.start||[]).length!==1)add('161 the alien does not carry one proven start','kit.problems.alien.start');
if((Q161.solve||[]).length!==1)add('161 the alien does not carry one proven solve','kit.problems.alien.solve');
if((Q161.helper||[]).length!==1)add('161 the alien does not carry one datum helper','kit.problems.alien.helper')}
// 162 kit-side (V4.114): the alien pieces carry the bridge, the refrain introduction and Laurence's close pools; the killed forms stay killed in the kit.
{const Q162=kit.problems.alien||{};
if(!Q162.signBridge||!/\{alienCarry\}/.test(Q162.signBridge))add('162 the alien signpost bridge is missing','kit.problems.alien.signBridge');
if(!Q162.refrain2Intro)add('162 the alien second-refrain introduction is missing','kit.problems.alien.refrain2Intro');
if(!(Q162.endingsPool||[]).length||!(Q162.goodnightPool||[]).length)add('162 the alien close pools are missing','kit.problems.alien.endingsPool');
if(!/quick as a wink/.test((Q162.refrain||[])[2]||''))add('162 the alien third refrain does not rhyme in the kit','kit.problems.alien.refrain');
const J162=JSON.stringify(Q162);if(/keep mending together|beneath the moon/.test(J162))add('162 a killed alien form stands in the kit','kit.problems.alien');
if(!Q162.eveningTrip)add('162 the alien evening-trip clock flag is missing','kit.problems.alien.eveningTrip')}
// 168 kit-side (alien corners): the fitted signpost arms, ride, ending scenes and garden close pools stand in the kit; the killed forms stay killed.
{const Q165=kit.problems.alien||{};
((kit.adventurePlaces||{}).alien||[]).forEach(pl165=>{if(pl165!=='faraway'&&!(Q165.signTonightByPlace||{})[pl165])add('168 an alien place has no fitted signpost arm','kit.problems.alien.signTonightByPlace.'+pl165)});
if(!/Pling climbed on/.test(Q165.rideFlight||'')||!/spaceship/.test(Q165.rideFlight||''))add('168 the alien ride does not carry Pling and her ship','kit.problems.alien.rideFlight');
['party','dance','gifts','picnic','fireworks','singsong','promise'].forEach(e165=>{if(!(Q165.endingScenes||{})[e165])add('168 an alien ending has no fitted scene','kit.problems.alien.endingScenes.'+e165)});
if(!(Q165.endingsPoolHome||[]).length||!(Q165.goodnightPoolHome||[]).length)add('168 the alien garden close pools are missing','kit.problems.alien.endingsPoolHome');
const J165=JSON.stringify(Q165);if(/button was lost too|crumpled piece of paper/.test(J165))add('168 a killed alien form stands in the kit','kit.problems.alien')}
// 163 kit-side (V4.115/V4.116): Bertram's pieces carry the pantomime tokens, the twirl fall and the encore; the chosen-baddy pieces carry none of it, and the balloon solve stays killed.
{const Q163=kit.problems.trick||{},base163=JSON.stringify([Q163.search,Q163.solve]),naughty163=JSON.stringify([(Q163.withNaughty||{}).search,(Q163.withNaughty||{}).solve]);
if(!/\{trickPanto\}/.test(base163)||!/\{trickWater\}/.test(base163)||!/\{trickBehind\}/.test(base163)||!/covered in \{trickWeed\}/.test(base163)||!/And you clapped!/.test(base163)||!/hung out of his mouth/.test(base163)||!/\{trickEncore\}/.test(base163))add('163 Bertram\'s pantomime pieces are missing','kit.problems.trick');
if(/trickPanto|trickBehind|trickEncore|trickWeed|covered in (weed|custard)|give us a twirl|And you clapped|hung out of his mouth/.test(naughty163))add('163 the pantomime stands in the chosen-baddy pieces','kit.problems.trick.withNaughty');
if(/puff as big as a balloon|round as a balloon/.test(base163))add('163 the killed balloon solve stands in the kit','kit.problems.trick')}
// 167 kit-side (Cluster D): one proven den start at the signpost site, no alone duplicate, no late papa holding moment, no helper tag, pieces not sticks; the trick start carries the only-way and {inPlace} boast, and the counting solve hears the count finish.
{const QD165=kit.problems.den||{},QT165=kit.problems.trick||{};
if((QD165.start||[]).length!==1)add('167 the den does not carry one proven start','kit.problems.den.start');
if(QD165.alone||QD165.papa||(QD165.at&&QD165.at.forest&&(QD165.at.forest.alone||QD165.at.forest.papa)))add('167 a killed den duplicate or late holding moment stands in the kit','kit.problems.den');
if(!QD165.noHelperTag)add('167 the den helper tag stands down flag is missing','kit.problems.den.noHelperTag');
if(!/pieces/.test(QD165.step||''))add('167 the den step announces sticks at every place','kit.problems.den.step');
const trickStart165=JSON.stringify(QT165.start||[]),count165=JSON.stringify((QT165.withNaughty||{}).solve||[]);
if(!/\{trickOnlyWay\}/.test(trickStart165)||!/cleverest toad \{inPlace\}/.test(trickStart165))add('167 the trick start lost the only-way or the {inPlace} boast','kit.problems.trick.start');
if(!/Four\.\.\. five\.\.\. six/.test(count165)||!/one hundred/.test(count165))add('167 the counting solve does not hear the count finish','kit.problems.trick.withNaughty.solve')}
{ // 164: V4.117/V4.118 - a grown-up may carry their own magic kind on their person record (Laurence's direction for Gina, suspected of being a witch). The general rule stands: no kind recorded, she is a Fairy and he is a Wizard. Introduction, whispered ending and hat letter read the one fitting.
const g164=S.children.find(c=>c.along&&c.adult),keep164=g164?{name:g164.name,pron:g164.pron,magic:g164.magic}:null,keepP164={name:S.papa&&S.papa.name,pron:S.papa&&S.papa.pron,magic:S.papa&&S.papa.magic};
const set164=(name,pron,magic)=>{if(g164){g164.name=name;g164.pron=pron;g164.magic=magic}S.papa=Object.assign({},S.papa,{name,pron,magic})};
try{set164('Gina','she','witch');const s164=buildStory({heroes:['kid:k1','kid:k2'],papa:true,friend:null,problem:'trick',place:'river',transport:'bike',ending:'sleep',naughty:null}),T164=s164.paras.join(' ');
if(!/Gina was the grown-up who lived with/.test(T164)||!/always there to look after them/.test(T164)||!/Some people thought that she might be a witch\. She would not say, but magic seemed to follow her\./.test(T164))add('164 the witch introduction does not stand','gina');
if(!/Gina clicked her fingers\./.test(T164))add('164 the click is not Gina\'s','gina');
if(!/"I think he thinks he is pantomime," said Gina\./.test(T164))add('164 Gina does not name the pantomime','gina');
if(!/Perhaps it came from a witch," she whispered\./.test(T164)||!/Goodnight[^.]*\.$/.test(s164.paras[s164.paras.length-1].trim()))add('164 the witch whisper or the goodnight last does not stand','gina');
if(/used to be a (Fairy|Wizard)|Perhaps it came from a (fairy|wizard)/.test(T164))add('164 the general rule overrode the recorded kind','gina');
set164('Mama','she','');const s164b=buildStory({heroes:['kid:k1','kid:k2'],papa:true,friend:null,problem:'trick',place:'river',transport:'bike',ending:'sleep',naughty:null}),T164b=s164b.paras.join(' ');
if(!/Some people thought that she might be a Fairy\./.test(T164b)||/\bMama\b/.test(T164b)||!/Perhaps it came from a fairy," she whispered\./.test(T164b))add('164 the general fairy rule does not stand with no kind recorded','mum');
// V4.118: the World picker itself - grown-ups only, every choice drawn, "As usual" clears back to the general rule, and the kind rides in the settings snapshot Repair reads.
const keepChildren164=JSON.stringify(S.children),keepOpen164=openPerson,keepPart164=openPart;
try{S.children.forEach(c=>{c.along=false});const adult164={id:'magic164',name:'Gina',pron:'she',age:'adult',adult:true,along:true,pet:{name:'',kind:'puppy',pron:'he'},limit:0,powers:[],friends:[],pics:[]};S.children.push(adult164);openPerson=adult164.id;openPart='about';
const html164=personCardHtml(adult164);if(!/Some people think Gina might be:/.test(html164)||!/As usual \(Fairy\)/.test(html164)||!/personMagic/.test(html164))add('164 the magic-kind picker does not stand in a grown-up edit','picker');
for(const [v164,intro164,whisper164] of [['wizard',/used to be a Wizard\./,/Perhaps it came from a wizard," she whispered\./],['fairy',/used to be a Fairy\./,/Perhaps it came from a fairy," she whispered\./],['witch',/might be a witch\./,/Perhaps it came from a witch," she whispered\./]]){personMagic(adult164.id,v164);const T164c=buildStory({heroes:['kid:k1','kid:k2'],papa:true,friend:null,problem:'trick',place:'river',transport:'bike',ending:'sleep',naughty:null}).paras.join(' ');if(adult164.magic!==v164||!intro164.test(T164c)||!whisper164.test(T164c))add('164 a picker choice does not land in introduction and whisper',v164)}
const snap164=JSON.parse(bkSnapshot().ls.st_settings||'{}');if(!((snap164.children||[]).find(c=>c.id===adult164.id)||{}).magic||((snap164.children||[]).find(c=>c.id===adult164.id)||{}).magic!=='witch')add('164 the magic kind does not ride in the settings snapshot','snapshot');
const child164=S.children.find(c=>!c.adult);if(child164){openPerson=child164.id;const childHtml164=personCardHtml(child164),before164=child164.magic;if(/might be:|personMagic/.test(childHtml164))add('164 the magic-kind picker stands in a child edit','picker');personMagic(child164.id,'witch');if(child164.magic!==before164)add('164 the picker writes a child record','picker')}
personMagic(adult164.id,'');if('magic' in adult164)add('164 As usual does not clear the magic kind','picker');const T164d=buildStory({heroes:['kid:k1','kid:k2'],papa:true,friend:null,problem:'trick',place:'river',transport:'bike',ending:'sleep',naughty:null}).paras.join(' ');if(!/used to be a Fairy\./.test(T164d)||!/Perhaps it came from a fairy," she whispered\./.test(T164d))add('164 clearing the picker does not restore the general rule','picker');
}finally{S.children=JSON.parse(keepChildren164);openPerson=keepOpen164;openPart=keepPart164;saveSettings()}
}catch(e){add('164 page error',e.message)}
if(g164&&keep164){g164.name=keep164.name;g164.pron=keep164.pron;g164.magic=keep164.magic}S.papa=Object.assign({},S.papa,keepP164)}
// 165 kit-side (global template pass): the templates themselves carry the fix - cast-aware premises and invitations, truthful ask options, provider-led ending scenes, the living-with grown-up frame in both homes, and no announced magic in the gate texts.
{['teddy','treasure','duckling','lullaby','trick','den','alien'].forEach(pk184=>{const pr184=JSON.stringify(kit.problems[pk184]);if(/Their friend|their wise friend|A friend, \{helperName\}|see \{tTheir\} friend/.test(pr184))add('184 stiff friend premise in kit','kit.'+pk184)});
const nx165=JSON.stringify((kit.asks.next||[]).map(a165=>a165.opts));if(/Someone kind will come|Something magic will|They will all|will save the day/.test(nx165))add('165 a stale ask-next option stands in the kit','kit.asks.next');
['party','dance','gifts','picnic','fireworks','singsong'].forEach(e165=>{const E165=kit.endingsList[e165]||{};if(!/\{(helperName|oneName)\}/.test(String(E165.scene||''))||!/\{(helperName|oneName|giftTo)\}/.test(String(E165.more||'')))add('165 an ending scene materialises with no provider','kit.endingsList.'+e165)});
if(!/lived with \{Name\}/.test(String(kit.papaThere))||/spend the (evening|day) with/.test(String(kit.papaThere)))add('165 the no-journey grown-up still visits instead of living with them','kit.papaThere');
if(/was there too/.test(JSON.stringify(kit.naughty)))add('165 a naughty join is still a presence tag','kit.naughty')}
{ // 166 kit-side (cluster B): tour and lead-back coverage by place, the killed forms stay killed, Wolfy's sniff token rides only in the treasure searches.
const ted165=(kit.problems.teddy||{}).plot2||{},tre165=kit.problems.treasure||{};
const TED165=['garden','park','forest','river','beach','farm','zoo','castle','palace','toyshop','museum','mountain','desert','jungle','northpole','france','australia','kenya','japan','usa','faraway','dino','fairyland','giantland','witchland','pudding'];
const TRE165=['garden','park','forest','river','beach','farm','zoo','mountain','desert','jungle','australia','kenya','faraway','dino','fairyland'];
TED165.forEach(pl=>{if(!(ted165.leadBack||{})[pl])add('166 teddy has no lead-back route for '+pl,'kit.problems.teddy.plot2.leadBack');if(!['museum','river'].includes(pl)&&!(ted165.tourByPlace||{})[pl])add('166 teddy has no fitted tour for '+pl,'kit.problems.teddy.plot2.tourByPlace')});
TRE165.forEach(pl=>{if(!(tre165.leadBack||{})[pl])add('166 treasure has no lead-back route for '+pl,'kit.problems.treasure.leadBack');if(pl!=='beach'&&!(tre165.tourByPlace||{})[pl])add('166 treasure has no fitted tour for '+pl,'kit.problems.treasure.tourByPlace')});
const J165=JSON.stringify([ted165,tre165]);
if(/among the rubbish|slipped from \{papa/.test(J165))add('166 the song-paper route stands in the kit','kit.problems.teddy/treasure');
if(/fetched a spade|looking behind|looking underneath/.test(JSON.stringify(tre165.solve||[])))add('166 the killed treasure solve stands in the kit','kit.problems.treasure.solve');
if(!/\{wolfySniff\}/.test(JSON.stringify(tre165.search||[])))add('166 Wolfy\'s sniff token left the treasure search','kit.problems.treasure.search');
if(!ted165.cousinVisit)add('166 the keeper-is-helper cousin line is missing','kit.problems.teddy.plot2.cousinVisit')}
{ // 170 kit-side (V4.121): no piece in the seven finished adventures gives the grown-up a tour, a showing-around or a pointing-out of sights; every papaTour seat is a lead-in and looking-after beat (or null where the settled staging carries the work).
const stack170=[['teddy',kit.problems.teddy],['treasure',kit.problems.treasure],['duckling',kit.problems.duckling],['lullaby',kit.problems.lullaby],['trick',kit.problems.trick],['den',kit.problems.den],['alien',kit.problems.alien]];
while(stack170.length){const [path170,v170]=stack170.pop();if(typeof v170==='string'){if(/\{papa\} (knew [^.]* well, and showed|showed [^.]* around|showed [^.]* best places|pointed (out|along))/.test(v170))add('170 a kit piece gives the grown-up the guide\'s tour',path170)}
else if(v170&&typeof v170==='object'){Object.entries(v170).forEach(([k170,x170])=>{if(k170==='papaTour'&&typeof x170==='string'&&/showed|best places|took \{tThem\} to/.test(x170))add('170 a papaTour seat is a tour, not a lead-in',path170+'.papaTour');stack170.push([path170+'.'+k170,x170])})}}}
{ // 175 kit-side (V4.126): the lullaby pieces carry the plant - premise promises the song, start turns on the silence without re-explaining, both datum variants and the solve name the Bird's home.
const lu175=kit.problems.lullaby||{};
if(!/would hear the Lullaby Bird sing \{place\} to sleep/.test(lu175.premise||''))add('175 the lullaby premise does not promise the song','kit.problems.lullaby.premise');
(lu175.start||[]).forEach(t=>{if(!/^But tonight,/.test(t)||/Every night, the Lullaby Bird sang/.test(t))add('175 a lullaby start re-explains the song instead of turning on the silence','kit.problems.lullaby.start')});
(lu175.helper||[]).forEach(t=>{if(!/The Lullaby Bird's home\. That is the cosiest place \{inPlace\}\. Then it has gone there!/.test(t))add('175 a lullaby datum does not name the Bird\'s home','kit.problems.lullaby.helper')});
(lu175.solve||[]).forEach(t=>{if(!/in the Lullaby Bird's home, fast asleep, was the last lost note/.test(t))add('175 the lullaby solve does not find the note in the Bird\'s home','kit.problems.lullaby.solve')})}
{ // 176 kit-side (V4.127): the life stock itself - every danger, lost thing and rhyme family Laurence named stands in the kit, fitted, and nothing explains an Easy.
const ls176=kit.lifeStock||{};
['snake','ditch','puddle','dog','cows','car','brakes','tree','cutknee'].forEach(d176=>{if(!(ls176.dangers||[]).some(x=>x.key===d176))add('176 a named danger is missing from the stock','kit.lifeStock.dangers.'+d176)});
['keys','wallet','toy','map','shoe','wand','bike','car'].forEach(d176=>{if(!(ls176.lost||[]).some(x=>x.key===d176))add('176 a named lost thing is missing from the stock','kit.lifeStock.lost.'+d176)});
if(JSON.stringify((ls176.rhymeFamilies||{}).keys)!==JSON.stringify(['keys','fleas','knees','breeze','trees','cheese']))add('176 the keys rhyme family is not whole','kit.lifeStock.rhymeFamilies');
if(/easy come/i.test(JSON.stringify(ls176)))add('176 the stock explains an Easy','kit.lifeStock');
if(!/two boxes of plasters, not one/.test(JSON.stringify(ls176.cutKnee||{})))add('176 the two-boxes errand left the stock','kit.lifeStock.cutKnee')}
{ // 177 kit-side (V4.128): the part-3b stock itself - every worry and parents-are-people beat Laurence named stands fitted in the kit, the parent notes cover the seven adventures, and no note explains or points at an Easy.
const ls177=kit.lifeStock||{};
['toilet','toilet-train','toilet-car','performing','boasted','food','bestfriend'].forEach(d177=>{if(!(ls177.worries128||[]).some(x=>x.key===d177))add('177 a named worry is missing from the stock','kit.lifeStock.worries128.'+d177)});
['mistake-bike','mistake-foot','sacrifice','sacrifice-solo','planfail','money'].forEach(d177=>{if(!(ls177.parents128||[]).some(x=>x.key===d177))add('177 a named parents-are-people beat is missing from the stock','kit.lifeStock.parents128.'+d177)});
['trick','duckling','lullaby','den','alien','teddy','treasure','generic','join','asks','whisper'].forEach(d177=>{if(!(ls177.notes128||{})[d177])add('177 a parent note is missing from the stock','kit.lifeStock.notes128.'+d177)});
if(/easy/i.test(JSON.stringify(ls177.notes128||{})))add('177 a parent note mentions an Easy','kit.lifeStock.notes128');
const bf177=(ls177.worries128||[]).find(x=>x.key==='bestfriend');if(!bf177||!/You do lots of stuff/.test(bf177.text)||!/One day, you will find a best friend/.test(bf177.text)||!/Will you be my friend/.test(bf177.payoffText||'')||!/will you be mine/.test(bf177.payoffText||''))add('177 the best-friend stock is not chosen and choosing back','kit.lifeStock.worries128.bestfriend')}
{ // 179 kit-side (V4.130): the part-3c stock itself - Laurence's three wrong proverbs exact in the stock built in advance, the joke, nursery, tickle, insistence, journey, clothes and mirror stock whole, and nothing in it explaining an Easy.
const ls179=kit.lifeStock||{};
const prov179=Object.fromEntries((ls179.proverbs130||[]).map(x=>[x.key,x]));
if(!prov179.bird||prov179.bird.wrong!=='A bird in the band is worth two in the mush.')add('179 Laurence\'s bird proverb is not exact in the stock','kit.lifeStock.proverbs130.bird');
if(!prov179.penny||prov179.penny.wrong!=='In for a penny, into a pond.')add('179 Laurence\'s penny proverb is not exact in the stock','kit.lifeStock.proverbs130.penny');
if(!prov179.hans||prov179.hans.wrong!=='Many Hans makes the fight work.')add('179 Laurence\'s Hans proverb is not exact in the stock','kit.lifeStock.proverbs130.hans');
['bird','penny','hans','earlybird','practice','look','heads','stitch'].forEach(d179=>{const p179=prov179[d179];if(!p179||!p179.real||!p179.start||!p179.finishWrong)add('179 a proverb is missing or unplantable','kit.lifeStock.proverbs130.'+d179)});
if((ls179.jokes130||[]).length<8||(ls179.jokes130||[]).some(j179=>!j179.q||!j179.a))add('179 the Dad Joke stock is thin or broken','kit.lifeStock.jokes130');
['piggy','tummy','boat'].forEach(d179=>{if(!(ls179.nursery130||[]).some(x=>x.key===d179))add('179 a nursery game is missing from the stock','kit.lifeStock.nursery130.'+d179)});
if(!/bored now/.test(JSON.stringify(ls179.nursery130||[]))||!/Blow, blow, blow the boat/.test(JSON.stringify(ls179.nursery130||[])))add('179 the corrupted games lost their corruption','kit.lifeStock.nursery130');
if(!/They laugh, or I make them laugh!/.test((ls179.tickle130||{}).text||''))add('179 the tickle line left the stock','kit.lifeStock.tickle130');
['redcup','laceups','pinkcoat','lefthand','ketchup'].forEach(d179=>{if(!(ls179.insist130||[]).some(x=>x.key===d179))add('179 a named insistence is missing from the stock','kit.lifeStock.insist130.'+d179)});
const rc179=(ls179.insist130||[]).find(x=>x.key==='redcup');if(!rc179||!/Cup with a top, filled up to the top!!/.test(rc179.text))add('179 Helen\'s red cup line is not exact','kit.lifeStock.insist130.redcup');
if(!/journey, not the destination/.test((ls179.journey130||{}).destination||'')||!((ls179.journey130||{}).vehicles||{}).bike)add('179 the journey stock is incomplete','kit.lifeStock.journey130');
if(!/could only watch/.test(JSON.stringify((ls179.clothes130||{}).party||{}))||/splash judge/.test(JSON.stringify((ls179.clothes130||{}).party||{}))||!/borrow it/.test(JSON.stringify((ls179.clothes130||{}).scruffy||{})))add('179 a clothes twin is incomplete','kit.lifeStock.clothes130');
if(!/reflection scratched its nose/.test((ls179.mirror130||{}).notice||'')||!/did not notice/.test((ls179.mirror130||{}).miss||''))add('179 a mirror form is missing from the stock','kit.lifeStock.mirror130');
if(/easy come/i.test(JSON.stringify(ls179)))add('179 the stock explains an Easy','kit.lifeStock')}
{ // 180: V4.131 - Laurence read demonstrations A-E of V4.130 and they needed fixing. Angel residue and announced specialness extinct; one home truth (charity staying, never also living with); regret only for a shown mistake; honest clock; safe signpost arms only lost/late; no presence-tag paragraph; party clothes watched, wet socks remembered, bikes parked; wonder at tour stops; materials not staged; click only beside magic; no announced best den; close lands in opening beds; lullaby note not carried back to the Bird beside them; mug planted; one finger to lips; flask and party bag planted; party promised before it is known; car children in back; cousin met at solve; no announced best friends.
const pl180=s.plan||{},T180=P.join(' ');
if(/kind and curious|ready for fun|very special (day|night)|adventure was waiting|something exciting was about to happen|good at spotting birds/.test(T180))add('180 angel residue or announced specialness stands',k);
if(/came to stay with [^.]* in Cornwall/.test(T180)&&/was the grown-up who lived with/.test(T180))add('180 two home truths stand',k);
if(/had hurried them all along|had been cross about the spilt milk|had been looking at the clock/.test(T180))add('180 an invented regret stands',k);
if(/had happened tonight|safely back from the water's edge|splash judge|The best den ever,|lay ready nearby|lay stacked nearby|carried it back\. [^.]*led [^.]*back to the Lullaby Bird|grew rounder and rounder|planned a visit in the park|very best of friends/.test(T180))add('180 a killed A-E form stands',k);
if(P.some(t=>/^(Papa|Mama|Gina) (kept|led) [^.]*\. (He|She) kept [^.]*\.$/.test(t.trim())))add('180 a presence-tag paragraph stands alone',k);
if((T180.match(/put (his|her) finger to (his|her) lips/g)||[]).length>1)add('180 finger to lips twice',k);
if(/clicked (his|her) fingers\. But tonight/.test(T180)||/clicked (his|her) fingers\. [A-Z][^.]*knew a little tiptoe song/.test(T180))add('180 click beside silence or song-teaching',k);
if(pl180.home&&pl180.home!=='van'&&/comfy beds/.test(P.slice(-2).join(' ')))add('180 close lands in generic comfy beds',k);
if(/beside (him|her)\. Beep, beep/.test(T180)&&/driver's seat/.test(T180))add('180 children beside the driver',k);
if(/littlest cousin had come to visit/.test(T180))add('180 cousin introduced early and unused',k);
if(/just [A-Z][a-z]+'s size\. It sparkled/.test(T180)||/had a surprise ready/.test(T180))add('180 costume or party things materialise',k)}
{ // 181: V4.132 - Laurence's reader notes on demonstration A (duckling, river, bikes, 2026-12-13). Bath-song opening variant; grown-up introduced before home furniture names him; trait bad-point-first then BUT; no far-far-away over the lane house; Papa's work on the path and near the water; one hop, rusty bike, ring before off; bench arrival, bikes locked, guide lives close to the bench and was waiting, never had-come; panto staging bigger each repetition; duckling planted in premise, solve by looking and following, deaf joke keeps the listening.
const pl181=s.plan||{},T181=P.join(' ');
if(/far, far away/.test(T181))add('181 far far away stands',k);
if(/had come to show/.test(T181))add('181 guide had come to show them',k);
if(pl181.papa){const esc181=String(pl181.papa).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const intro181=P.findIndex(t=>new RegExp('^'+esc181+' was the grown-up').test(t));const slept181=P.findIndex(t=>new RegExp(esc181+' slept in the (front|back) bedroom').test(t));if(slept181>=0&&!(intro181>=0&&intro181<slept181))add('181 grown-up named in home furniture before introduced',k)}
if(/hopped onto (their shiny bikes|a bike with a shiny bell)/.test(T181))add('181 two hops stand',k);
if(bk==='duckling'){if(!/mummy duck had been searching/.test(T181))add('181 duckling not planted in premise',k);
if(/stand still and listen|Standing still and listening|do the listening|listen all along the water/.test(T181))add('181 listening solve stands',k);
if(pl181.transport==='bike'&&pl181.place==='river'&&!/locked the bikes to the bench/.test(T181)&&pl181.papa)add('181 bikes not locked to the bench',k);
if(pl181.transport==='bike'&&/back along the towpath to the little wooden jetty/.test(T181))add('181 lead-back passes the locked bikes',k)}}
{ // 182: V4.133 - Laurence's complete duckling reader pass (2026-12-13). Camp decided at homecoming; stubborn only when overtired; asked down to help search; name game always played; waiting to start search; tour after emergency over; point, name right, wrong word, shouted right; signs not arms, one sign Mummy, promise longing; footprints end where she flew, sign decides, footprints picked up again; refrain third got your mummy back; one dad joke after relaxing; no What a night on a day trip.
const pl182=s.plan||{},T182=P.join(' ');
if(/arms said|arm said|promise arm|signpost's arms/.test(T182))add('182 arms wording stands',k);
if(/listened, in the end/.test(T182))add('182 trait lecture stands',k);
if(bk==='duckling'){
 const tour182=P.findIndex(t=>/showed .* around/.test(t)),solve182=P.findIndex(t=>/gathered her baby under her wing/.test(t));
 if(!/had asked .* to come .*needed help to search/.test(T182))add('182 premise is not asked-down-to-search',k);
 if(!/waiting to start the search/.test(T182))add('182 meeting does not name search first',k);
 if(!(tour182>solve182&&solve182>=0))add('182 tour delays the urgent search',k);
 if(!/emergency was over/.test(T182))add('182 tour not after emergency over',k);
 if(!/One sign said Mummy\. The other sign said /.test(T182))add('182 no Mummy sign',k);
 if(!/footprints took .* to a junction/.test(T182)||!/taken off and flown/.test(T182)||!/picked up the footprints again/.test(T182))add('182 trail logic broken',k);
 if(!/You got your mummy back/.test(T182))add('182 refrain third not paid off',k);
 if(/wooden Betty/.test(T182)&&!/pointed at the little wooden jetty\. "First, the little wooden Betty/.test(T182))add('182 tour stop not pointed and named right first',k);
 if(/Hankie and Dora/.test(T182)&&!/name game was the game .* always played/.test(T182))add('182 name game not introduced as always played',k)}
if(['duckling','teddy','treasure','trick','den'].includes(bk)&&/"What a night,"/.test(T182))add('182 What a night after a day trip',k)}
{ // 183: V4.134 - residues and sibling classes (2026-12-13). Come down to the river, not come by; guide datum before the child's noticing, never after the feather or find; signs not arms in story text; tour never delays an urgent promised problem; point, name right, wrong word, shouted right wherever a deaf character misnames; tonight's camp or van decided at homecoming, not morning opening.
const T183=P.join(' ');
if(/arms said|arm said|promise arm|Home arm|tonight's arm/.test(T183))add('183 arms wording in story text',k);
if(/Tonight was a van night/.test(T183))add('183 van night decided in the opening',k);
if((s.plan||{}).home==='van'&&!/Van night tonight, just for fun/.test(T183))add('183 van night not decided at homecoming',k);
if(bk==='duckling'){
 if(/to come by the/.test(T183))add('183 come by, not come down',k);
 const datum183=P.findIndex(t=>/I saw her searching this morning/.test(t)),notice183=P.findIndex(t=>/Footprints in the mud|soft white feather|mummy's feather/.test(t));
 if(!(datum183>=0&&notice183>=0&&datum183<notice183))add('183 datum after the noticing or find',k);
 const tour183=P.findIndex(t=>/showed .* around/.test(t)),solve183=P.findIndex(t=>/gathered her baby under her wing/.test(t));
 if(!(tour183>solve183&&solve183>=0))add('183 tour delays urgent search',k);
 if(/wooden Betty/.test(T183)&&!/pointed at the little wooden jetty\. "First, the little wooden Betty/.test(T183))add('183 misname without point and right name first',k)}}
{ // 184: V4.135 - opening clock, premise invitation, trait BUT (Laurence, 2026-12-13). Evening openings only where the premise fixes an evening trip (alien among the seven; lullaby is today planned, evening later). Premises invite or arrange, never "their friend X had said". Traits fault-first; bird-song angel residue killed.
const T184=P.join(' ');
if(bk!=='alien'&&/stars came out early|quiet corner of the world|evening sky was turning pink/.test(P[0]||''))add('184 evening opening on a day premise',k);
if(/Their friend [A-Z]|their wise friend|A friend, [A-Z][^,]*, had said|going to see their friend/.test(T184))add('184 stiff friend premise',k);
if(/knew their songs by heart|good at spotting birds|kind and curious/.test(T184))add('184 angel trait residue',k)}
{ // 185: V4.136 - Gina stock (Laurence, 2026-12-13). One beat singly, never all at once; witch-kind only in the engine draw; suspected never confirmed - the friend is never called a witch, jackets never counted.
const T185=P.join(' ');
const g185=[/black dress/,/fancy rings/,/leather jacket/,/turned elephants into teapots/].filter(r=>r.test(T185)).length;
if(g185>1)add('185 Gina stock crowded, more than one beat',k);
if(/friend[^.]*\bwas a witch\b|friend[^.]*\bis a witch\b/.test(T185))add('185 Gina friend confirmed a witch',k);
if(/small elephants will fit in a teapot/.test(T185)&&!/how small are the elephants/.test(T185))add('185 elephants question without its turn',k)}
{ // 186: V4.137 - Gina demo faults (Laurence, 2026-12-13). No invented angel traits or pointless tails; asked down fitted; bikes locked/leaned at bench or fence; promise sign not a tour stop already visited (checked in dense draw).
const T186=P.join(' ');
if(/quiet for a sleeping baby|tiptoed past, very slowly|shared the last biscuit|counted to ten, very slowly|spotted a sad face at once|went first down the dark path/.test(T186))add('186 invented angel trait or pointless tail',k);
if(/had asked [^.]* to come\. /.test(T186))add('186 asked to come, not down fitted',k);
const pl186=s.plan||{};
if(pl186.transport==='bike'&&['river','park','farm','garden','forest','beach','zoo','castle','palace','museum','toyshop'].includes(pl186.place)&&!/locked the bikes to|leaned the bikes against/.test(T186))add('186 bikes not locked or leaned at arrival',k)}
{ // 188: V4.139 - Laurence's reader notes (2026-12-13). Bench sentence in the stood form; the incomprehensible song-reaches line extinct; lullaby neighbours varied, not all old; Gina's gentle introduction witch-kind only, once.
const T188=P.join(' ');
if(/bench by the (river|duck pond|lily pond) stood|stood by the [a-z ]+ stood|stood stood/.test(T188))add('188 cumbersome bench sentence',k);
if(/Her song reaches every one of them/.test(T188))add('188 song-reaches line stands',k);
if(bk==='lullaby'&&!(kit.problems.lullaby.neighboursByPlace||{})[s.plan.place])add('188 lullaby place has no neighbours',k);
const g188=(T188.match(/pretty and slim(?:, with curly brown hair|, and Gina had curly brown hair)/g)||[]).length;
if(g188>1)add('188 Gina introduction said more than once',k);
if(g188&&!/as old as thirty/.test(T188))add('188 Gina introduction incomplete',k)}
{ // 189: V4.140 - Laurence's lullaby reader notes (2026-12-13). Clouds wondering; hello all round, Vole bows and raises his hat; boats nod, smile, seem to say hello; guide points to the home and names it; river flows, never sings past; notes kept warm and taken out for the child's counting; refrain rhymes with la; premise says it once; no loose pronoun behind it.
const T189=P.join(' ');
if(/clouds up there were worth looking at/.test(T189))add('189 old sky trait stands',k);
if(/Where can the lost notes be|Now we know where the notes should be|Sing them back to me, la|Now they are home, la, laaaa/.test(T189))add('189 a retired refrain answer stands',k);
if(/river sang past/.test(T189))add('189 river sings past',k);
if(/Today (they|he|she) were going to [^.]*\. [^.]*had asked/.test(T189))add('189 premise repeats itself',k);
if(/searched by [^.]*\. They looked behind it\./.test(T189))add('189 loose pronoun behind it',k);
if(bk==='lullaby'){
 if(!/Where did the last note go\?/.test(T189))add('189 refrain answer does not rhyme low and go',k);
 if(!/to keep it warm/.test(T189)||!/took the three notes (out|from)/.test(T189))add('189 notes not kept warm and taken out',k);
 if(!/"Hello,/.test(T189))add('189 guide met without a hello',k);
 if((s.plan||{}).place==='river'&&!/bowed and raised his hat/.test(T189))add('189 Vole does not bow and raise his hat',k);
 if((s.plan||{}).place==='river'&&!/nodding and smiling/.test(T189))add('189 boats do not nod and smile',k);
 if(!/pointed to [^.]*\. [^"]*"That is the Lullaby Bird's home/.test(T189))add('189 guide does not point to and name the home',k)}}
{ // 190: V4.141 - Laurence approved a completely new lullaby rhyme (2026-12-13): "La, laa, laaa, soft and low" answered "Where did the last note go?", third complete "La, laa, laaa, laaaa, soft and low" answered "Home again, home we go". The La songs that did not work are extinct. Residues: after the counting the guide tucks the three notes back where they are kept warm and takes them out again at the solve, so the carrier is always stated; the hum/sing near-duplicate is merged - the refrain is introduced by "Three notes were safe and warm. One note was still missing.", never by humming the three notes and then singing them.
const T190=P.join(' ');
if(/Sing them back to me, la|Now they are home, la, laaaa|hummed the three notes together/.test(T190))add('190 a retired La song or the humming introduction stands',k);
if(bk==='lullaby'){
 if(!/La, laa, laaa, soft and low/.test(T190)||!/Where did the last note go\?/.test(T190))add('190 the new refrain does not rhyme low and go',k);
 if(!/La, laa, laaa, laaaa, soft and low/.test(T190)||!/Home again, home we go\./.test(T190))add('190 the third refrain appearance is not complete',k);
 if(!/tucked the three notes [^.]* again, to keep them warm/.test(T190))add('190 the carrier of the three notes after the counting is unstated',k);
 if(!/took the three warm notes/.test(T190))add('190 the three warm notes are never taken out at the solve',k);
 if(!/Three notes were safe and warm\. One note was still missing\./.test(T190))add('190 the refrain introduction is lost',k)}}
{ // 191: V4.142 - picture fields are settings, never story text (Laurence, 2026-12-14). Age band, height, clothes base style, own colours and hair feed picture stock later; no story reads them, and clean/dirty/wet state follows the story, never a setting.
const T191=P.join(' ');
if(/Shorter than most|Taller than most|Grandparent age|Younger grown-up/.test(T191))add('191 a picture field label leaked into story text',k)}
{ // 192: V4.143 - structured test classes 1-6 (Laurence, 2026-12-14). Promised jobs stay with their owners; signpost promise reserved against the whole telling; nothing materialises; pronoun/number/actor fitted; one click beside magic in every grown-up story; geography introduced before it is searched.
const T192=P.join(' '),pl192=s.plan||{};
if(/people on the beach|yours have sharp|his pouch|sang [A-Z][a-z]+ together|Their feet bounced|come back this way|opened the big party bag/.test(T192))add('192 structured-test fault stands',k);
if(/Pling (poured|bent|pressed|untied)/.test(T192))add('192 Pling does the physical solve',k);
if(/Old Owl hurried through/.test(T192))add('192 guide through Secret Way before meeting',k);
const sg192=T192.match(/One sign said ([^.]+)\. The other sign said ([^.]+)\./);
if(sg192&&sg192[1]===sg192[2])add('192 both signs the same',k);
if(pl192.papa){const c192=(T192.match(/clicked (his|her) fingers/g)||[]).length;if(c192!==1)add('192 grown-up click count '+c192,k)}
if((pl192.heroes||[]).length===1&&/they all lived happily/.test(T192))add('192 solo they all happily',k)}
{ // 193: V4.144 - Laurence reader notes (2026-12-14): guide introduced as their friend; best-friend worry answered kindly with ways to meet people and Sam the child met searching; motorboat introduced with life jackets, noisy engine never sail; beach tour cliffs and caves, teddy splashed and left in boat to dry; taken not borrowed; tiptoe song Clem's, ears sentence cut; sign says Mr Buttons; bed made by somebody; rowing boat introduced.
const T193=P.join(' '),pl193=s.plan||{};
if(/Best friends are not handed out|ears can do their listening|heap of seaweed|Somebody has borrowed Mr Buttons|little sailing boat/.test(T193))add('193 a reader-note fault stands',k);
if(pl193.transport==='boat'&&!/life jackets/i.test(T193))add('193 boat without life jackets',k);
if(bk==='teddy'&&/One sign said/.test(T193)&&!/One sign said Mr Buttons/.test(T193))add('193 teddy sign does not say Mr Buttons',k);
if(/I wish I had a best friend/.test(T193)&&!/Swimming club/.test(T193))add('193 best-friend answer not kind ways to meet',k)}
{ // 196: V4.147 - Laurence: a talking crab weakens the beach teddy; the grown-up along guides (tour, tiptoe song, lively hum, search, lead home), Clem a real crab in his rock pool, sideways, claws up, no words.
const T196=P.join(' '),pl196=s.plan||{};
if(bk==='teddy'&&pl196.place==='beach'&&/Clem[^.]*\b(said|hummed|sang|showed|led)\b|said Clem/.test(T196))add('196 Clem talks or guides on beach teddy',k);
if(bk==='teddy'&&pl196.place==='beach'&&pl196.papa&&!/showed (them|him|her) around the beach/.test(T196))add('196 grown-up does not tour beach teddy',k)}
{ // 197: V4.148 - Laurence: children live with their mum, never staying with her; the charity shop (and van) are Papa's in Cornwall only; the beach teddy is about friendship - best-friend worry only, tidy children planted; singing to the gate cut everywhere.
const T197=P.join(' '),pl197=s.plan||{};
if(/sang to the gate|singing where people could hear/.test(T197))add('197 singing to the gate stands',k);
if((pl197.home==='charity'||pl197.home==='van')&&!/^papa$/i.test(String(pl197.papa||'')))add('197 charity/van without Papa',k+': '+pl197.papa);
if(/came to stay with (Mama|Mum|Mom|Mother)\b|grown-up .* was staying with/.test(T197)&&!/^papa$/i.test(String(pl197.papa||'')))add('197 staying with a grown-up who is not Papa',k);
if(bk==='teddy'&&pl197.place==='beach'&&pl197.papa&&pl197.worry128!=='bestfriend+payoff')add('197 beach teddy worry is not friendship with payoff',k+': '+pl197.worry128);
if(bk==='teddy'&&pl197.place==='beach'&&(pl197.heroes||[]).some(h=>String(h).startsWith('kid:'))&&!/tidy child/.test(T197))add('197 beach teddy loses tidy children',k)}
{ // 198: V4.149 - Laurence: Mum buys the ice creams, the deaf shopkeeper mishears every flavour staged bigger with the children shouting the real words, never mocked; Sam's parents late, difficulty buying his flavour, raspberry nipple corrected gently by Mama asking 'Raspberry ripple?', no child shouting at Sam's parents.
const T198=P.join(' '),pl198=s.plan||{};
if(bk==='teddy'&&pl198.place==='beach'&&pl198.papa&&(pl198.heroes||[]).filter(h=>String(h).startsWith('kid:')).length>1){
 for(const w of ['Manilla','straw hat','Wrinkles','Tango','Blue Dairy','blue cherry','Cherries are red','skint','raspberry nipple','Raspberry ripple?']) if(!T198.includes(w)) add('198 ice-cream mishearing missing: '+w,k);
 if(/buy ice creams for everyone/.test(T198)) add('198 Sam parents buy everyone, Mum round lost',k)}}
{ // 199: V4.150 - class 7 unused introductions: an introduced trait/feature returns later or it does not stand. Taste items exempt: Gina counting/homework, hawthorn berries.
const rows199=[[/could be stubborn/,/stubborn|overtired/],[/tiny rainbows sprang up/,/tiny rainbows/],[/silver horn that glowed/,/\bhorn\b/],[/nose that could sniff out anything/,/\bsniff/],[/bunk beds/,/\bbunk\b/],[/Animal Hospital charity shop/,/charity-shop toys/],[/asked questions about everything/,/asked questions/],[/sometimes dawdled/,/dawdl/]];
for(const [intro199,pay199] of rows199){const i199=P.findIndex(t=>intro199.test(t));if(i199>=0&&!P.slice(i199+1).some(t=>pay199.test(t)))add('199 unused introduction: '+intro199.source,k)}}
{ // 200: V4.151 - class 8 friend furniture/body capability: in the seven adventures a travelling friend does fitted work, is present at the find, is thanked at the goodbye, and never gathers, crawls, claps or holds without the means.
const pl200=s.plan||{},T200=P.join(' '),seven200=['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(bk),fn200=pl200.friend?String(pl200.friend).split(',')[0]:'';
if(seven200&&fn200&&P.some(t=>t.includes(fn200))){
 const esc200=fn200.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 if(new RegExp(esc200+' clapped(?! (her|his) (tiny hands|soft paws))').test(T200)||new RegExp('(, | and )'+esc200+'( and [A-Z][a-z]+)? clapped along').test(T200))add('200 friend claps without hands',k+': '+fn200);
 if(new RegExp('(, | and )'+esc200+'( and [A-Z][a-z]+)? gathered (long|big|plenty)').test(T200))add('200 friend gathers without means',k+': '+fn200);
 if(new RegExp(esc200+' held (the walls|the little spaceship)(?! steady (in|with))').test(T200)&&!/leaned (her|his) shoulder|paws against|talons|tiny hands|soft arms|nose against|steadied the little spaceship/.test(T200))add('200 friend holds without means',k+': '+fn200);
 const tail200=P.slice(Math.floor(P.length*2/3)).join(' ');
 if(!new RegExp('Thank you for coming, '+esc200+'|Goodnight, '+esc200+'|Goodbye, '+esc200).test(tail200))add('200 friend not thanked at the goodbye',k+': '+fn200);
 const FIND200={teddy:/gave (him|her|it) back|Mr Buttons waved|Sam gave/i,treasure:/pulled it out|wooden chest|found the lot/i,duckling:/Mummy Duck gathered|That's Mummy Duck/i,lullaby:/last lost note, drifting|found themselves back|Curled up there/i,trick:/Splash!|fell off the bridge/i,den:/den was finished/i,alien:/spaceship zoomed|Goodbye, Pling|Home safe/i}[bk];
 const fi200=P.findIndex(t=>FIND200.test(t));
 if(fi200>=0&&!P.slice(fi200,fi200+2).some(t=>t.includes(fn200)))add('200 friend absent at the find',k+': '+fn200);
}}
{ // 207: V4.158 - faults2: no return after the favourite-part question; treasure tonight sign is Treasure, the way the clues lead; noisy/waiting/Wolfy-nose/Bolt-mend/clumsy traits return in their own words (a noisy train or a waiting helper is no payoff); no talking tree before magic in the lullaby.
const fav207=P.findIndex(t207=>/^🤔/.test(t207)&&/favourite part/.test(t207));
if(fav207>=0)P.forEach((t207,i207)=>{if(i207>fav207&&/got overtired and a little bit stubborn|made a great noisy cheer|waited, even though waiting|got very silly, giggling|silver horn glowed softly|bunk beds were waiting at home|red front door would shut|rolled over for a tummy tickle|put everything back tidy|counted the stars on the way home|mended a loose button|bumped into a low branch/.test(t207))add('207 return after favourite-part question',at(i207))});
if(bk==='treasure'){const si207=P.findIndex(t207=>/One sign said/.test(t207));if(si207<0||!/One sign said Treasure\./.test(P[si207])||!/way the clues led/.test(P[si207]))add('207 treasure sign is not the clue way',k)}
for(const [intro207,pay207] of [[/could be very noisy/,/made a great noisy cheer/],[/did not like waiting/,/waited, even though waiting/],[/nose that could sniff out anything/,/sniffed the (?:air|pebble|trail)/],[/mend toys/,/mended .*?(?:toy|button|wheel|strap)/],[/little bit clumsy|rather clumsy/,/bumped into|tripped over|dropped .* and laughed/]]){const i207=P.findIndex(t207=>intro207.test(t207));if(i207>=0&&!P.slice(i207+1).some(t207=>pay207.test(t207)))add('207 unused trait: '+intro207.source,k)}
if(bk==='lullaby'&&P.some(t207=>/tree spoke in a gentle voice|It was telling the lost note/.test(t207))&&!/whispering tree/.test(P.join(' ')))add('207 talking tree before magic',k)}
{ // 208: V4.159 - age re-pitch jeopardy: want/cost early, second failed try + low point before the first try, grown-up/guide steps back, humour callback at the payoff, four rich words repeated in contexts, signpost-swap only with a grown-up after the guide goodbye (Home sign true, child right by footprints), sentence cap 22 (guard 201).
const J208={teddy:{want:/have to find .* before bedtime/,cost:/tonight will feel all wrong/,second:null,low:null,callback:null,words:[]},treasure:{want:/follow every clue properly/,cost:/stayed hidden for another hundred years/,second:/counted the ten steps backwards/,low:/looked like somebody's joke/,callback:/Counting backwards first had taught/,words:['shimmering','keepsake','ancient','exactly']},duckling:{want:/find her mummy before dark/,cost:/much too small for the dark/,second:/called out loudly/,low:/Complete silence/,callback:/silence after shouting had taught/,words:['downy','rippling','trembling','silence']},lullaby:{want:/whole song tonight/,cost:/nobody here will sleep properly/,second:/left a gap where the last one belonged/,low:/gap stayed empty/,callback:/empty gap had shown/,words:['melody','drowsy','lingering','empty']},trick:{want:/get past before dark/,cost:/only way home that we know/,second:/squeeze past quickly/,low:/have to turn back/,callback:/squeeze past had taught/,words:['patient','gleeful','immovable','watchful']},den:{want:/den we can really sit in/,cost:/pile of pieces again/,second:/biggest crooked pieces up first/,low:/It will never stand/,callback:/Sorting the crooked pieces first/,words:['sturdy','shelter','crooked','sorted']},alien:{want:/get Pling home tonight/,cost:/she will be stranded here/,second:/searched close by first/,low:/gone for good/,callback:/Searching close by first/,words:['luminous','voyage','distant','signal']}};
const j208=J208[bk];
if(j208){const idx208=re=>P.findIndex(t208=>re.test(t208)&&!/^🤔/.test(t208));
const wi208=idx208(j208.want),si208=j208.second?idx208(j208.second):-1;
if(wi208<0)add('208 no want named early',k);if(idx208(j208.cost)<0)add('208 no cost',k);
if(j208.second&&si208<0)add('208 no second failed try',k);else if(si208>=0){if(wi208>si208)add('208 want after second try',at(si208));if(!j208.low.test(P[si208]))add('208 no low point shown',at(si208));if(!/stepped back|That is all I know|Think properly/.test(P[si208]))add('208 grown-up/guide does not step back',at(si208));if(!/\?$/.test(P[si208].trim()))add('208 second try does not end on a hook',at(si208))}
if(j208.callback&&idx208(j208.callback)<0)add('208 no humour callback doing plot work',k);
for(const w208 of j208.words){const hits208=P.filter(t208=>new RegExp('\\b'+w208+'\\b','i').test(t208)).length;if(hits208<2)add('208 rich word not repeated: '+w208,k)}
const swap208=idx208(/signs had swapped round/);
if(swap208>=0){if(!(s.plan&&s.plan.papa))add('208 signpost-swap without a grown-up',at(swap208));if(!/Home sign still pointed home/.test(P[swap208])||!/Footprints do not swap/.test(P[swap208]))add('208 swap safe sign/child turn missing',at(swap208))}}}
{ // 209: V4.160 - age bands/labels re-pitched to aim at least 8: main shelf Bedtime Adventures 6 to 8 and up, young reader 6-7, junior 8-10, child bands 5-6/7-8/9+ with old saved bands mapped forward; internal keys unchanged so saved families carry over. Public listing copy is flagged for Laurence, not changed silently here.
if(MODES.little.label!=='Bedtime Adventures'||MODES.little.ages!=='6 to 8 and up'||!MODES.little.on)add('209 main shelf label/ages not re-pitched','modes');
if(!/Young reader \(6–7\)/.test(AGE_LABEL.little)||!/Junior \(8–10\)/.test(AGE_LABEL.junior))add('209 age labels not re-pitched','ages');
if(JSON.stringify(CHILD_AGE_BANDS.map(x=>x[0]))!=='["5-6","7-8","9+"]')add('209 child age bands not re-pitched','bands');
if(pictureOf({age:'little',picture:{ageBand:'3-4'}}).ageBand!=='5-6')add('209 old 3-4 band not mapped forward','bands');
if(pictureOf({age:'junior',picture:{ageBand:'7+'}}).ageBand!=='7-8')add('209 old 7+ band not mapped forward','bands')}
{ // 210: V4.162 - Laurence teddy reader notes: no forlorn anywhere in the teddy telling; beach boat journey dolphin splash soaks Mr Buttons and bumps against the sandy beach; cave pirates wonder; castle in shade of big rock with bed inside and Sam defending; found boat looked in at once, no try/deduction between boat and solve.
if(bk==='teddy'){if(P.some(t210=>/forlorn/i.test(t210)))add('210 forlorn stands in teddy',k);
if(s.plan&&s.plan.place==='beach'){const T210=P.join(' ');
if(s.plan.transport==='boat'&&!/dolphin leapt out of the water to say hello\. It made a big splash\. The water soaked Mr Buttons\./.test(T210))add('210 dolphin splash does not soak Mr Buttons',k);
if(s.plan.transport==='boat'&&!/bumped gently to a stop against the sandy beach/.test(T210))add('210 boat does not bump against sandy beach',k);
if(!/wondered if pirates had ever hidden treasure in the cave/.test(T210))add('210 no pirates wonder at cave',k);
if(!/shade of a big rock, .* found a castle\. It was quite big, made of rocks, pebbles and seaweed\. It was too small for a child\. But it was just right for a teddy to stand in and defend\. Inside it was a little bed/.test(T210))add('210 castle/bed missing',k);
const boat210=P.findIndex(t210=>/continued to follow the footprints|led the way, still chanting the song/.test(t210)),solve210=P.findIndex(t210=>/giving (?:Mr Buttons|Ellie) a great big hug/.test(t210));
if(boat210>=0&&solve210>boat210){const between210=P.slice(boat210+1,solve210).filter(t210=>!/^🤔/.test(t210));
if(between210.length)add('210 paragraphs between found boat and looking in',at(boat210));
if(!/^They looked inside the old rowing boat at once\./.test(P[solve210]))add('210 boat not looked in at once',at(solve210))}}}}
{ // 211: V4.163 - Laurence teddy reader notes: no bolted tries or cherished in teddy; beach chant very loudly, horror/pebble/childlike footprints, Sam named only in apology, dance song celebration, no tidy paragraph after dance, parents understood/rowing boat/boats talk/more ice creams.
if(bk==='teddy'){const T211=P.join(' ');
if(/followed the footprints the wrong way first|looked in every obvious place first|Tiptoe-quiet was the way|cherished/i.test(T211))add('211 bolted try or cherished stands in teddy',k);
if(s.plan&&s.plan.place==='beach'){
if(!/To their horror, Mr Buttons was gone! In his place was a shiny pebble\./.test(T211))add('211 no horror/pebble',k);
if(!/small, childlike footprints/.test(T211))add('211 footprints not small childlike',k);
if(!/fun to chant it very loudly/.test(T211)||!/chanted .* very loudly/.test(T211))add('211 chant not very loudly',k);
if(/peeped in too, but it was empty/.test(T211))add('211 peeped sentence stands',k);
const ap211=P.findIndex(t211=>/I am Sam\.|I am Jamie\./.test(t211));
if(ap211>=0&&P.slice(0,ap211).some(t211=>/\bSam\b/.test(t211)&&!/sign said|One sign/.test(t211)))add('211 Sam named before apology',at(ap211));
if(!/His breathing went in and out/.test(T211))add('211 His breathing missing',k);
if(s.plan.ending==='dance'&&!/started to sing a happy dance song\. All the children got up to dance\./.test(T211))add('211 dance song celebration missing',k);
if(/put everything back tidy/.test(T211))add('211 tidy paragraph stands',k);
if(s.plan.papa&&s.plan.transport==='boat'&&!/At the town harbour, tied to the harbour wall, floated .*'s motor boat\. It was an unusual way to travel to the beach, but it was fun\./.test(T211))add('211 town harbour boat missing',k);
if(!/hard to make ourselves understood when we were getting the ice creams/.test(T211))add('211 parents understood apology missing',k);
if(!/This is our rowing boat/.test(T211))add('211 parents rowing boat missing',k);
if(s.plan.papa&&!/started talking about boats/.test(T211))add('211 talking about boats missing',k);
}}}
{ // 212: V4.164/V4.166 - Laurence teddy notes: dress colour fitted to magic kind (light-coloured/Fairy, black/witch, beach), he had only one eye, decided to leave him, click at the signpost only, castle someone had made, Sam says Teddy never Mr Buttons, parents arrive bringing ice cream before the shop round, no long abandonment.
if(bk==='teddy'&&s.plan&&s.plan.place==='beach'){const T212=P.join(' ');
if(/only has one button eye/.test(T212))add('212 only has one button eye stands',k);
if(s.plan.transport==='boat'&&!/decided to leave him in the little boat to dry out/.test(T212))add('212 decided to leave missing',k);
if(!/castle that someone had made/.test(T212))add('212 castle someone had made missing',k);
if(/I made the (?:castle and the little bed|little bed) for Mr Buttons/.test(T212))add('212 Sam says Mr Buttons',k);
if(!/I made the (?:castle and the little bed|little bed) for Teddy too/.test(T212))add('212 Sam Teddy missing',k);
if(/gone a long time|Sorry we took so long|go for more ice creams/.test(T212))add('212 long abandonment stands',k);
if(!/parents came to find him, bringing an ice cream for him/.test(T212))add('212 parents bringing ice cream missing',k);
const shop212=P.findIndex(t212=>/ice creams were called for/.test(t212)),par212=P.findIndex(t212=>/bringing an ice cream for him/.test(t212));
if(shop212>=0&&par212>shop212)add('212 parents arrive after shop round',at(par212));
if(s.plan.papa){const clicks212=P.map((t212,i212)=>/clicked (?:her|his) fingers/.test(t212)?i212:-1).filter(i212=>i212>=0);
const sign212=P.findIndex(t212=>/A signpost stood there\./.test(t212));
if(clicks212.length!==1)add('212 click count '+clicks212.length,k);
else if(sign212>=0&&clicks212[0]!==sign212&&!/clicked (?:her|his) fingers to the rhythm/.test(P[clicks212[0]]))add('212 click not at signpost',at(clicks212[0]));}
}}
{ // 213: V4.165 - Laurence: Sam's parents' delay explained, long queue at the ice-cream place because hard to get the ice cream you want.
if(bk==='teddy'&&s.plan&&s.plan.place==='beach'){const T213=P.join(' ');
if(!/long queue at the ice-cream place/.test(T213))add('213 long queue missing',k);
if(!/queue was long because it is hard to get the ice cream you want/.test(T213))add('213 queue reason missing',k);
}}
{ // 214: V4.166 - Laurence: black dress with a witch, light-coloured dress with a Fairy; Noah does not shout at Sam's parents, Mama asks 'Raspberry ripple?'
if(bk==='teddy'&&s.plan&&s.plan.place==='beach'){const T214=P.join(' ');
if(/black dress/.test(T214)&&/might be a Fairy/.test(T214))add('214 black dress with Fairy',k);
if(/light-coloured dress/.test(T214)&&/might be a witch/.test(T214))add('214 light-coloured dress with witch',k);
if(s.plan.papa&&/might be a Fairy/.test(T214)&&!/always wore a light-coloured dress\. Some people thought/.test(T214))add('214 Fairy light-coloured dress missing',k);
if(s.plan.papa&&/might be a witch/.test(T214)&&!/always wore a black dress/.test(T214))add('214 witch black dress missing',k);
if(/RASPBERRY RIPPLE!/.test(T214))add('214 raspberry shouted at parents',k);
if(s.plan.papa&&/raspberry nipple/.test(T214)&&!/\"Raspberry ripple\?\" said /.test(T214))add('214 Mum raspberry ripple question missing',k);
if(!s.plan.papa&&/raspberry nipple/.test(T214)&&!/\"Raspberry ripple\?\" said Sam\./.test(T214))add('214 Sam raspberry ripple question missing',k);
}}
{ // 215: V4.167 - Laurence teddy notes: rowing boat exchange, shop short walk, sprinkles poured, clear Sandy Cove/Motor Boat signpost no footprints swap, Mama followed sign, tired big hug bed cuddle close.
if(bk==='teddy'&&s.plan&&s.plan.place==='beach'&&s.plan.papa){const T215=P.join(' ');
if(!/This is our rowing boat/.test(T215))add('215 rowing boat line missing',k);
if(!/I like it/.test(T215)||!/over there is our motor boat/.test(T215))add('215 motor boat exchange missing',k);
if(/ice-cream shop (?:was|is) just over there/.test(T215))add('215 shop just over there stands',k);
if(/tiny rain waiting to fall/.test(T215))add('215 sprinkles tiny rain stands',k);
if(/signs had swapped round|Footprints do not swap/.test(T215))add('215 swapped signpost stands',k);
if(!/One sign said Sandy Cove\. The other sign said (?:Motor Boat|Home)\./.test(T215))add('215 clear signpost missing',k);
if(!/followed the sign to take them to the (?:motor boat|way home)/.test(T215))add('215 followed sign missing',k);
if(s.plan.ending==='dance'&&!/(?:were|was) tired and .* was safe\. .* gave (?:them|him|her) a big hug and put (?:them|him|her) to bed\./.test(T215))add('215 tired hug bed close missing',k);
if(s.plan.ending==='dance'&&!/cuddled .* as (?:she|he) was falling asleep/.test(T215))add('215 cuddle falling asleep missing',k);
}}
{ // 216: V4.168 - treasure beach corner: no bolted tries, magic not announced, child finds, Clem hands/chocolate, farewell shown.
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'){const T216=P.join(' ');
if(/counted the ten steps backwards|tried to pull it out all alone|hundred years, under a stone/.test(T216))add('216 bolted treasure try stands',k);
if(/magic, or whatever it was, seemed to work/.test(T216))add('216 magic announced',k);
if(/close to the station/.test(T216))add('216 station seed stands',k);
if(/(?:Mum|Papa|Gina) felt something hard/.test(T216))add('216 grown-up finds chest',k);
if(/Clem wound it up|Clem had a chocolate coin/.test(T216))add('216 Clem hands/chocolate',k);
if(/had had a lovely day, and a lovely adventure/.test(T216))add('216 farewell announced',k);
}}
{ // 217: V4.169 - Laurence: do not write Mama, not used in the UK; Mum where role, name where named.
const T217=P.join(' ');
if(/\bMama\b/.test(T217))add('217 Mama stands in story',k);
if(s.plan&&s.plan.papa==='Mama')add('217 plan papa is Mama',k);
}
{ // 218: V4.170 - Laurence treasure reader notes + register class: too many littles (town harbour, motor boat), unusual line carried from teddy, beach grew nearer, treasure map with clues named, sing it not sing them, signpost after the second singing (P15 was completely out of place), Clem crab song rapid pincer clicks not gentle swaying, boat cut quickly through the water, echo/keepsake cut. Register: too goodie-goodie, everything small gentle calm nice is boring - no gentle swaying tune, no hearts full, in any story.
const T218=P.join(' ');
if(/gentle, swaying tune|hearts were full/.test(T218))add('218 goodie-goodie dance register',k);
if(bk==='treasure'){if(/little harbour|little motorboat|half the fun|sand grew nearer|sing them again|shall we sing them|keepsake|still loved to explore/.test(T218))add('218 treasure littles/old line stands',k);
if(/It's a map!/.test(T218))add('218 just a map, not treasure map with clues',k);
const si218=P.findIndex(t218=>/signpost stood/.test(t218)),ri218=P.findIndex(t218=>/X marks the spot.*again/.test(t218));
if(si218>=0&&ri218>=0&&si218<ri218)add('218 treasure signpost before second singing, out of place',at(si218));
if(s.plan&&s.plan.place==='beach'&&/Say it again, please/.test(T218)&&!/mind the cliffs/i.test(T218))add('218 say-it-again with nothing missed',k);
if(s.plan&&s.plan.place==='beach'&&s.plan.transport==='boat'&&!/boat cut quickly through the water/.test(T218)&&/motored home/.test(T218))add('218 boat home does not cut quickly',k)}}
{ // 219: V4.171 - Mr Claws never confirmed, December never explained (Laurence 2026-12-15).
const T219=P.join(' ');
if(/Mr Claws/.test(T219)&&/Father Christmas|Santa|delivers presents|busy in December because/.test(T219))add('219 Mr Claws confirmed/December explained',k);
if(/Mr Claws/.test(T219)&&!/Ho ho ho/.test(T219))add('219 Mr Claws without Ho ho ho intro',k);
if(/Mr Claws/.test(T219)&&/very long nails|hand with long nails/.test(T219))add('219 Mr Claws long nails noticed',k); // V4.172: no long nails to be seen
if(/Mr Claws/.test(T219)&&!/Right back to when I was a maybe\./.test(T219))add('219 maybe beat missing',k); // V4.175 Laurence: Gina says maybe; He has always been grown up cut, the maybe carries it
if(/Mr Claws/.test(T219)&&/when I was a baby|A maybe\?/.test(T219))add('219 baby/maybe mishearing stands',k);
if(/Mr Claws/.test(T219)&&/since they were children/.test(T219))add('219 Mr Claws young then stands',k);
if(bk==='treasure'&&s.plan&&s.plan.place==='beach'&&/Mr Claws/.test(T219)&&/said Clem|Clem said|Clem sang|magic beach|scuttled sideways home/.test(T219))add('219 Clem talks beside Mr Claws treasure beach',k);
}
{ // 220: V4.173 - Gina is a friend looking after the children today, not their mum, not living there (Laurence 2026-12-15); no bolted cross return; no So They.
const T220=P.join(' ');
if(/Gina was the grown-up who lived with|Gina slept in the (?:front|back) bedroom/.test(T220))add('220 Gina living there stands',k);
if(/\bSo They\b|\bAnd They\b|\bBut They\b/.test(T220))add('220 capital They mid-sentence',k);
if(/felt cross, just for a minute\.[^.]*hungry, and it was still hidden/.test(T220))add('220 bolted cross-and-hungry return',k);
}
{ // 229: V4.183/V4.186 - Laurence's special stories in the engine: built only with their own cast shape, a second grown-up and a witch-kind grown-up; never picked for you, never the wrong cast in the roles. The jungle explains nothing; the lessons explain the Easy there and only there; goodnight last.
const T229=P.join(' ');
if(['jungleriver','firstlesson','firstlessonone'].includes(bk)){
 if(!/POP!/.test(T229))add('229 special story without POP',k);
 if(!/^Goodnight,/.test(P[P.length-1]||''))add('229 special goodnight not last',at(P.length-1));
 if(/\{\w+\}/.test(T229))add('229 special token left standing',k);
 if(bk==='jungleriver'&&!/Hold tight\. Look up\. One step at a time\./.test(T229))add('229 bridge words missing',k);
 if(bk==='jungleriver'&&/travelling into the future|Easy come, easy go/.test(T229))add('229 jungle explains the disappearance',k);
 if((bk==='firstlesson'||bk==='firstlessonone')&&!/Easy come, easy go\. They come easily, and they go easily\./.test(T229))add('229 lesson Easy unexplained',k);
 if((bk==='firstlesson'||bk==='firstlessonone')&&!/Perhaps it was a witch/.test(T229))add('229 perhaps it was a witch missing',k);
}
if(!['jungleriver','firstlesson','firstlessonone'].includes(bk)&&/Easy come, easy go\. They come easily/.test(T229))add('229 Easy explained outside the lesson',k);
}
{ // 230: V4.184 - the new mill: the original lesson story is the standard. Generated must stay very close, fitted to the cast: little girls/boys/children, both girls/boys counted, a man/woman appeared before the name, a sister's or brother's hand, Girls!/Boys! cried. Flattened forms (since they were children, both of them counted where both are girls or boys) are faults.
const T230=P.join(' ');
if(bk==='firstlesson'){
 if(!/since they were little (girls|boys|children)\./.test(T230))add('230 lesson mill: little ones flattened',k);
 if(!/both (girls|boys|of them) counted\./.test(T230))add('230 lesson mill: both counted flattened',k);
 if(!/A (man|woman) appeared\./.test(T230))add('230 lesson mill: lost grown-up named before appearing',k);
 if(!/grabbed (her|his) (sister|brother)'s hand\./.test(T230))add('230 lesson mill: sibling hand lost',k);
 if(!/"(Girls!|Boys!|[A-Z][a-z]+! [A-Z][a-z]+!)"/.test(T230))add('230 lesson mill: recognition cry lost',k);
 if(!/and the First Lesson$/.test(s.title||''))add('230 lesson mill: title not the original shape',k);
}}
{ // 231: V4.185 - the jungle mill: the original jungle story is the standard. Generated must stay very close, fitted to the cast: close to the sea, the witch was their friend (mum/dad fitted), both girls/boys, the girls/boys in the tent, Mr Buttons named alone, one hand from each girl/boy. Flattened forms (both children, the children slept, Mr Buttons, her teddy) are faults.
const T231=P.join(' ');
if(bk==='jungleriver'){
 if(!/picturesque town that was close to the sea\./.test(T231))add('231 jungle mill: close to the sea lost',k);
 if(!/was their (friend|mum|dad)\./.test(T231))add('231 jungle mill: witch relation lost',k);
 if(/both children/.test(T231))add('231 jungle mill: girls/boys flattened to children',k);
 if(!/both (girls|boys|of them)/.test(T231))add('231 jungle mill: both ones lost',k);
 if(/Mr Buttons, (her|his) teddy/.test(T231))add('231 jungle mill: teddy added after Mr Buttons',k);
 if(!/and the River in the Jungle$/.test(s.title||''))add('231 jungle mill: title not the original shape',k);
}}
{ // 232: V4.186 - the one-child lesson mill: the retold one-child original is the standard. Exactly one child in the plan and cast; a young woman/man, a little girl/boy, one chair facing the table, every lost toy the one child's own, the pencil rolling towards the witch, the witch counting with her/him, "Can people be Easys too?" unanswered, a man/woman appeared before the name, and the title in the original shape. A second child standing in the story is a fault.
const T232=P.join(' ');
if(bk==='firstlessonone'){
 if(!s.plan||(s.plan.heroes||[]).length!==1||(s.plan.cast||[]).length!==3)add('232 one-child lesson cast shape lost',k);
 if(!/there was a young (woman|man) called/.test(T232))add('232 one-child lesson young one flattened',k);
 if(!/since (she|he) was a little (girl|boy)\./.test(T232))add('232 one-child lesson little one flattened',k);
 if(!/One chair stood facing the table\./.test(T232))add('232 one-child lesson chair lost',k);
 if(!/rolling towards [A-Z]/.test(T232))add('232 one-child lesson pencil return lost',k);
 if(!/counted with (her|him)\./.test(T232))add('232 one-child lesson counting together lost',k);
 if(!/Can people be Easys too\?/.test(T232))add('232 one-child lesson question lost',k);
 if(!/A (man|woman) appeared\./.test(T232))add('232 one-child lesson lost grown-up named before appearing',k);
 if(!/and the First Lesson$/.test(s.title||''))add('232 one-child lesson title not the original shape',k);
}}
{ // 233: V4.187 - Lost Teddy through the new mill, all eight cast shapes (at least one person, up to two children and two grown-ups). Each shape its own excellent story: retellings of the beach telling where it honestly reduces, new stories for the grown-up-only shapes where the teddy is the grown-up's own, kept since childhood. Exact cast shape in the plan, beach place, refrain three times with the third changed, Sam says Teddy not Mr Buttons, signpost signs, one finger click beside the magic where a grown-up comes, goodnight last, no tokens, no Mama, no Shhh.
const T233=P.join(' ');
const SH233={teddy2c2a:[2,2],teddy2c1a:[2,1],teddy1c2a:[1,2],teddy2c:[2,0],teddy1c1a:[1,1],teddy2a:[0,2],teddy1c:[1,0],teddy1a:[0,1]};
if(SH233[bk]){
 const sh=SH233[bk];
 if(!s.plan||(s.plan.heroes||[]).length!==sh[0]||(s.plan.cast||[]).length!==sh[0]+sh[1])add('233 teddy mill cast shape lost',k);
 if(!s.plan||s.plan.place!=='beach')add('233 teddy mill place not beach',k);
 if((T233.match(/Tiptoe, tiptoe, quiet as a mouse/g)||[]).length!==3)add('233 teddy refrain not three times',k);
 if(!/We found Mr Buttons, and we found a friend!/.test(T233))add('233 teddy third refrain not changed',k);
 if(!/I made the castle and the bed for Teddy too\./.test(T233))add('233 Sam does not say Teddy',k);
 if(/I made the castle and the bed for Mr Buttons/.test(T233))add('233 Sam knows the name Mr Buttons',k);
 if(!/One sign said Mr Buttons\. The other sign said Sandy Cove\./.test(T233))add('233 teddy signpost signs lost',k);
 if(sh[1]>0&&!/clicked (her|his) fingers\. One sign said Mr Buttons/.test(T233))add('233 teddy click beside magic lost',k);
 if(!/A cuddle lent is a friend made/.test(T233))add('233 cuddle lent line lost',k);
 if(!/raspberry nipple/.test(T233)||!/Raspberry ripple/.test(T233))add('233 raspberry ripple payoff lost',k);
 if(!/Shout nicely, and we shall get there/.test(T233))add('233 shout nicely lost',k);
 if(sh[0]===0&&!/had kept him since (he|she) was a (boy|girl)\./.test(T233))add('233 grown-up teddy not kept since childhood',k);
 if(/\{\w+\}|\bMama\b|Shhh/.test(T233))add('233 token/Mama/Shhh stands',k);
 if(!/Goodnight\.$/.test(P[P.length-1]||''))add('233 teddy goodnight not last',at(P.length-1));
 if(!/and the Lost Teddy$/.test(s.title||''))add('233 teddy title not the original shape',k);
}}
{ // 234: V4.188 - Lost Teddy rewritten fresh, whole story each shape. Laurence: the V4.187 mill story did not read as smoothly as the lesson and the jungle because it was rebuilt from old pieces. Fresh anchors stand: best-friend wish where a child carries it, Mr Buttons left facing the sea or the water, castle bed exactly teddy-sized, Sam chosen, goodnight last. Old seam furniture must not return: tidy children, bunk beds, bedroom roll-call, ice-cream catalogue orders.
const T234=P.join(' ');
const SH234={teddy2c2a:[2,2],teddy2c1a:[2,1],teddy1c2a:[1,2],teddy2c:[2,0],teddy1c1a:[1,1],teddy2a:[0,2],teddy1c:[1,0],teddy1a:[0,1]};
if(SH234[bk]){
 const sh=SH234[bk];
 if(sh[0]>0&&!/I wish I had a best friend/.test(T234))add('234 teddy fresh best-friend wish lost',k);
 if(!/facing the (sea|water)/.test(T234))add('234 teddy fresh left facing the sea lost',k);
 if(!/(exactly the size of a teddy|exactly teddy-sized)/.test(T234))add('234 teddy fresh castle bed size lost',k);
 if(!/They had chosen each other/.test(T234))add('234 teddy fresh choosing lost',k);
 if(/tidy (children|girl|boy)|bunk beds|slept in the (back|front) bedroom|Blueberry and mint for me|Tub or cone/.test(T234))add('234 teddy old seam furniture returned',k);
 if(!/Goodnight\.$/.test(P[P.length-1]||''))add('234 teddy fresh goodnight not last',at(P.length-1));
}}
{ // 235: V4.189 - Treasure Hunt rewritten fresh, whole story each shape, exactly the same process as Lost Teddy (Laurence, 2026-12-17). Fresh anchors stand: Mr Claws and December never explained, Clem the real crab, Kerry's named on the tour and in the clue, X refrain with the third changed, signpost Treasure and Sandy Cove, cave mouth like an X, note please share, dear animals never pointed at, goodnight last. Old seam furniture must not return: bedroom roll-call, bath-songs unpaid, ice-cream catalogue.
const T235=P.join(' ');
const SH235={treasure2c2a:[2,2],treasure2c1a:[2,1],treasure1c2a:[1,2],treasure2c:[2,0],treasure1c1a:[1,1],treasure2a:[0,2],treasure1c:[1,0],treasure1a:[0,1]};
if(SH235[bk]){
 if(!/Mr Claws/.test(T235))add('235 treasure fresh Mr Claws lost',k);
 if(!/very busy in December/.test(T235))add('235 treasure fresh December lost',k);
 if((T235.match(/Kerry's Ice Cream Shop/g)||[]).length<2)add('235 treasure fresh Kerry not named twice',k);
 if(!/Count ten steps from Kerry's Ice Cream Shop towards the sea/.test(T235))add('235 treasure fresh first clue lost',k);
 if((T235.match(/X marks the spot/g)||[]).length<5)add('235 treasure fresh refrain lost',k);
 if(!/And we found the lot/.test(T235))add('235 treasure fresh third refrain lost',k);
 if(!/One sign said Treasure/.test(T235)||!/Sandy Cove/.test(T235))add('235 treasure fresh signpost lost',k);
 if(!/shaped like an X/.test(T235))add('235 treasure fresh X cave lost',k);
 if(!/please share what's in my treasure chest/.test(T235))add('235 treasure fresh sharing note lost',k);
 if(!/very dear to him|Very dear ones/.test(T235))add('235 treasure fresh dear animals lost',k);
 if(/slept in the (back|front) bedroom|single beds|Blueberry and mint|Tub or cone/.test(T235))add('235 treasure old seam furniture returned',k);
 if(!/Goodnight\.$/.test(P[P.length-1]||''))add('235 treasure fresh goodnight not last',at(P.length-1));
{ // 236: V4.190 - Treasure Hunt redo, premise first (Laurence, 2026-12-17: no adventure introduced, Papa had come too to what, wants with no introduction). Every shape: the beach trip and Mr Claws' promised guided tour stand in the first three paragraphs, before any want; nobody 'had come too' to an undefined place; the grown-up is introduced in relation to the trip.
const T236=P.join(' '),OPEN236=P.slice(0,3).join(' ');
if(SH235[bk]){
 if(!/guided tour/.test(OPEN236))add('236 treasure premise not in opening',k);
 if(!/beach/.test(OPEN236))add('236 treasure beach not in opening',k);
 if(/had come too/.test(T236))add('236 treasure had come too undefined',k);
 const wi236=P.findIndex(t236=>/wanted|want to|wants/.test(t236)),pi236=P.findIndex(t236=>/guided tour/.test(t236));
 if(wi236>=0&&pi236>=0&&wi236<pi236)add('236 treasure want before premise',at(wi236));
}}
}}
{ // 237: V4.191 - Treasure Hunt 2 children 2 grown-ups only, rewritten fresh (Laurence, 2026-12-17: that morning undefined, why Gina looking after them if Papa was there, what motor boat). The day is defined, both grown-ups have a reason, the boat is introduced before use.
const T237=P.join(' '),OPEN237=P.slice(0,4).join(' ');
if(bk==='treasure2c2a'){
 if(!/Saturday in the summer holidays/.test(OPEN237))add('237 treasure day not defined',k);
 if(/That morning/.test(T237))add('237 treasure that morning undefined',k);
 if(!/arranged the tour/.test(OPEN237))add('237 treasure guide grown-up reason lost',k);
 if(!/looking after/.test(OPEN237))add('237 treasure second grown-up reason lost',k);
 if(!/kept a small motor boat tied to the harbour wall/.test(OPEN237))add('237 treasure boat not introduced before use',k);
 if(/was looking after [^.]*\. [^.]*was taking them/.test(OPEN237))add('237 treasure looking after doubled',k);
}}
{ // 238: V4.192 - Laurence additions and coin continuity. Papa was also looking after them that day; on Saturday he did not need to go to work; Papa and Gina had been friends for years. (Clem coin sequence superseded V4.194: coin cut.)
const T238=P.join(' '),OPEN238=P.slice(0,4).join(' ');
if(bk==='treasure2c2a'){
 if((OPEN238.match(/looking after/g)||[]).length!==1||/was also looking after/.test(OPEN238))add('238 treasure looking after not once',k);
 if(!/had been friends for years/.test(OPEN238))add('238 treasure grown-ups friendship lost',k);
 if(!/It was Saturday, so (he|she) did not need to go to work/.test(OPEN238))add('238 treasure Saturday work lost',k);
}}
{ // 239: V4.193 - Laurence reader notes: "An old sock" is not a sentence; "open it carefully, in the right order" means nothing. Proper sentences in treasure2c2a; sibling bottle fragments fixed in treasure2c and treasure1c.
const T239=P.join(' ');
if(/^treasure/.test(bk)){
 if(/Crisp packets\. An old sock\./.test(T239))add('239 treasure sock fragment returned',k);
 if(/Carefully, and in the right order/.test(T239))add('239 treasure right-order opening returned',k);
 if(/\. A bottle\. Green and cloudy/.test(T239))add('239 treasure bottle fragment returned',k);
}}
{ // 240: V4.194 - Laurence reader notes on treasure2c2a, applied as classes: cut "They could not sing..." (grown-up still reads first), refrain sung for Mr Claws not Clem, Clem coin cut in every Treasure shape. Clem pool wave may remain.
const T240=P.join(' ');
if(/^treasure/.test(bk)){
 if(/could not sing words|cannot sing words/.test(T240))add('240 treasure could-not-sing returned',k);
 if(/loud enough for Clem to hear|nobody was listening except Clem|Clem was not judging/.test(T240))add('240 treasure refrain audience Clem returned',k);
 if(/Clem's coin|one more for Clem|coin by Clem|for Clem's pool|left by Clem's pool/.test(T240))add('240 treasure Clem coin returned',k);
}}
{ // 241: V4.195 - Treasure Hunt 2 children 2 grown-ups regenerate-check-fix clean loop (Laurence, 2026-12-17: regenerate, check it and fix mistakes, repeat until there are no mistakes, then show me). No unused introductions, no vanishing objects, honest geography and sequence, both grown-ups present to the goodnight.
const T241=P.join(' ');
if(bk==='treasure2c2a'){
 if(/always spotted mistakes|loved children, even when|long queue stood|rubbish on his beach|went back to the shop|Underneath lay the second clue|It might help/.test(T241))add('241 treasure clean-loop fault returned',k);
 if(!/sack over one shoulder/.test(T241)||!/empty bottle in his sack/.test(T241))add('241 treasure sack or bottle lost',k);
 if(!/walked back towards the boat/.test(T241)||!/went on to the shop/.test(T241))add('241 treasure geography lost',k);
 if(!/Painted on the underside of the pebble/.test(T241)||!/Maps like that sometimes answer a song/.test(T241))add('241 treasure clue or song reason lost',k);
 if(!/had been pulled up in the shadows/.test(T241)||!/sand beside the boat/.test(T241))add('241 treasure rowing boat or dig place lost',k);
 if(!/one coin for/.test(T241)||!/Everybody put a chocolate coin in a pocket/.test(T241))add('241 treasure coins not shared and pocketed',k);
 if(!/packed the towels, the map, the music box, the golden key and the empty coin bag/.test(T241))add('241 treasure packing lost',k);
 if(!/At the path, Mr Claws stopped and waved/.test(T241)||!/untied the rope and pushed the boat/.test(T241))add('241 treasure parting or boat return lost',k);
 if(!/tucked the blankets in on one side/.test(T241)||!/tucked them in on the other/.test(T241)||!/"Goodnight," said/.test(T241))add('241 treasure both grown-ups close lost',k);
}}
{ // 242: V4.196 - Laurence comments on Treasure Hunt 2 children 2 grown-ups: P3 two adults in the house first, Gina friend of the family arranged the beach tour, then her description; Frankie wants something unexpected, Flora something unusual; no right-order or sharing want announced.
const T242=P.join(' ');
if(bk==='treasure2c2a'){
 if(!/There were two adults in the house,/.test(P[2]||''))add('242 treasure two adults opening lost',k);
 if(/right order|shared days were the best|Shared treasure|Nothing missed/.test(T242))add('242 treasure right-order or sharing want returned',k);
 if(!/wanted the tour to show something unexpected/.test(T242)||!/wanted something unusual/.test(T242))add('242 treasure unexpected/unusual wants lost',k);
 if(!/Nothing unexpected yet/.test(T242)||!/Nothing unusual either/.test(T242))add('242 treasure wants not carried through tour',k);
}}
{ // 243: V4.197 - Treasure Hunt single adult rewritten from scratch (Laurence, 2026-12-17). One adult in the house, looking after said once, wants unexpected/unusual, no Clem coin, objects packed, goodnight last.
const T243=P.join(' ');
if(bk==='treasure2c1a'){
 if(!/(had come to the house that morning|lived with)/.test(P[2]||''))add('243 treasure single adult opening lost',k);
 if((T243.match(/looking after/g)||[]).length!==1)add('243 treasure looking after doubled or lost',k);
 if(!/wanted the tour to show something unexpected/.test(T243)||!/wanted something unusual/.test(T243))add('243 treasure wants lost',k);
 if(/Clem's coin|one more for Clem|right order|shared days were the best/.test(T243))add('243 treasure cut fault returned',k);
 if(!/empty chest stayed in the cave/.test(T243)||!/packed the towels, the map and the note/.test(T243))add('243 treasure packing lost',k);
 if(!/Goodnight\."$/.test(P[P.length-1]||''))add('243 treasure goodnight not last',k);
}}
{ // 244: V4.198 - Claude check of V4.197 single-adult Treasure (Laurence, 2026-12-17: fix the mistakes, regenerate, send regenerated version to Claude). Mr Claws introduced before use, one clue on map under drawing, second under pebble, bag set down/unpacked, note packed, visitor/tea consistent, life jackets once, bottle handed over, eight coins two each.
const T244=P.join(' ');
if(bk==='treasure2c1a'){
 if(/to meet Mr Claws/.test(P[1]||''))add('244 Mr Claws used before introduced',k);
 if(/clues written to the side|first clue under the words/.test(T244))add('244 clue places inconsistent',k);
 if(!/Under the drawing, one clue was written/.test(T244)||!/second clue/.test(T244))add('244 clue trail lost',k);
 if(!/set the beach bag down beside it/.test(T244)||!/took the towels and sandwiches out of the beach bag/.test(T244))add('244 beach bag flow lost',k);
 if(!/packed the towels, the map and the note/.test(T244))add('244 chest note not packed',k);
 if((T244.match(/life jackets/gi)||[]).length>3)add('244 life jackets repeated',k);
 if(!/handed the bottle to/.test(T244))add('244 bottle not handed over',k);
 if(!/eight coins/.test(T244))add('244 eight coins lost',k);
}}
{ // 245: V4.199 - Claude check of V4.198 single-adult Treasure: no mistakes, two wording points. Arranged a beach tour (not the, before the tour is mentioned) with no guided-tour repeat; goodnight whispered to match sweet dreams.
const T245=P.join(' ');
if(bk==='treasure2c1a'){
 if(/arranged the beach tour|promised them a guided tour/.test(T245))add('245 beach tour wording returned',k);
 if(!/arranged a beach tour with Mr Claws/.test(T245))add('245 arranged a beach tour lost',k);
 if(!/\"Sweet dreams,[^"]*" whispered \S+\. \"Goodnight\.\"$/.test(P[P.length-1]||''))add('245 goodnight not joined last',k);
}}
{ // 246: V4.200 - Treasure Hunt next two shapes fresh originals (Laurence, 2026-12-17): 1 child 2 grown-ups and 2 children alone, mill until free of mistakes, both to Claude. Mr Claws introduced before use, looking after once, wants unexpected/unusual, one clue on map, note packed, coins two each.
const T246=P.join(' ');
if(bk==='treasure1c2a'||bk==='treasure2c'){
 if(/to meet Mr Claws|clues written to the side|Clem's coin|arranged the beach tour/.test(T246))add('246 treasure next-shape fault returned',k);
 if(!/arranged a beach tour/.test(T246)||!/wanted the tour to show something unexpected/.test(T246)||!/wanted something unusual/.test(T246))add('246 treasure next-shape opening or wants lost',k);
 if(!/Under the drawing, one clue was written/.test(T246)||!/second clue/.test(T246))add('246 treasure clue trail lost',k);
 if(!/packed the towels, the map and the note/.test(T246)||!/empty chest stayed in the cave/.test(T246))add('246 treasure packing lost',k);
 if(bk==='treasure1c2a'&&((T246.match(/looking after/g)||[]).length!==1||!/eight coins/.test(T246)))add('246 treasure 1c2a looking-after or coins lost',k);
 if(bk==='treasure2c'&&!/six coins/.test(T246))add('246 treasure 2c coins lost',k);
 if(!/Goodnight[,.]" (she|he) (said|whispered)\."$/.test(P[P.length-1]||''))add('246 treasure goodnight not last',k);
}}
{ // 247: V4.201 - Claude corrections for Treasure Hunt next two shapes, checked cold by Muse (hands, handovers, who knows what). Bottle handed over before the request; lone singer; both grown-ups whisper; paper into the map-holder's hand; music box under one arm after coins pocketed, kitchen table, fetched, key handed over; child does not know the animals; goodnight inside the whisper.
const T247=P.join(' ');
if(bk==='treasure1c2a'){
 if(!/handed the bottle to/.test(T247)||!/I will sing the words again/.test(T247))add('247 treasure 1c2a bottle or singer lost',k);
 if(!/\"Goodnight,\" whispered/.test(P[P.length-1]||''))add('247 treasure 1c2a goodnight not whispered',k);
}
if(bk==='treasure2c'){
 if(/carried nothing, because the treasure/.test(T247)||/very dear to him/.test(T247))add('247 treasure 2c old fault returned',k);
 if(!/tucked it under one arm/.test(T247)||!/music box on the kitchen table/.test(T247)||!/fetched the music box from the kitchen/.test(T247))add('247 treasure 2c music box journey lost',k);
 if(!/I do not know/.test(T247)||!/\"Goodnight\.\"$/.test(P[P.length-1]||''))add('247 treasure 2c animals or goodnight lost',k);
}}
{ // 248: V4.202 - Treasure Hunt remaining four shapes brand new rewrites (Laurence, 2026-12-17): 1c1a, 2a, 1c, 1a, mill until no mistakes, Claude to check and send corrected versions back.
const T248=P.join(' ');
if(['treasure1c1a','treasure2a','treasure1c','treasure1a'].includes(bk)){
 if(/to meet Mr Claws|clues written to the side|Clem's coin|arranged the beach tour|right order/.test(T248))add('248 treasure remaining-shape fault returned',k);
 if(!/arranged a beach tour/.test(T248)||!/wanted the tour to show something unexpected/.test(T248)||!/wanted something unusual/.test(T248))add('248 treasure remaining-shape opening or wants lost',k);
 if(!/Under the drawing, one clue was written/.test(T248)||!/second clue/.test(T248))add('248 treasure clue trail lost',k);
 if(!/packed the towels, the map and the note/.test(T248)||!/empty chest stayed in the cave/.test(T248))add('248 treasure packing lost',k);
 if(bk==='treasure1c1a'&&((T248.match(/looking after/g)||[]).length!==1||!/six coins/.test(T248)))add('248 treasure 1c1a looking-after or coins lost',k);
 if(bk==='treasure2a'&&!/six coins/.test(T248))add('248 treasure 2a coins lost',k);
 if((bk==='treasure1c'||bk==='treasure1a')&&!/four coins/.test(T248))add('248 treasure lone-shape coins lost',k);
 if(!/Goodnight[,.]\" (she|he) whispered\.\"$/.test(P[P.length-1]||'')&&!/Goodnight\.\"$/.test(P[P.length-1]||'')&&!/Goodnight\.$/.test(P[P.length-1]||''))add('248 treasure goodnight not last',k);
}}
{ // 249: V4.203 - Treasure Hunt remaining four shapes, Claude corrections (Laurence, 2026-12-17).
const T249=P.join(' ');
if(bk==='treasure2a'){
 if(/friend of the family/.test(T249)||!/had come to \S+'s house that morning/.test(T249))add('249 treasure 2a house or family fault returned',k);
 if(/sang it back at once/.test(T249)&&!/^\S+ sang it back at once/m.test(P[23]||''))add('249 treasure 2a reader sings back',k);
}
if(bk==='treasure1c'||bk==='treasure1a'){
 if(/sang it back|where everybody could see it|Everybody put their chocolate coins/.test(T249))add('249 treasure lone everybody or sang-back returned',k);
 if(!/They both put their chocolate coins in a pocket/.test(T249))add('249 treasure lone coins not both',k);
}
if(bk==='treasure1c'){
 if(!/next time," said Mr Claws/.test(T249)||!/wondered what animals Mr Claws had/.test(T249)||/mumbled/.test(T249))add('249 treasure 1c speaker or bedtime fault returned',k);
 if((T249.match(/all the way/g)||[]).length>1)add('249 treasure 1c all the way twice',k);
}
if(bk==='treasure1a'){
 if(!/smiled at his ordinary short nails/.test(T249)||!/How long have we known each other/.test(T249)||!/nobody there to see/.test(T249))add('249 treasure 1a nails maybe or bedtime fault returned',k);
 if(/looked for long nails|You seem very old|take (herself|himself) across|out of the beach bag and set it on the table/.test(T249))add('249 treasure 1a old fault returned',k);
}}
{ // 250: V4.204 - Treasure Hunt one child, Claude wording point (Laurence, 2026-12-17).
if(bk==='treasure1c'){
 const T250=P.join(' ');
 if((T250.match(/eyes closed/g)||[]).length>1||!/drifted off, \S+ wondered what animals Mr Claws had/.test(T250))add('250 treasure 1c eyes closed twice returned',k);
}}
{ // 251: V4.205 - Treasure Hunt earlier shapes fixed (Laurence, 2026-12-17: fix them). Two children two grown-ups: looking after said once, clear roles. Two children one grown-up: no Next twice, whispered not three times. Same wording classes in sibling shapes; bottle handed over.
const T251=P.join(' ');
if(/^treasure/.test(bk)){
 for(let i251=1;i251<P.length;i251++)if(/^Next /.test(P[i251-1])&&/^Next /.test(P[i251]))add('251 treasure Next twice running',at(i251));
 if(((P[P.length-1]||'').match(/whispered/g)||[]).length>2)add('251 treasure whispered three times in last paragraph',k);
}
if(bk==='treasure2c2a'){
 if((T251.match(/looking after/g)||[]).length!==1||/was also looking after/.test(T251))add('251 treasure 2c2a looking after doubled or lost',k);
 if(!/arranged a beach tour with Mr Claws/.test(P[2]||'')||!/was looking after/.test(P[3]||''))add('251 treasure 2c2a roles not clear',k);
}
if(bk==='treasure2c1a'){
 if(!/On the way, they passed Kerry's Ice Cream Shop/.test(T251))add('251 treasure 2c1a Kerry wording lost',k);
 if(!/handed the bottle to/.test(T251))add('251 treasure 2c1a bottle not handed over',k);
 if(!/\"Sweet dreams,[^"]*" whispered \S+\. \"Goodnight\.\"$/.test(P[P.length-1]||''))add('251 treasure 2c1a goodnight not joined',k);
}}
{ // 252: V4.206 - Claude check of all eight V4.205 Treasure shapes: seven clean, two children two grown-ups corrected to match. Mr Claws introduced before use, a beach tour arranged, life jackets once, beach bag accounted for, cork in sack, one clue under the drawing, ten coins two each, note and empty coin bag packed, empty chest left, both grown-ups whisper.
if(bk==='treasure2c2a'){
 const T252=P.join(' ');
 if(/Mr Claws/.test(P[1]||'')||!/arranged a beach tour with Mr Claws/.test(P[2]||''))add('252 treasure 2c2a Mr Claws used before introduced',k);
 if((T252.match(/life jackets/gi)||[]).length!==3||/Life jackets went on first/.test(T252))add('252 treasure 2c2a life jackets said too often',k);
 if(!/beach bag sat at their feet/.test(T252)||!/carried the beach bag up the sand/.test(T252)||!/set the beach bag down beside it/.test(T252)||!/took the towels and sandwiches out of the beach bag/.test(T252))add('252 treasure 2c2a beach bag not accounted for',k);
 if(!/put the cork and the empty bottle in his sack/.test(T252))add('252 treasure 2c2a cork not in sack',k);
 if(!/Under the drawing, one clue was written/.test(T252)||/clues written to the side|With clues|follow the clues|first clue/.test(T252))add('252 treasure 2c2a clue places wrong',k);
 if(/junction\. \S+ carried the beach bag\./.test(T252))add('252 treasure 2c2a stray bag sentence at junction',k);
 if(!/There were ten coins, two each for/.test(T252)||!/Everybody put their chocolate coins in a pocket/.test(T252))add('252 treasure 2c2a coins not two each',k);
 if(!/packed the towels, the map and the note/.test(T252)||!/empty coin bag too/.test(T252)||!/empty chest stayed in the cave/.test(T252))add('252 treasure 2c2a packing incomplete',k);
 if(!/said softly/.test(P[P.length-1]||'')||!/\"Goodnight,\" whispered/.test(P[P.length-1]||''))add('252 treasure 2c2a goodnight not whispered by both',k);
}}
{ // 253: V4.207 - Claude V4.206 check wording point, fitted as a class across all eight Treasure shapes: coins counted in one sentence, there were N coins, two each for the cast and Mr Claws; never there were twice, never so there were.
if(/^treasure/.test(bk)){
 const T253=P.join(' ');
 if(!/There were (ten|eight|six|four) coins, two each for [^.]*Mr Claws\./.test(T253))add('253 treasure coins not counted two each in one sentence',k);
 if(/coins\. There were two for|coins, so there were two for/.test(T253))add('253 treasure coins there-were twice',k);
}}
{ // 254: V4.208 - Lost Duckling all eight cast shapes brand new rewrites through the mill: river, Grandpa Vole deaf, name game, search before tour, waddle refrain three times third changed, signpost Mummy/Waterfall, one click beside shimmering footprints, tour signs read before wrong names, penny pond proverb, goodnight last.
if(/^duckling[0-9]/.test(bk)){
 const T254=P.join(' ');
 if((T254.match(/Waddle, waddle, quack/g)||[]).length!==3)add('254 duckling refrain not three times',k);
 if((T254.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1||!/shimmer/.test(T254))add('254 duckling click not once beside shimmer',k);
 if(!/One sign said Mummy\. The other sign said Waterfall\./.test(T254))add('254 duckling signpost signs wrong',k);
 if(!/In for a penny, into a pond/.test(T254)||!/In for a penny, in for a pound/.test(T254))add('254 duckling penny proverb missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T254))add('254 duckling token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('254 duckling goodnight not last',k);
 const search254=T254.search(/search first|We search first|tour can wait/i),tour254=T254.search(/Now the tour|began the promised tour|Tour time|Now there could be a tour/i);
 if(search254<0||tour254<0||tour254<search254)add('254 duckling tour before search',k);
}}
{ // 255: V4.209 - Claude's Duckling corrections: Mummy Duck speech joined, searching datum the right way round, duckling feather yellow not white, friend introduced and greeted as known, nobody stands up unsat, jetty groans not boat, both hands once.
if(/^duckling[0-9]/.test(bk)){
 const T255=P.join(' ');
 if(/circled the post, searching\." "/.test(T255))add('255 duckling split speech',k);
 if(/mother duck flies when she searches/.test(T255))add('255 duckling datum back to front',k);
 if(/beside them lay a soft white feather/.test(T255))add('255 duckling white duckling feather',k);
 if(/bumped the jetty and groaned/.test(T255))add('255 duckling boat groaned',k);
 if(/with the duckling in both hands/.test(T255))add('255 duckling both hands twice',k);
}}
{ // 256: V4.210 - Lost Lullaby all eight cast shapes brand new rewrites through the mill.
if(/^lullaby[0-9]/.test(bk)){
 const T256=P.join(' ');
 if((T256.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('256 lullaby click not once',k);
 if(!/Lost Note/.test(T256)||!/Waterfall/.test(T256))add('256 lullaby signpost missing',k);
 if(!/La, Laa, Laaa, Laaaa|La\. Laa\. Laaa\. Laaaa/.test(T256))add('256 lullaby four notes missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T256))add('256 lullaby token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('256 lullaby goodnight not last',k);
}}
{ // 257: V4.211 - Claude's Lullaby corrections plus Grandpa Vole deaf with wrong names in the two-children shapes, as Laurence ruled: same character in every shape.
if(/^lullaby[0-9]/.test(bk)){
 const T257=P.join(' ');
 if(/Laaaa and Laaaa\.\" \"|cosiest hollow it can find\.\" \"|Dry leaves, deep and soft\.\" \"/.test(T257))add('257 lullaby split speech',k);
 if(/for the evening on (?:his|her) bike\. (?:his|her) bike leaned/.test(T257))add('257 lullaby bike lowercase or evening twice',k);
 if(/told (?:him|her) the plan/.test(T257))add('257 lullaby told her the plan',k);
 if(/held (?:his|her) coat/.test(T257))add('257 lullaby coat unmentioned',k);
 if(bk==='lullaby2c2a'||bk==='lullaby2c1a'){
  if(!/rather deaf/.test(T257))add('257 lullaby Vole not deaf',k);
  if(!/\"Betty,\" said Grandpa Vole/.test(T257)||!/\"Beads,\" said Grandpa Vole/.test(T257)||!/\"Pillow,\" said Grandpa Vole/.test(T257))add('257 lullaby tour signs not misheard',k);
  if(!/That is what I said/.test(T257))add('257 lullaby name game missing',k);
 }
}}
{ // 258: V4.212 - Clever Trick all eight cast shapes brand new rewrites through the mill.
if(/^trick[0-9]/.test(bk)){
 const T258=P.join(' ');
 if((T258.match(/clicked (?:his|her|their) fingers|clicked the fingers/g)||[]).length!==1)add('258 trick click not once',k);
 if(!/One sign said Bridge/.test(T258)||!/Waterfall/.test(T258))add('258 trick signpost missing',k);
 if(!/pantomime/.test(T258)||!/And you clapped!/.test(T258)||!/Encore!/.test(T258))add('258 trick pantomime missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T258))add('258 trick token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('258 trick goodnight not last',k);
 if((T258.match(/Tip, tap|Tap, tip/g)||[]).length!==3)add('258 trick refrain not three times',k);
}}
{ // 259: V4.213 - Lost Lullaby jetty posts wording (Claude check of V4.211); Tina and Paper accepted by Laurence as the last joke.
if(bk==='lullaby2c2a'||bk==='lullaby2c1a'){
 const T259=P.join(' ');
 if(/knocked softly against its posts/.test(T259))add('259 lullaby its posts after Betty',k);
 if(!/knocked softly against the jetty posts/.test(T259))add('259 lullaby jetty posts missing',k);
}}
{ // 260: V4.214 - The Lost Silver Bell all eight cast shapes, Claude's draft checked cold and corrected by Muse.
if(/^bell[0-9]/.test(bk)){
 const T260=P.join(' ');
 if((T260.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('260 bell click not once',k);
 if(!/Lost Bell/.test(T260)||!/Pond/.test(T260))add('260 bell signpost missing',k);
 if((T260.match(/Jingle, jangle/g)||[]).length!==3)add('260 bell refrain not three times',k);
 if(!/That is what I said/.test(T260)||!/Santa/.test(T260))add('260 bell hare or santa missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T260))add('260 bell token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('260 bell goodnight not last',k);
}}
{ // 261: V4.215 - Clever Trick, Claude corrections in (46 paragraphs). Behind-you line makes sense with no contraction in dialogue, goodbye in person in every shape, no repeated clever-at-counting or had-no-work, attributed shout, encore pronoun, promised-to-meet named, single exclamation, in a pantomime, then not when-the-tub-was-full, beds not spare beds, staying at her house plainly, walking song with a lead-in before the third refrain, wings kept folded.
if(/^trick[0-9]/.test(bk)){
 const T261=P.join(' ');
 if(/Look out for the river|clapped!!|is pantomime,|walking refrain|Wings cannot clap|had no work|spare beds in/.test(T261))add('261 trick old fault back',k);
 if(!/behind you!/.test(T261)||!/in a pantomime/.test(T261))add('261 trick corrected line missing',k);
}}
{ // 262: V4.216 - Lost Silver Bell rewritten for Santa (Laurence's decision), Claude's eight shapes checked cold and corrected by Muse. Santa by name, sleigh and reindeer, pink shells accounted for, jingle across the sky, no Mr Claws left in this telling.
if(/^bell[0-9]/.test(bk)){
 const T262=P.join(' ');
 if(/Mr Claws/.test(T262))add('262 bell mr claws left in santa telling',k);
 if(!/pink shell/.test(T262)||!/jingled across the sky/.test(T262)||!/reindeer/.test(T262))add('262 bell santa beats missing',k);
 if(/wore a dark coat and a flat brown hat/.test(T262))add('262 bell coat and hat worn indoors',k);
}}
{ // 263: V4.217 - Lost Silver Bell, Claude correction: in two children/one grown-up the bell jingles in Frankie's named pocket, not 'her pocket' straight after 'Frankie slid after her', which pointed at Flora.
if(bk==='bell2c1a'){
 const T263=P.join(' ');
 if(/slid after (?:her|him)\. The bell jingled in (?:her|his) pocket/.test(T263))add('263 bell pocket pronoun points at other child',k);
 if(!/The bell jingled in [A-Z][A-Za-z]*'s pocket all the way/.test(T263))add('263 bell named pocket missing',k);
}}
{ // 264: V4.218 - Making a Den all eight cast shapes brand new rewrites, mill until no mistakes, Claude to check.
if(/^den[0-9]/.test(bk)){
 const T264=P.join(' ');
 if((T264.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('264 den click not once',k);
 if(!/Fairy Land/.test(T264)||!/Ancient Forest/.test(T264))add('264 den signpost missing',k);
 if((T264.match(/Bit by bit, and side by side/g)||[]).length!==3)add('264 den refrain not three times',k);
 if(!/Old Owl/.test(T264)||!/Old Toad/.test(T264)||!/felt like home/.test(T264))add('264 den beats missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T264))add('264 den token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('264 den goodnight not last',k);
}}
{ // 265: V4.219 - Making a Den, Claude corrections in (58 paragraphs). Wants paid off in the snuggled-inside paragraph, floor never quite unexpected, W for a witch is Wonderful never Funny, elves small so now room to stand, children alone told their grown-ups, lone singer sang it with him, no stayed-for-tea against staying the weekend, signpost longing before another day, sandwiches and hot drinks never tea twice, they wondered where neither could say.
if(/^den[0-9]/.test(bk)){
 const T265=P.join(' ');
 if(/quite unexpected|stand for Funny|As they got smaller|made tea and drinks|There was nobody to ask/.test(T265)&&!/den1c|den1a/.test(bk))add('265 den old fault back',k);
 if(/quite unexpected|stand for Funny|got smaller|made tea and drinks/.test(T265))add('265 den old fault back',k);
 if(!/looked down the Fairy Land path with longing/.test(T265))add('265 den signpost longing missing',k);
 if(!/soft blanket of/.test(T265))add('265 den soft floor missing',k);
}}
{ // 266: V4.220 - Little Lost Alien all eight cast shapes brand new rewrites, wants paid off every shape, Claude to check.
if(/^alien[0-9]/.test(bk)){
 const T266=P.join(' ');
 if((T266.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('266 alien click not once',k);
 if(!/Reeds\. Waterfall\./.test(T266)||!/looked down the Waterfall path with longing/.test(T266))add('266 alien signpost missing',k);
 if((T266.match(/Beep, boop/g)||[]).length!==3)add('266 alien refrain not three times',k);
 if(!/Pling/.test(T266)||!/wish jar/.test(T266)||!/empty jar back/.test(T266)||!/just as .* had wanted|just as I wanted|just as we wanted/.test(T266))add('266 alien beats or want payoff missing',k);
 if(/\{[A-Za-z]+\}|Mama|Shhh/.test(T266))add('266 alien token or banned word',k);
 if(!/Goodnight/.test(P[P.length-1]||''))add('266 alien goodnight not last',k);
}}
{ // 267: V4.221 - Making a Den order fault fixed in all eight shapes: the party crawls or snuggles into the finished den and wants are paid off before the inside whispered song, never inside whispering before crawling in.
if(/^den[0-9]/.test(bk)){
 const wi=P.findIndex(p=>/Inside the finished den, .* whispered the song/.test(p));
 const ci=P.findIndex(p=>/crawled in through the low doorway|snuggled inside/.test(p));
 if(wi<0||ci<0||wi<ci)add('267 den inside whispering before crawling in',k);
}}
{ // 268: V4.222 - Little Lost Alien Claude corrections with deaf Grandpa Vole in all eight shapes: very old and rather deaf before the name game, Ping for Pling, wrong names at goodbye, Jetty signpost way taken and search along riverbank, spaceship carried not picked up after holding, wish jar tucked under his arm never left, button pocketed where carrier picks ship up again, walking home before arriving.
if(/^alien[0-9]/.test(bk)){
 const T=P.join(' ');
 if(!/very old, and rather deaf/.test(T)||!/Ping\?/.test(T)||!/Jetty\. Waterfall/.test(T)||/Reeds\. Waterfall/.test(T)||/set the empty jar down/.test(T)||!/tucked the empty jar under one arm/.test(T))add('268 alien deaf Vole or Claude correction missing',k);
}}
{ // 269: V4.223 - The Rain in Fairy Land all eight shapes, Claude draft checked cold and corrected by Muse: premise before wants and wants paid, one shoulder where one rider, Aunty Helen planted at the bottom of the lane and meeting the children alone coming back, tall door opened and shut, Mr Spider and Witch Drizzle introduced before named, sandwiches counted down with the bag swung round, rain stops before the click beside the shimmer, signpost Fairy Fair path taken at last, tour signs read aloud, basket in one hand and last sandwich in the other, goodbyes in person, clothes torch and empty bag put away.
if(/^rain[0-9]/.test(bk)){
 const T=P.join(' ');
 if(!/A rain cloud has come from Witchland/.test(T)||!/as tall as a house/.test(T)||!/I am Mr Spider/.test(T)||!/I am Witch Drizzle/.test(T)||!/Pitter, patter, drip and drop/.test(T)||!/Sooty is home, the rain can stop/.test(T)||!/The rain had stopped\./.test(T)||!/took the Fairy Fair path at last/.test(T)||!/basket of fairy cakes in one hand/.test(T)||!/Thank you, and goodbye, Mr Spider/.test(T))add('269 rain correction missing',k);
 if((bk==='rain1c'||bk==='rain2c')&&!/Aunty Helen lived at the bottom of the lane/.test(T))add('269 Aunty Helen not planted',k);
 if((bk==='rain1c'||bk==='rain2c')&&!/At the bottom of the lane, Aunty Helen was waiting/.test(T))add('269 Aunty Helen does not meet them',k);
}}
{ // 270: V4.224 - Claude wording paragraphs: Rain Giant Rumble says When you grow as big as me to child and grown-up correctors alike; Alien alone hero/grown-up straightens wing by name then pronoun presses button.
if(/^rain[0-9]/.test(bk)){const T=P.join(' ');if(/When you are as big as me/.test(T))add('270 rain grow wording missing',k);}
if(bk==='alien1c'||bk==='alien1a'){const T=P.join(' ');if(!/straightened the bent wing\. Then (?:she|he) pressed/.test(T))add('270 alien alone pronoun wording missing',k);}
}
{ // 271: V4.225 - Lost Duckling in more places: forest pond Old Owl nodding off and proverb finished leap, signpost Mummy/Bluebell Wood, bramble tunnel, tour signs read aloud; castle moat Sir Whiskers Ta-ra after signs read aloud, collar key gate locked and key back, signpost Mummy/Tallest Tower; both refrain three times third changed, contractions allowed in the song, one click, goodnight last.
if(/^duckling(forest|castle)[0-9]/.test(bk)){const T=P.join(' ');
if((T.match(/Waddle, waddle/g)||[]).length!==3||!/You got your mummy back/.test(T))add('271 duckling refrain wrong',k);
if((T.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('271 click count wrong',k);
if(!/^Goodnight/.test(P[P.length-1]))add('271 goodnight not last',k);}
if(/^ducklingforest[0-9]/.test(bk)){const T=P.join(' ');
if(!/I was only resting my eyes/.test(T)||!/Look before you/.test(T)||!/\.\.\.leap!/.test(T))add('271 Old Owl joke or proverb missing',k);
if(!/One sign said Mummy/.test(T)||!/Bluebell Wood can wait for another day/.test(T))add('271 forest signpost wrong',k);
if(!/"Hollow Log," read/.test(T)||!/"Tall Oak," read/.test(T)||!/"Stepping Stones," read/.test(T)||!/"Forest Gate," read/.test(T))add('271 forest tour sign not read aloud',k);}
if(/^ducklingcastle[0-9]/.test(bk)){const T=P.join(' ');
if((T.match(/Ta-ra!/g)||[]).length!==5)add('271 Sir Whiskers Ta-ra count wrong',k);
if(!/I am a gentleman, and I would never chase a duck/.test(T)||!/Slow and steady wins the race/.test(T))add('271 Sir Whiskers joke or proverb missing',k);
if(!/One sign said Mummy/.test(T)||!/Tallest Tower/.test(T))add('271 castle signpost wrong',k);
if(!/hung the (?:little iron )?key back on the velvet collar/.test(T))add('271 collar key not hung back',k);}
}
{ // 272: V4.226 - Lost Duckling in more places, Claude's farm pond and palace lake checked cold by Muse: Saturday named, premise places introduced before wants, bucket on its side, feather put back, signpost can wait, reunion before changed refrain, tour sign beside pond before gate, egg box hands, Dolly line by Farmer Meg, Queen tea cups carried from kitchen, goodbye at palace gates; both refrain three times third changed, contractions allowed, one click, goodnight last.
if(/^duckling(farm|palace)[0-9]/.test(bk)){const T=P.join(' ');
if((T.match(/Waddle, waddle/g)||[]).length!==3||!/You got your mummy back/.test(T))add('272 duckling refrain wrong',k);
if((T.match(/clicked (?:his|her|their) fingers/g)||[]).length!==1)add('272 click count wrong',k);
if(!/^Goodnight/.test(P[P.length-1]))add('272 goodnight not last',k);
if(/another day/.test(T)&&/Tractor Shed another|Throne Room another/.test(T))add('272 signpost another day untrue',k);
if(!/put the feather back exactly where it had been found/.test(T))add('272 feather not put back',k);}
if(/^ducklingfarm[0-9]/.test(bk)){const T=P.join(' ');
if(!/only on Sundays/.test(T)||!/Do not count your chickens before they hatch/.test(T))add('272 Farmer Meg joke or proverb missing',k);
if(!/bucket lying on its side/.test(T)||!/Tractor Shed can wait/.test(T))add('272 farm bucket or signpost wrong',k);
if(!/"Duck Pond," (?:he|she) read/.test(T)||!/"Hen House," (?:he|she) read/.test(T)||!/"Tractor Shed," (?:he|she) read/.test(T)||!/"Big Barn," (?:he|she) read/.test(T))add('272 farm tour sign not read aloud',k);}
if(/^ducklingpalace[0-9]/.test(bk)){const T=P.join(' ');
if(!/Would anybody like a cup of tea/.test(T)||!/Many hands make light work/.test(T))add('272 Queen joke or proverb missing',k);
if(!/Throne Room can wait/.test(T)||!/helped to carry the cups back to the fountain/.test(T))add('272 palace signpost or tea cups wrong',k);
if(!/"Rose Garden," (?:he|she) read/.test(T)||!/"Throne Room," (?:he|she) read/.test(T)||!/"Royal Kitchen," (?:he|she) read/.test(T)||!/"Fountain," (?:he|she) read/.test(T))add('272 palace tour sign not read aloud',k);}
}
{ // 273: V4.227 - palace second cold read: Queen's letter come today meet by fountain and grown-ups invited, duckling waddles out, footprints will tell, toes point, one singer joined so We has owners, Mummy path taken, maze entrance and far arch, crown slipped again, tea offered answered at every stop and drunk in kitchen, windows in long palace front, goodbye our lost duckling at gates.
if(/^ducklingpalace[0-9]/.test(bk)){const T=P.join(' ');
if(!/come today, and to meet her by the fountain/.test(T)||!/duckling waddled out/.test(T)||!/footprints will tell us/.test(T)||!/toes point towards the lake/.test(T))add('273 palace letter duckling or toes missing',k);
if(!/They took the Mummy path/.test(T)||!/beside the maze entrance/.test(T)||!/far arch/.test(T))add('273 palace signpost or maze wrong',k);
if(!/Everybody shook their heads/.test(T)||!/Everybody drank their tea/.test(T)||!/our lost duckling/.test(T))add('273 palace tea or goodbye wrong',k);}
if(/^duckling(farm|palace)(1c1a|1c|1a)$/.test(bk)){const T=P.join(' ');if(!/joined in the next line/.test(T))add('273 one singer We has no joiner',k);}
}
{ // 274: V4.228 - Claude forest and castle corrections checked cold by Muse: Tall Oak Old Owl named in all eight forest shapes, Listen not tummy, den tie removed, wants said not chosen, nobody knocked back, Ta-ra at castle meeting, frog out of leaves, signpost beside moat path, garden wall gate, quiet stretch beyond wall, waddled through gap, guide leads back over drawbridge, feather picked up, gate holder last and unlock first on return, goodbye to ducks and route back to drawbridge, cook introduced, Sir Whiskers climbs and comes down, spoken goodbye.
if(/^ducklingforest[0-9]/.test(bk)){const T=P.join(' ');
if(/chose a want|chose her wants|made a den|not my tummy|Then his head/.test(T))add('274 forest Claude correction missing',k);
if(!/said what (?:they|she) most wanted to do|thought about what she most wanted to do/.test(T))add('274 forest wants wording missing',k);
if(!/Then Old Owl's head/.test(T))add('274 forest Tall Oak owner missing',k);}
if(bk==='ducklingforest1c'){const T=P.join(' ');if(!/Nobody knocked back/.test(T))add('274 ducklingforest1c knock missing',k);}
if(/^ducklingcastle[0-9]/.test(bk)){const T=P.join(' ');
if(/signpost stood in the courtyard|inside the (?:castle )?wall|far side of the moat|swam under the gate|splash of leaves/.test(T))add('274 castle geography wrong',k);
if(!/beside the moat path/.test(T)||!/garden wall that ran down to the water/.test(T)||!/quiet stretch of moat beyond the garden wall/.test(T))add('274 castle moat path or garden wall missing',k);
if(!/led them back over the drawbridge to the moat path|led her back over the drawbridge to the moat path/.test(T))add('274 castle guide route missing',k);
if(!/picked it up/.test(T)||!/waddled through the gap under the gate/.test(T))add('274 castle feather or gap missing',k);
if(!/waved goodbye to Mummy Duck and the seven ducklings/.test(T)||!/back along the moat path, past the signpost, to the drawbridge/.test(T))add('274 castle return route missing',k);
if(!/A cook in the kitchens/.test(T)||!/Sir Whiskers climbed ahead/.test(T)||!/came down ahead/.test(T))add('274 castle cook or Whiskers stairs missing',k);}
}
{ // 275: V4.229 - forest second cold read: knock outside log, count twice paid, stepping stones final bank gate side, tunnel holder first, Owl branch, signs read once, grown-ups walk with, resident grown-ups tuck children alone, no said-nothing-then-speaks, kettle hums.
if(/^ducklingforest[0-9]/.test(bk)){const T=P.join(' ');if(/Nobody knocked back|kettle clicked|walked behind|said nothing at all/.test(T))add('275 forest second read fault',k);if(!/held the brambles back/.test(T))add('275 tunnel holder missing',k);}
if(bk==='ducklingforest2c1a'){const T=P.join(' ');if(!/counted twice/.test(T))add('275 count twice unpaid',k);}
}   // V4.231: close guard 275 (brace missing, state check could not run)
{ // 274: V4.228 - Claude forest and castle corrections checked cold by Muse: Tall Oak Old Owl named in all eight forest shapes, Listen not tummy, den tie removed, wants said not chosen, nobody knocked back, Ta-ra at castle meeting, frog out of leaves, signpost beside moat path, garden wall gate, quiet stretch beyond wall, waddled through gap, guide leads back over drawbridge, feather picked up, gate holder last and unlock first on return, goodbye to ducks and route back to drawbridge, cook introduced, Sir Whiskers climbs and comes down, spoken goodbye.
if(/^ducklingforest[0-9]/.test(bk)){const T=P.join(' ');
if(/chose a want|chose her wants|made a den|not my tummy|Then his head/.test(T))add('274 forest Claude correction missing',k);
if(!/said what (?:they|she) most wanted to do|thought about what she most wanted to do/.test(T))add('274 forest wants wording missing',k);
if(!/Then Old Owl's head/.test(T))add('274 forest Tall Oak owner missing',k);}
if(bk==='ducklingforest1c'){const T=P.join(' ');if(!/Nobody knocked back/.test(T))add('274 ducklingforest1c knock missing',k);}
if(/^ducklingcastle[0-9]/.test(bk)){const T=P.join(' ');
if(/signpost stood in the courtyard|inside the (?:castle )?wall|far side of the moat|swam under the gate|splash of leaves/.test(T))add('274 castle geography wrong',k);
if(!/beside the moat path/.test(T)||!/garden wall that ran down to the water/.test(T)||!/quiet stretch of moat beyond the garden wall/.test(T))add('274 castle moat path or garden wall missing',k);
if(!/led them back over the drawbridge to the moat path|led her back over the drawbridge to the moat path/.test(T))add('274 castle guide route missing',k);
if(!/picked it up/.test(T)||!/waddled through the gap under the gate/.test(T))add('274 castle feather or gap missing',k);
if(!/waved goodbye to Mummy Duck and the seven ducklings/.test(T)||!/back along the moat path, past the signpost, to the drawbridge/.test(T))add('274 castle return route missing',k);
if(!/A cook in the kitchens/.test(T)||!/Sir Whiskers climbed ahead/.test(T)||!/came down ahead/.test(T))add('274 castle cook or Whiskers stairs missing',k);}
}
{ // 276: V4.230 - Claude corrections forest/castle (sign readers named, waddled not swum, tunnel before reeds, wondered aloud, one goodbye tag, mumbled once, jumper pocket) and Muse cold-read classes (gentleman line at duckling reveal, wants paper checked and put back, twig dropped, tunnel holder, log sitter climbs out, handkerchief returned, castle wave before gate locked, gate holder last, Whiskers pushes Great Hall door).
if(/^ducklingcastle[0-9]/.test(bk)){const T=P.join(' ');if(/swum under the gate|in the kitchens gave|pocket of her red jumper/.test(T))add('276 castle correction missing',k);if(!/A sign said Great Hall/.test(T)||!/never chase a duck/.test(T))add('276 castle sign or gentleman missing',k);}
if(/^ducklingforest[0-9]/.test(bk)){const T=P.join(' ');if(/waited in the reeds, then waddled|without meaning to/.test(T))add('276 forest correction missing',k);if(!/waddled through the tunnel to me, and waited in the reeds/.test(T))add('276 forest tunnel order missing',k);}
}
{ // 277: V4.230 - Claude corrections farm/palace (lowercase names, letter folds, tickets before boarding, broken tea sentence, everybody said yes, guide says searching too, datum she lands, duckling in the bucket, refrain together, pace once, prints in the earth) and Muse classes (They followed with guide, She sang first line, refrain singers match set-up, no sentence ending to, gates shut, biscuits paid or cut, unattributed Dolly line, butterfly to the wall).
if(/^duckling(farm|palace)[0-9]/.test(bk)){const T=P.join(' ');if(/so (flora|papa|gina) |all said yes|mother lands|without meaning to|nobody to say it to/.test(T))add('277 farm palace correction missing',k);if(!/Then she lands/.test(T))add('277 datum missing',k);}
if(/^ducklingpalace[0-9]/.test(bk)){const T=P.join(' ');if(!/shut the gates again/.test(T))add('277 palace gates not shut',k);}
}
{ // 278: V4.230 - Faraway/Pudding/mountain: doors and gates shut both ways, feather put back, second feather untouched, can wait not another day, reunion before changed refrain, guide joke every shape, tickets on the mountain train.
if(/^duckling(faraway|pudding|mountain)[0-9]/.test(bk)){const T=P.join(' ');if(/another day/.test(T))add('278 another day visited on tour',k);if(!/can wait/.test(T)||!/put it back exactly where/.test(T))add('278 can wait or feather missing',k);}
if(/^ducklingfaraway[0-9]/.test(bk)&&!/There is no place like home/.test(P.join(' ')))add('278 faraway proverb missing',k);
if(/^ducklingpudding[0-9]/.test(bk)&&!/Perfect/.test(P.join(' ')))add('278 pudding perfect missing',k);
if(/^ducklingmountain[0-9]/.test(bk)&&!/Onwards and upwards/.test(P.join(' ')))add('278 mountain onwards missing',k);
}

{ // 279: V4.231 - the place index: every indexed place has all eight shapes, checked places
  // carry title, reader note and tomorrow question per key, adventurePlaces agrees, and no
  // place-only Duckling key survives the adventure+place rename.
if (!guard.g279) { guard.g279 = 1;
const ix = KIT_LITTLE.placeIndex231 || {};
for (const [fam, places] of Object.entries(ix)) for (const [place, e] of Object.entries(places)) {
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf;
        if (!KIT_LITTLE.problems[k]) add('279 index key missing', k);
        else if (!KIT_LITTLE.problems[k].title) add('279 index key no title', k);
        if (e.checked && !((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('279 checked key no reader note', k);
        if (e.checked && !((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('279 checked key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('279 adventurePlaces disagrees', k);
    }
}
for (const k of Object.keys(KIT_LITTLE.problems))
    if (/^(forest|castle|farm|palace|faraway|pudding|mountain)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$/.test(k)) add('279 place-only key survives', k);
} }
{ // 280: V4.231 - Claude's 66 paragraphs in Faraway/Pudding/mountain: the four slips gone -
  // no "so Flora looked behind", pace said once, refrain ends together, Gina goodbye once.
if (/^duckling(faraway|pudding|mountain)[0-9]/.test(bk)) { const T = P.join(' ');
    if (/so (Flora|Frankie|Papa|Gina) looked behind/.test(T)) add('280 so-looked slip back', k);
    if (/hurried after them on (its|her|his) short legs/.test(T)) add('280 pace said twice', k);
    if (/said goodbye at the gate, and everybody said goodbye/.test(T)) add('280 Gina goodbye twice', k); }
}

{ // 281: V4.232/V4.233 - Lost Teddy seven places: index keys exist, checked places carry
  // notes/tomorrow/adventurePlaces, refrain exact, guide at the ice creams, no place-only key.
if (!guard.g281) { guard.g281 = 1;
const ix281 = (KIT_LITTLE.placeIndex231 || {}).teddy || {};
const guides281 = { forest: 'Old Owl', farm: 'Farmer Meg', castle: 'Sir Whiskers', palace: 'Queen', faraway: 'Mr Topsy', pudding: 'Mrs Crumble', mountain: 'Ranger Ross' };
for (const [place, e] of Object.entries(ix281)) {
    if (place === 'beach') continue;
    if (!e.checked) add('281 Teddy place not checked after Claude final read', place);   // V4.233
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras232 || !Q.paras232.length) { add('281 Teddy key missing', k); continue; }
        const T = Q.paras232.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('281 Teddy key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('281 Teddy key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('281 adventurePlaces disagrees', k);
        if ((T.match(/Who's got Mr Buttons in their house\?/g) || []).length < 2) add('281 refrain not exact', k);
        if (!Q.paras232.some(x => /ice cream/i.test(x) && x.includes(guides281[place]))) add('281 guide not at ice creams', k);
    }
}
for (const k of Object.keys(KIT_LITTLE.problems))
    if (/^(forest|farm|castle|palace|faraway|pudding|mountain)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$/.test(k)) add('281 place-only key survives', k);
} }
{ // 282: V4.233 - Claude Teddy corrections stay in: forest signpost longing once and
  // sign change noticed; children-alone click in farm/castle/palace/pudding/mountain;
  // castle/palace third refrain changed, palace refrain three times; no child counting
  // footprints; everybody, never everybody and Sam / everybody were.
if (/^teddy(forest|farm|castle|palace|faraway|pudding|mountain)[0-9]/.test(bk)) { const T282 = P.join(' ');
    if (/everybody and Sam|everybody were/.test(T282)) add('282 everybody and Sam / everybody were back', k);
    if (/^teddyforest/.test(bk)) {
        if ((T282.match(/looked down the Bluebell Wood path with longing/g) || []).length !== 1) add('282 forest longing not once', k);
        if (!/One sign said Mr Buttons, where Hollow Log had been before/.test(T282)) add('282 forest sign change not noticed', k); }
    if (/^teddy(farm|castle|palace|pudding|mountain)(2c|1c)$/.test(bk) && !/clicked her fingers once, without thinking/.test(T282)) add('282 children-alone click missing', k);
    if (/^teddycastle/.test(bk) && !/We found Mr Buttons, and we found a friend!/.test(T282)) add('282 castle third refrain unchanged', k);
    if (/^teddypalace/.test(bk)) {
        if ((T282.match(/Who's got Mr Buttons in their house\?/g) || []).length !== 2) add('282 palace refrain count', k);
        if (!/We found Mr Buttons, and we found a friend!/.test(T282)) add('282 palace third refrain unchanged', k); }
    if (/^(teddycastle(2c|1c)|teddymountain1c)$/.test(bk) && /Forty-two/.test(T282)) add('282 child counting footprints', k); }
}

{ // 283: V4.234/V4.236 - Treasure Hunt batch 1, eight places checked by Claude: index keys
  // exist with checked:true, paras234, notes/tomorrow/adventurePlaces, refrain read
  // then sung back then sung again with changed shout, one click, goodnight last,
  // coins two each including guide, no place-only key.
if (!guard.g283) { guard.g283 = 1;
const ix283 = (KIT_LITTLE.placeIndex231 || {}).treasure || {};
const coins283 = { '2c2a': 'ten', '2c1a': 'eight', '1c2a': 'eight', '2c': 'six', '1c1a': 'six', '2a': 'six', '1c': 'four', '1a': 'four' };
const coins283low = { '2c2a': 'eight', '2c1a': 'six', '1c2a': 'six', '2c': 'four', '1c1a': 'four', '2a': 'four', '1c': 'two', '1a': 'two' };   // castle: Sir Whiskers has fish biscuits, not chocolate
for (const place of ['river','forest','farm','castle','palace','faraway','pudding','mountain']) {
    const e = ix283[place];
    if (!e) { add('283 Treasure place missing from index', place); continue; }
    if (!e.checked) add('283 Treasure place not checked after Claude final read', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras234 || !Q.paras234.length) { add('283 Treasure key missing', k); continue; }
        const T = Q.paras234.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('283 Treasure key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('283 Treasure key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('283 adventurePlaces disagrees', k);
        if ((T.match(/you'll find the lot/g) || []).length !== 3) add('283 refrain count wrong', k);
        if (!/And we found the lot!/.test(T)) add('283 changed refrain missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('283 click count wrong', k);
        if (!new RegExp('There were ' + (place === 'castle' ? coins283low[suf] : coins283[suf]) + ' (?:foil-wrapped |chocolate )?coins').test(T)) add('283 coins wrong', k);
        if (!/^Goodnight/.test(Q.paras234[Q.paras234.length - 1])) add('283 goodnight not last', k);
    }
}
for (const k of Object.keys(KIT_LITTLE.problems))
    if (/^(river|forest|farm|castle|palace|faraway|pudding|mountain)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$/.test(k)) add('283 place-only key survives', k);
} }
{ // 284: V4.235/V4.236 - Treasure Hunt batches 2-4, eleven places checked by Claude: index
  // keys exist with checked:true, paras235, notes/tomorrow/adventurePlaces, refrain
  // three times with changed shout, one click in every shape including children
  // alone, goodnight last, coins two each including guide, no place-only key.
if (!guard.g284) { guard.g284 = 1;
const ix284 = (KIT_LITTLE.placeIndex231 || {}).treasure || {};
const coins284 = { '2c2a': 'ten', '2c1a': 'eight', '1c2a': 'eight', '2c': 'six', '1c1a': 'six', '2a': 'six', '1c': 'four', '1a': 'four' };
const coins284low = { '2c2a': 'eight', '2c1a': 'six', '1c2a': 'six', '2c': 'four', '1c1a': 'four', '2a': 'four', '1c': 'two', '1a': 'two' };   // jungle/dino/toyshop: guide has no chocolate (buttons for Captain Tin)
for (const [place, slug] of [['fairyland','fairyland'],['giantland','giantland'],['witchland','witchland'],['zoo','zoo'],['jungle','jungle'],['dino','dino'],['toyshop','toyshop'],['moon','moon'],['space','space'],['planet','wobble'],['northpole','northpole']]) {
    const e = ix284[place];
    if (!e) { add('284 Treasure place missing from index', place); continue; }
    if (!e.checked) add('284 Treasure place not checked after Claude final read', place);
    if (e.prefix !== 'treasure' + slug) add('284 Treasure prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras235 || !Q.paras235.length) { add('284 Treasure key missing', k); continue; }
        const T = Q.paras235.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('284 Treasure key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('284 Treasure key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('284 adventurePlaces disagrees', k);
        if ((T.match(/you'll find the lot/g) || []).length !== 3) add('284 refrain count wrong', k);
        if (!/And we found the lot!/.test(T)) add('284 changed refrain missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('284 click count wrong', k);
        if (!new RegExp('There were ' + (['jungle','dino','toyshop'].includes(place) ? coins284low[suf] : coins284[suf]) + ' (?:foil-wrapped |chocolate )?coins').test(T)) add('284 coins wrong', k);
        if (!/^Goodnight/.test(Q.paras235[Q.paras235.length - 1])) add('284 goodnight not last', k);
    }
}
for (const k of Object.keys(KIT_LITTLE.problems))
    if (/^(fairyland|giantland|witchland|zoo|jungle|dino|toyshop|moon|space|wobble|northpole)(2c2a|2c1a|1c2a|2c|1c1a|2a|1c|1a)$/.test(k)) add('284 place-only key survives', k);
} }
{ // 285: V4.236 - Claude final checks in: palace capital, no guide own-share
  // without its share named, tour longing once only at the signpost, seatbelts
  // went on (click kept for the magic), no unexpected/unusual enough.
if (!guard.g285) { guard.g285 = 1;
for (const [slug, parasKey] of [['river','paras234'],['forest','paras234'],['farm','paras234'],['castle','paras234'],['palace','paras234'],['faraway','paras234'],['pudding','paras234'],['mountain','paras234'],['fairyland','paras235'],['giantland','paras235'],['witchland','paras235'],['zoo','paras235'],['jungle','paras235'],['dino','paras235'],['toyshop','paras235'],['moon','paras235'],['space','paras235'],['wobble','paras235'],['northpole','paras235']])
  for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
    const k = 'treasure' + slug + suf, Q = KIT_LITTLE.problems[k];
    if (!Q || !Q[parasKey]) { add('285 Treasure key missing', k); continue; }
    const T = Q[parasKey].join(' ');
    if (/\. (?:everybody|both of them) helped to pack/.test(T)) add('285 palace lower-case sentence start', k);
    if (['jungle','dino','toyshop'].includes(slug) && /own share/.test(T)) add('285 guide own share unnamed', k);
    if (['moon','space','wobble','northpole'].includes(slug) && /longed to (?:see the Earth|visit the Moon|paddle in the Pink Pond|run in the Reindeer Field)/.test(T)) add('285 tour longing twice', k);
    if (/Seatbelts clicked on/.test(T)) add('285 seatbelts clicked', k);
    if (/(?:unexpected|unusual) enough/.test(T)) add('285 enough wording', k);
  }
} }
{ // 286: V4.237/V4.239 - Making a Den in seventeen places checked by Claude:
  // forest and the seventeen checked:true in the place index, all offered; keys exist with paras237, notes/tomorrow/
  // adventurePlaces, building song three times with the third changed, one
  // click in every shape including children alone, goodnight last.
if (!guard.g286) { guard.g286 = 1;
const ix286 = (KIT_LITTLE.placeIndex231 || {}).den || {};
if (!ix286.forest || !ix286.forest.checked || ix286.forest.prefix !== 'den') add('286 Den forest index wrong', 'forest');
for (const [place, slug] of [['river','river'],['farm','farm'],['castle','castle'],['palace','palace'],['faraway','faraway'],['pudding','pudding'],['mountain','mountain'],['fairyland','fairyland'],['giantland','giantland'],['witchland','witchland'],['zoo','zoo'],['jungle','jungle'],['dino','dino'],['toyshop','toyshop'],['moon','moon'],['planet','wobble'],['northpole','northpole']]) {
    const e = ix286[place];
    if (!e) { add('286 Den place missing from index', place); continue; }
    if (!e.checked) add('286 Den place not checked after Claude final read', place);
    if (e.prefix !== 'den' + slug) add('286 Den prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras237 || !Q.paras237.length) { add('286 Den key missing', k); continue; }
        const T = Q.paras237.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('286 Den key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('286 Den key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('286 adventurePlaces disagrees', k);
        if ((T.match(/we will build a den to snuggle inside/g) || []).length !== 2) add('286 song count wrong', k);
        if ((T.match(/we built a den to snuggle inside/g) || []).length !== 1) add('286 changed song missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('286 click count wrong', k);
        if (!/^Goodnight/.test(Q.paras237[Q.paras237.length - 1])) add('286 goodnight not last', k);
    }
}
} }
{ // 287: V4.238/V4.239 - Clever Trick in thirteen places checked by Claude:
  // river and the thirteen checked:true in the place index, all offered; keys exist with paras238, notes/tomorrow/
  // adventurePlaces, walking song three times with the third home, one
  // click in every shape including children alone, goodnight last.
if (!guard.g287) { guard.g287 = 1;
const ix287 = (KIT_LITTLE.placeIndex231 || {}).trick || {};
if (!ix287.river || !ix287.river.checked || ix287.river.prefix !== 'trick') add('287 Trick river index wrong', 'river');
for (const [place, slug] of [['forest','forest'],['farm','farm'],['castle','castle'],['palace','palace'],['faraway','faraway'],['pudding','pudding'],['mountain','mountain'],['fairyland','fairyland'],['giantland','giantland'],['witchland','witchland'],['jungle','jungle'],['dino','dino'],['planet','wobble']]) {
    const e = ix287[place];
    if (!e) { add('287 Trick place missing from index', place); continue; }
    if (!e.checked) add('287 Trick place not checked after Claude final read', place);
    if (e.prefix !== 'trick' + slug) add('287 Trick prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras238 || !Q.paras238.length) { add('287 Trick key missing', k); continue; }
        const T = Q.paras238.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('287 Trick key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('287 Trick key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('287 adventurePlaces disagrees', k);
        if ((T.match(/Tip, tap, over we go/g) || []).length !== 2) add('287 song count wrong', k);
        if ((T.match(/Tip, tap, home we go/g) || []).length !== 1) add('287 home song missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('287 click count wrong', k);
        if ((T.match(/NO!/g) || []).length !== 2) add('287 NO count wrong', k);
        if (!/^Goodnight/.test(Q.paras238[Q.paras238.length - 1])) add('287 goodnight not last', k);
    }
}
} }
{ // 288: V4.239 - Claude final checks in: Den roof keeps 'the' once introduced
  // (first build and rebuild, farm/castle/palace rebuild included); Trick sight
  // keeps 'the' once seen and the basket is not carried twice in one paragraph.
if (!guard.g288) { guard.g288 = 1;
for (const slug of ['farm','castle','palace','witchland','zoo','toyshop','moon','northpole'])
  for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
    const k = 'den' + slug + suf, Q = KIT_LITTLE.problems[k];
    if (!Q || !Q.paras237) { add('288 Den key missing', k); continue; }
    const T = Q.paras237.join(' ');
    if (/(?:A|An|a|an) (?:old sack covered with straw|faded old banner|old striped awning|patched witch's cloak|spare green tarpaulin|patchwork quilt from the doll display|silver space blanket|dome of smaller snow blocks) (?:went over the top|made the roof)/.test(T)) add('288 Den roof article a', k);
  }
for (const slug of ['forest','farm','castle','palace','faraway','mountain','giantland','jungle','dino'])
  for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
    const k = 'trick' + slug + suf, Q = KIT_LITTLE.problems[k];
    if (!Q || !Q.paras238) { add('288 Trick key missing', k); continue; }
    const T = Q.paras238.join(' ');
    if (/story of (?:a|an) (?:deer|hare|rainbow fish|eagle|toucan|flying dinosaur|giant butterfly)/.test(T)) add('288 Trick sight article a', k);
    if (/where (?:a|an) (?:deer|hare|rainbow fish|eagle|toucan|flying dinosaur|giant butterfly) came from/.test(T)) add('288 Trick sight wonder article a', k);
    for (const para of Q.paras238) if (/picked up the basket again\./.test(para) && /carried the basket\./.test(para)) add('288 Trick basket carried twice', k);
  }
} }
{ // 289: V4.240 - the kit is split into story-1.js ... story-5.js; every part
  // must have loaded, in order, before the engine ran, or stories would be
  // missing pieces. Update the count when a chunk is added.
if (!guard.g289) { guard.g289 = 1;
  if ((KIT_LITTLE.__sfParts || 0) !== 5) add('289 kit parts loaded: ' + (KIT_LITTLE.__sfParts || 0), 'kit');
  if (Object.keys(KIT_LITTLE.problems).length < 613) add('289 problems missing after split', Object.keys(KIT_LITTLE.problems).length);
  for (const fam of Object.values(KIT_LITTLE.placeIndex231 || {}))
    for (const [place, e] of Object.entries(fam))
      if ((e.checked || e.offered) && !e.special) for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a'])
        if (!KIT_LITTLE.problems[e.prefix + suf]) add('289 offered key missing after split', e.prefix + suf);
      if ((e.checked || e.offered) && e.special && !KIT_LITTLE.problems[e.special]) add('289 offered special missing after split', e.special);
} }
{ // 290: V4.241 - Little Lost Alien Moon and Space built, unchecked: river
  // stays checked:true, Moon and Space checked:false so Make offers river
  // only; keys exist with paras241, notes/tomorrow/adventurePlaces, song
  // three times with the third changed to blink, one click, Pling she/her
  // (no his antennae), goodnight last.
if (!guard.g290) { guard.g290 = 1;
const ix290 = (KIT_LITTLE.placeIndex231 || {}).alien || {};
if (!ix290.river || !ix290.river.checked || ix290.river.prefix !== 'alien') add('290 Alien river index wrong', 'river');
for (const [place, slug] of [['moon','moon'],['space','space']]) {
    const e = ix290[place];
    if (!e) { add('290 Alien place missing from index', place); continue; }
    if (!e.checked) add('290 Alien place not checked after Claude clean read', place);   // V4.242
    if (e.prefix !== 'alien' + slug) add('290 Alien prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras241 || !Q.paras241.length) { add('290 Alien key missing', k); continue; }
        const T = Q.paras241.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('290 Alien key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('290 Alien key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('290 adventurePlaces disagrees', k);
        if ((T.match(/Beep, boop, zoom, zoom/g) || []).length !== 2) add('290 song count wrong', k);
        if ((T.match(/Beep, boop, blink, blink/g) || []).length !== 1) add('290 blink song missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('290 click count wrong', k);
        if (/his antennae|Pling[^.]*\bhe said/.test(T)) add('290 Pling not she/her', k);
        if (!/^Goodnight/.test(Q.paras241[Q.paras241.length - 1])) add('290 goodnight not last', k);
    }
}
} }
{ // 291: V4.241 - Lost Lullaby sixteen places built, unchecked: river stays
  // checked:true, the sixteen checked:false so Make offers river only; keys
  // exist with paras241, notes/tomorrow/adventurePlaces, searching song
  // three times with the third changed, one click, Pling she/her on Planet
  // Wobble, goodnight last. Also Pling she/her in the live Wobble Treasure,
  // Den and Trick sets: no his antennae anywhere in those keys.
if (!guard.g291) { guard.g291 = 1;
const ix291 = (KIT_LITTLE.placeIndex231 || {}).lullaby || {};
if (!ix291.river || !ix291.river.checked || ix291.river.prefix !== 'lullaby') add('291 Lullaby river index wrong', 'river');
for (const [place, slug] of [['forest','forest'],['farm','farm'],['castle','castle'],['palace','palace'],['faraway','faraway'],['pudding','pudding'],['mountain','mountain'],['fairyland','fairyland'],['giantland','giantland'],['witchland','witchland'],['zoo','zoo'],['jungle','jungle'],['dino','dino'],['toyshop','toyshop'],['planet','wobble'],['northpole','northpole']]) {
    const e = ix291[place];
    if (!e) { add('291 Lullaby place missing from index', place); continue; }
    if (!e.checked) add('291 Lullaby place not checked after Claude four classes', place);   // V4.242
    if (e.prefix !== 'lullaby' + slug) add('291 Lullaby prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras241 || !Q.paras241.length) { add('291 Lullaby key missing', k); continue; }
        const T = Q.paras241.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('291 Lullaby key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('291 Lullaby key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('291 adventurePlaces disagrees', k);
        if ((T.match(/where can you be/g) || []).length !== 2) add('291 song count wrong', k);
        if ((T.match(/now we can see/g) || []).length !== 1) add('291 changed song missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('291 click count wrong', k);
        if (/his antennae/.test(T)) add('291 Pling not she/her', k);
        if (!/^Goodnight/.test(Q.paras241[Q.paras241.length - 1])) add('291 goodnight not last', k);
    }
}
for (const pre of ['treasurewobble','denwobble','trickwobble']) {
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = pre + suf, Q = KIT_LITTLE.problems[k];
        if (!Q) { add('291 Wobble key missing', k); continue; }
        const T = (Q.paras235 || Q.paras237 || Q.paras238 || []).join(' ');
        if (/his antennae|round his home planet|They wiggle when I am pleased," he said/.test(T)) add('291 Pling not she/her in live Wobble set', k);
    }
}
} }
{ // 292: V4.242 - Lost Silver Bell fifteen places built, unchecked: Bramble
  // Wood stays checked:true, the fifteen checked:false, offered:true from V4.243;
  // Make offers all sixteen places, with no checked-quality claim; keys exist with paras242, notes/tomorrow/
  // adventurePlaces, jingle song three times, one click, Santa named,
  // Sooty he/him in Witch Land (no her purr), goodnight last.
if (!guard.g292) { guard.g292 = 1;
const ix292 = (KIT_LITTLE.placeIndex231 || {}).bell || {};
if (!ix292.forest || !ix292.forest.checked || ix292.forest.prefix !== 'bell') add('292 Bell Bramble Wood index wrong', 'forest');
for (const [place, slug] of [['river','river'],['farm','farm'],['castle','castle'],['palace','palace'],['faraway','faraway'],['pudding','pudding'],['mountain','mountain'],['fairyland','fairyland'],['giantland','giantland'],['witchland','witchland'],['zoo','zoo'],['jungle','jungle'],['dino','dino'],['toyshop','toyshop'],['northpole','northpole']]) {
    const e = ix292[place];
    if (!e) { add('292 Bell place missing from index', place); continue; }
    if (e.checked || !e.offered) add('292 Bell place must be offered without a checked claim', place);
    if (e.prefix !== 'bell' + slug) add('292 Bell prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras242 || !Q.paras242.length) { add('292 Bell key missing', k); continue; }
        const T = Q.paras242.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('292 Bell key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('292 Bell key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('292 adventurePlaces disagrees', k);
        if ((T.match(/Jingle, jangle/g) || []).length !== 3) add('292 song count wrong', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('292 click count wrong', k);
        if (!/Santa/.test(T)) add('292 Santa not named', k);
        if (/her purr/.test(T)) add('292 Sooty not he/him', k);
        if (!/^Goodnight/.test(Q.paras242[Q.paras242.length - 1])) add('292 goodnight not last', k);
    }
}
} }
{ // 293: V4.242 - The Rain twelve places built, unchecked: Fairy Land stays
  // checked:true, the twelve checked:false, offered:true from V4.243;
  // Make offers all thirteen places, with no checked-quality claim;
  // keys exist with paras242, notes/tomorrow/adventurePlaces, rain song
  // three times with the third changed, one click, Sooty he/him (no her
  // purr), goodnight last. Also Sooty he/him in the live Fairy Land Rain
  // paras223 (Laurence ruling: Sooty is a boy).
if (!guard.g293) { guard.g293 = 1;
const ix293 = (KIT_LITTLE.placeIndex231 || {}).rain || {};
if (!ix293.fairyland || !ix293.fairyland.checked || ix293.fairyland.prefix !== 'rain') add('293 Rain Fairy Land index wrong', 'fairyland');
for (const [place, slug] of [['river','river'],['forest','forest'],['farm','farm'],['castle','castle'],['palace','palace'],['faraway','faraway'],['pudding','pudding'],['mountain','mountain'],['giantland','giantland'],['zoo','zoo'],['jungle','jungle'],['dino','dino']]) {
    const e = ix293[place];
    if (!e) { add('293 Rain place missing from index', place); continue; }
    if (e.checked || !e.offered) add('293 Rain place must be offered without a checked claim', place);
    if (e.prefix !== 'rain' + slug) add('293 Rain prefix wrong', place);
    for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
        const k = e.prefix + suf, Q = KIT_LITTLE.problems[k];
        if (!Q || !Q.paras242 || !Q.paras242.length) { add('293 Rain key missing', k); continue; }
        const T = Q.paras242.join(' ');
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})[k]) add('293 Rain key no reader note', k);
        if (!((KIT_LITTLE.lifeStock || {}).notes128 || {})['tomorrow_' + k]) add('293 Rain key no tomorrow question', k);
        if (!((KIT_LITTLE.adventurePlaces || {})[k] || []).includes(place)) add('293 adventurePlaces disagrees', k);
        if ((T.match(/Pitter, patter, drip and drop/g) || []).length !== 2) add('293 song count wrong', k);
        if ((T.match(/Sooty is home, the rain can stop/g) || []).length !== 1) add('293 changed song missing', k);
        if ((T.match(/clicked (?:his|her|their|\{[^}]+\}) fingers/g) || []).length !== 1) add('293 click count wrong', k);
        if (/her purr/.test(T)) add('293 Sooty not he/him', k);
        if (!/^Goodnight/.test(Q.paras242[Q.paras242.length - 1])) add('293 goodnight not last', k);
    }
}
for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) {
    const k = 'rain' + suf, Q = KIT_LITTLE.problems[k];
    if (!Q || !Q.paras223) { add('293 live Rain key missing', k); continue; }
    const T = Q.paras223.join(' ');
    if (/her purr|Sooty is lost\. She|find her\. When a witch/.test(T)) add('293 Sooty not he/him in live Rain', k);
    if (!/his purr sounds like thunder/.test(T)) add('293 Sooty his purr missing in live Rain', k);
}
} }
{ // 294: V4.243 - every locked adventure place and the three specials are
  // offered in Make. Offered is a selection switch only: Bell/Rain new places
  // and specials stay checked:false, and Make copy makes no checked claim.
if (!guard.g294) { guard.g294 = 1;
const ix294 = KIT_LITTLE.placeIndex231 || {};
let sets294 = 0, keys294 = 0, specials294 = 0;
for (const [fam, places] of Object.entries(ix294)) {
  for (const [place, e] of Object.entries(places)) {
    if (!(e.checked || e.offered)) add('294 place not offered', fam + '/' + place);
    if (e.special) { specials294++; keys294++; if (!KIT_LITTLE.problems[e.special]) add('294 special missing', e.special); }
    else { sets294++; for (const suf of ['2c2a','2c1a','1c2a','2c','1c1a','2a','1c','1a']) { keys294++; if (!KIT_LITTLE.problems[e.prefix + suf]) add('294 offered key missing', e.prefix + suf); } }
  }
}
if (sets294 !== 117) add('294 locked place sets', sets294);
if (specials294 !== 3) add('294 specials offered', specials294);
if (keys294 !== 939) add('294 locked plus special stories', keys294);
for (const fam of ['bell','rain']) for (const [place,e] of Object.entries(ix294[fam] || {}))
  if (place !== 'forest' && place !== 'fairyland' && (e.checked || !e.offered)) add('294 Bell/Rain offered without checked claim', fam + '/' + place);
} }
{ // 299: V4.249 - adventure cards show picture and name only. The place
  // list Laurence called horrible is gone from lockAdvHtml225; places
  // remain on the Where step in lockPlaceHtml225.
if (!guard.g299) { guard.g299 = 1;
const adv299 = typeof lockAdvHtml225 === 'function' ? String(lockAdvHtml225) : '';
const where299 = typeof lockPlaceHtml225 === 'function' ? String(lockPlaceHtml225) : '';
if (!adv299 || /lockPlaces225\(f\)|font-size:13px|esc\(pl\)/.test(adv299)) add('299 place list stands on adventure cards', 'lockAdvHtml225');
if (!/class=\"tile adv /.test(adv299)) add('299 adventure cards are not equal tidy tiles', 'lockAdvHtml225');
if (!/lockPlaces225\(f\)/.test(where299)) add('299 places missing from Where step', 'lockPlaceHtml225');
} }
{ // 300: V4.250 - the phone must not keep showing the last version from
  // its ordinary web cache: service-worker checks bypass that cache, an
  // update is asked for on load, and a takeover reloads the page once.
if (!guard.g300) { guard.g300 = 1;
const reg300 = typeof registerServiceWorker250 === 'function' ? String(registerServiceWorker250) : '';
if (!/updateViaCache:\s*'none'/.test(reg300)) add('300 service worker check can use web cache', 'registerServiceWorker250');
if (!/\.update\(\)/.test(reg300)) add('300 no service worker update asked for', 'registerServiceWorker250');
if (!/controllerchange/.test(reg300) || !/location\.reload\(\)/.test(reg300)) add('300 no reload when new service worker takes over', 'registerServiceWorker250');
} }
{ // 301: V4.251 - parents accounted for in the 112 openings Laurence
  // found: no adult comes to the children's house, stays there, or looks
  // after them with the parents unexplained. Mum or Dad is resident;
  // otherwise the parents are away and the grown-up has come to look
  // after the children. Mum or Dad is never a friend of the family.
if (!guard.g301) { guard.g301 = 1;
const src301 = typeof buildMill189 === 'function' ? String(buildMill189) : '';
for (const t301 of ['TeddyStayM1_232','TeddyCare2c2a251','Mtwo206','Mone200','Mrole1','TrickStayP1','Duck225StayM1','RainStayM1','TreasureFamilyFriendStay234','Mfriend251'])
  if (!src301.includes(t301)) add('301 care token missing', t301);
if (!/parents were away/.test(src301)) add('301 parents-away wording missing', 'buildMill189');
const kit301 = JSON.stringify((MODES[S.mode].kit||{}).problems||{});
if (/was staying there and looking after|was staying with \{A\}\. \{M\} was looking after/.test(kit301))
  add('301 literal staying opening back in kit', 'problems');
for (const k301 of ['teddy2c2a','teddy2c1a','teddy1c2a','teddy1c1a'])
  if (!kit301.includes('TeddyCare')) { add('301 teddy care token missing', k301); break; }
} }
{ // 302: V4.252 - the looking-after sentence stands early, with the
  // people at the start, before grown-up descriptions, guides and the
  // plan. Laurence, on Treasure Hunt at the beach: "The looking after
  // paragraph needs to come at the beginning, early on." Audit found 63
  // late: Treasure Hunt places 50, Treasure Hunt beach 4, Lost Teddy
  // beach 4, Making a Den 2, Little Lost Alien 2, Clever Trick 1.
if (!guard.g302) { guard.g302 = 1;
const kit302 = JSON.stringify((MODES[S.mode].kit||{}).problems||{});
const late302 = [
  /\{TreasurePintroDeep234\}[^"]*was looking after/,
  /\{TreasureMintroPockets234\} \{M\} was looking after/,
  /\{TreasureMintroPockets?Counted235\} (\{TeddyLookM2_232\}|\{M\} was looking after)/,
  /dark coat[^"]*\{TreasureMintroPockets?Either23[45]\} \{TeddyLookP[12]_232\}/,
  /\{TreasureMintroEither234\} (\{TeddyLookP2names232\}|\{P\} was looking after)/,
  /\{M\} wore a \{Mdress\}\.\{MstockClean\} \{Mrole[12]\}/,
  /\{P\} wore \{Phis\} \{Pdress\} that morning\.[^"]*\{TrickStayP1\}/,
  /had a plan for the day[^"]*","\{Mtwo206\}/,
  /had a teddy called Mr Buttons[^"]*","\{TeddyCare/
];
for (const re302 of late302)
  if (re302.test(kit302)) add('302 looking after stands late again', String(re302));
} }
{ // 303: V4.253 - the looking-after sentence stands before any
  // description, children's clothes included. Laurence: "The looking
  // after paragraph needs to come at the beginning, early on." The
  // V4.252 audit definition (description before the care sentence in
  // the opening) still found 252 child-and-grown-up stories, nearly
  // all the red/blue jumper sentence before staying/looking-after;
  // twins and one-child introductions are split from the clothes
  // sentence (TwinsIntro253 and friends) and the clothes stand after
  // the care sentence. The two First Lesson specials have no
  // looking-after: the children are grown women.
if (!guard.g303) { guard.g303 = 1;
const kit303 = JSON.stringify((MODES[S.mode].kit||{}).problems||{});
const late303 = [
  /\{(TreasureTwins234|TreasureTwinsPockets234|TreasureTwinsReverse234|TeddyTwins232|TeddyTwinsPocket232|TeddyTwinsApart232|TeddyTwinsPlain232|TeddyTwinsForest232|TeddyTwinsForest2_232|BellTwins|RainTwins|TeddyOneForest232|TeddyOneForestYears232|TeddyOnePocket232)\} \{[^}]*Stay/,
  /\{TeddyTwinsNoJumper232\} \{A\} wore a red jumper/,
  /\{A\} and \{B\} were \{Duck225Twins\}\. \{A\} wore a red jumper[^\\\"]*\{[^}]*Stay/,
  /\{A\} was eight, and \{Ahe\} wore a red jumper\. \{[^}]*Stay/,
  /\{AHe\} was eight years old, and \{Ahe\} wore a red jumper\. \{[^}]*Stay/,
  /\{AHe\} wore a red jumper with pockets\. \{AHe\} lived/,
  /\{BellTwins\} They lived in a small house/
];
for (const re303 of late303)
  if (re303.test(kit303)) add('303 clothes before looking after again', String(re303));
} }
{ // 304: V4.254 - the day is stated in the second paragraph, Saturday
  // is not repeated, that day/morning/evening never stands before its
  // anchor, and friend relationships are said once. Laurence: "Papa
  // was looking after.... that day. What day? ... There is too much
  // 'friends with' going on. It was a Saturday. That should be the
  // second paragraph." Audit of live V4.253, all 939 locked and
  // special stories: weekday first stated after paragraph 2 in 235,
  // weekday repeated in the opening in 103, unanchored that
  // day/morning/evening in 92, friend phrases repeated in 25; 422
  // stories with at least one. The day sentence now stands at the
  // start of paragraph 2, later weekday mentions in the opening are
  // that morning/that day, one morning/evening anchors the lullaby
  // and duckling openings, and the treasure tokens no longer say
  // friend of the family and friends for years beside Mr Claws the
  // very old friend.
if (!guard.g304) { guard.g304 = 1;
const kit304 = JSON.stringify((MODES[S.mode].kit||{}).problems||{});
const late304 = [
  /It was Saturday, so/,
  /had been friends for years, and [^"]*had arranged a beach tour/,
  /was a friend of the family, and [^"]*had arranged a beach tour/
];
for (const re304 of late304)
  if (re304.test(kit304)) add('304 day or friend fault again', String(re304));
} }
{ // 305: V4.255 - no repeated that day/morning/evening in an opening.
  // Laurence, on Treasure Hunt at the beach after V4.254: "Two
  // 'that day'." Audit of live V4.254, all 939 locked and special
  // stories, first eight paragraphs: 11 stories repeated that
  // day/morning/evening (teddy beach 4, treasure beach 5, lullaby
  // river 1, trick river 1); 63 of 5,619 cast-variant rows. The
  // redundant anchored repeats are removed - parents were away,
  // had come to the house, looking after them, going to the beach -
  // keeping one clear that morning/evening where the story needs it.
if (!guard.g305) { guard.g305 = 1;
const kit305 = JSON.stringify((MODES[S.mode].kit||{}).problems||{});
const late305 = [
  /parents were away that day/,
  /had come to the house that morning/,
  /looking after \{A\} and \{B\} that day/,
  /looking after \{A\} that day/,
  /going across the harbour to the beach that day/,
  /At the gate that morning/,
  /wore a red jumper that evening/
];
for (const re305 of late305)
  if (re305.test(kit305)) add('305 repeated that day/morning/evening again', String(re305));
} }
{ // 298: V4.248 - nobody is named in the plan before they are introduced
  // in the fifteen stories the V4.247 recheck found: Teddy beach 4,
  // Lullaby river 3, Trick river 7, jungle special 1. Introduction
  // wording must stand before the plan/taking/coming sentence in kit text.
if (!guard.g298) { guard.g298 = 1;
const checks298 = [
  ['teddy2c2a', /\{M\} wore a \{Mdress\}/, /were taking \{A\} and \{B\} to the beach/],
  ['teddy2c1a', /\{M\} wore a \{Mdress\}/, /was taking \{A\} and \{B\} to the beach/],
  ['teddy1c2a', /\{M\} wore a \{Mdress\}/, /were taking \{Ahim\} to the beach/],
  ['teddy1c1a', /\{M\} wore a \{Mdress\}/, /was taking \{Ahim\} to the beach/],
  ['lullaby2c2a', /\{A\} and \{B\} were \{twoKids\}/, /had planned a trip to the river/],
  ['lullaby2c1a', /\{A\} and \{B\} were \{twoKids\}/, /had planned a trip to the river/],
  ['lullaby1c2a', /\{P\} wore a \{Pdress\}/, /was coming to the river too/],
  ['trick2c2a', /\{A\} and \{B\} were \{twoKids\}/, /had planned a river trip/],
  ['trick2c1a', /\{A\} and \{B\} were \{twoKids\}/, /had arranged a trip to the river/],
  ['trick1c2a', /\{A\} was eight years old/, /was going to the river for a tour/],
  ['trick2c', /\{A\} and \{B\} were \{twoKids\}/, /were going to the river for a tour/],
  ['trick1c1a', /\{A\} was eight years old/, /was going on a trip to the river/],
  ['trick1c', /\{A\} was eight\./, /set out for the river/],
  ['trick1a', /\{M\} wore a \{Mdress\}/, /set out for the river/],
  ['jungleriver', /\{L\} was looking after \{A\} and \{B\}/, /had taken them to see a jungle waterfall/]
];
for (const [k, intro, plan] of checks298) {
    const Q = KIT_LITTLE.problems[k];
    const paras = Q && (Q.paras187 || Q.paras210 || Q.paras212 || Q.paras183);
    if (!paras || !paras.length) { add('298 key missing', k); continue; }
    const T = paras.slice(0, 6).join(' ');
    const i = T.search(intro), j = T.search(plan);
    if (i < 0) add('298 introduction missing in opening', k);
    else if (j < 0) add('298 plan missing in opening', k);
    else if (i > j) add('298 named in plan before introduction', k);
}
} }
{ // 297: V4.247 - the day is introduced before the gate, journey or want
  // in the twelve Lost Teddy stories Laurence's opening audit found late:
  // beach and Pudding Land, every shape with a child. The plan sentence
  // (going to the beach / Pudding Land, taking them to the beach) must
  // stand before the first best-friend wish or gate stop in the kit text.
if (!guard.g297) { guard.g297 = 1;
for (const k of ['teddy2c2a','teddy2c1a','teddy1c2a','teddy2c','teddy1c1a','teddy1c',
                 'teddypudding2c2a','teddypudding2c1a','teddypudding1c2a','teddypudding2c','teddypudding1c1a','teddypudding1c']) {
    const Q = KIT_LITTLE.problems[k];
    const paras = Q && (Q.paras187 || Q.paras232);
    if (!paras || !paras.length) { add('297 Teddy key missing', k); continue; }
    const T = paras.slice(0, 10).join(' ');
    const day = T.search(/going to the beach|taking \{[^}]+\}(?: and \{[^}]+\})? to the beach|going to Pudding Land/);
    const want = T.search(/I wish I had a best friend|At the gate/);
    if (day < 0) add('297 day not introduced in opening', k);
    else if (want >= 0 && day > want) add('297 day introduced after gate/want', k);
}
} }
{ // 296: V4.246 - selected people match the story people. Mill and special
  // stories carry the whole selected cast in plan.cast; whoList must name all
  // of them, including both grown-ups, and Gina must stand before Papa so she
  // takes the first grown-up role the originals were written for.
const pl296=s.plan||{}, cast296=Array.isArray(pl296.cast)?pl296.cast.filter(x=>typeof x==='string'&&x.trim()):[];
if(cast296.length){
  const who296=typeof whoList==='function'?whoList(s):[];
  const missing296=cast296.filter(n=>!who296.includes(n));
  if(missing296.length)add('296 selected person missing from story header: '+missing296.join(', '),k);
  const gi296=cast296.findIndex(n=>/^gina$/i.test(n)), pa296=cast296.findIndex(n=>/^papa$/i.test(n));
  if(gi296>=0&&pa296>=0&&gi296>pa296)add('296 Papa takes Gina first grown-up role',k);
} }
}   // V4.231: close the story loop (brace missing since before V4.230, state check could not run)
Object.entries(guard).forEach(([k,[a,b]])=>{if(a>20&&b/a>.9)add('7 a guard that guards nothing',k+': fires in '+Math.round(100*b/a)+'%')});
return {stories:n,faults:C,examples:EX}}

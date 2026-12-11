// Story Fairy regression corpus (V3.46, Muse's idea): every story Muse graded not clean becomes a permanent test case.
// Each case is rebuilt many times with the same choices, and every story is tested against every fault class found so far.
// Run: python3 tools/checks/pagecheck.py tools/checks/regression_check.js out.json   (expect "faults": {})
()=>{
const kit=KIT_LITTLE;
S.children[0].name='Evie';S.children[1].name='Noah';S.children[1].pron='he';
const gp=S.children.find(c=>c.along);if(gp){gp.name='Grandad';gp.pron='he';}
S.children[0].friends=[{name:'Rachel',pron:'she'}];
const CASES={
 B04:{heroes:['robot'],place:'moon',problem:'door',worry:'showoff',quirk:'slowcoach',season:'bonfire',length:'medium'},
 B06:{heroes:['buttercup'],place:'garden',problem:'storm',worry:'bedtime',quirk:'stubborn',object:'cloak',season:'christmas',naughty:'fox',length:'long'},
 B10:{heroes:['robot'],place:'river',problem:'storm',transport:'rocket',power:'water',naughty:'giant',themes:['thanks'],length:'long'},
 B14:{heroes:['kid:k1','kid:k2'],place:'beach',problem:'door',papa:true,quirk:'nosy',object:'stone',length:'short'},
 B19:{heroes:['kid:k1','kid:k2'],place:'palace',problem:'birthday',transport:'horse',friend:'pal:rachel',worry:'bedtime',power:'brave',object:'beans',themes:['kindness'],length:'medium'},
 B20:{heroes:['kid:k1','kid:k2'],place:'australia',problem:'egg',transport:'none',papa:true,quirk:'bossy',power:'water',length:'short'},
 B22:{heroes:['robot'],place:'giantland',problem:'race',transport:'none',friend:'pal:rachel',season:'bonfire',length:'short'},
 B24:{heroes:['buttercup'],place:'toyshop',problem:'bean',transport:'none',worry:'showoff',quirk:'nosy',season:'bonfire',length:'long'},
 C04:{heroes:['robot'],place:'space',problem:'recipe',transport:'broom',worry:'dark',quirk:'bossy',themes:['patience'],length:'medium'},
 C07:{heroes:['kid:k1','kid:k2'],place:'jungle',problem:'storm',transport:'carpet',quirk:'bossy',strength:'patient',power:'water',object:'cloak',conflict:'struggle',themes:['thanks'],length:'short'},
 C16:{heroes:['robot'],place:'australia',problem:'egg',transport:'none',friend:'pal:rachel',worry:'waiting',length:'long'},
 C17:{heroes:['knight'],place:'planet',problem:'bean',transport:'balloon',friend:'pal:rachel',quirk:'bossy',strength:'countonme',themes:['forgiveness'],length:'medium'},
 C20:{heroes:['wolfy'],place:'northpole',problem:'storm',transport:'none',friend:'pal:rachel',papa:true,worry:'missing',quirk:'pockets',length:'short'},
 D04:{heroes:['robot'],place:'moon',problem:'treasure',power:'magic',strength:'forgiving',themes:['loyalty'],length:'medium'},
 D06:{heroes:['buttercup'],place:'park',problem:'teddy',transport:'bike',friend:'kitten',power:'fast',worry:'losing',season:'snow',object:'cloak',quirk:'nosy',length:'medium'},
 D10:{heroes:['robot'],place:'river',problem:'race',transport:'tractor',friend:'owl',naughty:'goblin',power:'magic',worry:'newfood',length:'long'},
 D17:{heroes:['pirate'],place:'moon',problem:'rainbow',strength:'forgiving',power:'fast',object:'cloak',length:'medium'},
 D22:{heroes:['robot'],place:'witchland',problem:'rainbow',transport:'carpet',worry:'bedtime',length:'long'},
 D23:{heroes:['knight'],place:'park',problem:'poorly',transport:'balloon',naughty:'fox',power:'fast',worry:'greedy',season:'bonfire',quirk:'slowcoach',themes:['loyalty'],length:'medium'},
 E04:{"heroes": ["robot"], "themes": ["kindness"], "friend": "pal:rachel", "place": "planet", "transport": "train", "problem": "door", "object": "map", "length": "medium", "quirk": "stubborn"},
 E12:{"heroes": ["buttercup"], "strength": "honest", "friend": "kitten", "place": "sea", "transport": "bike", "naughty": "troll", "problem": "birthday", "power": "reader", "worry": "forgetful", "season": "birthday", "length": "medium"},
 E16:{"heroes": ["robot"], "friend": "owl", "place": "jungle", "transport": "bike", "problem": "elves", "power": "reader", "length": "medium"},
 E21:{"heroes": ["wolfy"], "themes": ["generosity"], "place": "planet", "transport": "carpet", "naughty": "fox", "problem": "wishes", "worry": "jealous", "object": "map", "length": "long", "quirk": "stubborn"},
 E22:{"heroes": ["robot"], "friend": "puppy", "place": "faraway", "transport": "hovercraft", "problem": "elves", "season": "summer", "length": "medium"},
 F09:{"heroes":["bunny"],"strength":"generous","place":"pudding","transport":"secret","problem":"treasure","length":"long","quirk":"daydreamer"},
 F20:{"heroes":["wolfy"],"friend":"puppy","place":"northpole","transport":"secret","problem":"poorly","worry":"greedy","length":"medium","papa":true,"quirk":"daydreamer"},
 G01:{"heroes":["wolfy"],"friend":"pal:rachel","place":"garden","season":"bonfire","length":"medium"},
 G02:{"heroes":["wolfy"],"friend":"pal:rachel","place":"garden","season":"bonfire","problem":"alien","naughty":"witch","quirk":"chatterbox","strength":"goodfriend","length":"medium"},
 L01:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"alien","naughty":"witch","quirk":"chatterbox","strength":"goodfriend","length":"medium"},
 L02:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","worry":"missing","quirk":"pockets","themes":["kindness"],"length":"medium"},
 L03:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"treasure","object":"map","power":"magic","worry":"showoff","length":"long"},
 L04:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"egg","quirk":"stubborn","length":"medium"},
 L05:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"alien","themes":["loyalty"],"worry":"sharing","quirk":"chatterbox","length":"medium"},
 L06:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"compass","quirk":"bossy","length":"medium"},
 L07:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"treasure","strength":"honest","power":"singing","quirk":"nosy","length":"medium"},
 L08:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"staircase","themes":["yourself"],"strength":"countonme","power":"fast","object":"cloak","quirk":"slowcoach","length":"medium"},
 L09:{"_grown":"Rachel","heroes":["wolfy"],"papa":true,"place":"garden","season":"bonfire","problem":"egg","strength":"forgiving","naughty":"troll","worry":"sharing","object":"boots","length":"medium"},
 T01:{"heroes":["kid:k1"],"papa":true,"place":"sea","length":"medium"},
 T03:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"faraway","transport":"none","length":"medium"},
 T05:{"heroes":["kid:k1"],"papa":true,"place":"museum","season":"snow","length":"medium"},
 T15:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"museum","problem":"star","length":"medium"},
 T24:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"castle","problem":"poorly","length":"medium"},
 U03:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"castle","season":"bonfire","length":"medium"},
 U06:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"witchland","problem":"egg","season":"snow","worry":"untidy","length":"long"},
 U09:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"space","problem":"compass","length":"medium"},
 U17:{"heroes":["kid:k1"],"papa":true,"place":"moon","problem":"easter","transport":"none","length":"medium"},
 U21:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"desert","object":"map","length":"medium"},
 U24:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"sea","problem":"poorly","length":"medium"},
 Y02:{"heroes":["kid:k2"],"papa":true,"place":"giantland","problem":"echo","naughty":"troll","length":"medium"},
 Y17:{"heroes":["kid:k1"],"papa":true,"place":"space","problem":"upsidedown","worry":"missing","length":"medium"},
 Z07:{"heroes":["kid:k1"],"papa":true,"place":"museum","problem":"shadow","transport":"balloon","length":"medium"},
 Z18:{"heroes":["kid:k1","kid:k2"],"papa":true,"place":"palace","problem":"teddy","transport":"balloon","length":"medium"},
 AA15:{"heroes": ["kid:k1", "kid:k2"], "place": "sea", "problem": "bell", "worry": "sharing", "season": "summer", "length": "medium", "papa": true},
 AA16:{"heroes": ["kid:k2"], "place": "france", "problem": "elves", "length": "medium", "papa": true},
 AA10:{"heroes": ["kid:k2"], "place": "garden", "problem": "compass", "length": "long", "papa": true},
 AA03:{"heroes": ["kid:k1", "kid:k2"], "strength": "honest", "place": "museum", "problem": "recipe", "length": "medium", "papa": true, "quirk": "clumsy"}
};
const ANIMAL=['wolfy','bunny','hedgehog','dragon'];
const F={},EX={};const add=(k,x)=>{F[k]=(F[k]||0)+1;if(!EX[k])EX[k]=x};let n=0;
Object.entries(CASES).forEach(([id,c])=>{for(let r=0;r<25;r++){
 // V4.84: the joke switch is retired - the _grown cases now only vary the grown-up's name and pronoun
 if(gp){gp.name=c._grown||'Grandad';gp.pron=c._grown?'she':'he';}const o=Object.assign(CHOICE0(),c);delete o._grown;let s;try{s=buildStory(o)}catch(e){add('page error',id+': '+e.message);continue}
 n++;const P=s.paras,T=P.join(' '),pl=s.plan||{},PL=pl.place||o.place,one=o.heroes.length===1,h=o.heroes[0];
 const party=o.heroes.length+(o.papa?1:0)+(o.friend&&o.friend!=='none'?1:0);
 const ex=re=>id+': '+((T.match(re)||[''])[0]).slice(0,110);
 if(one&&h==='robot'){const re=/[^.]*(hats and scarves|warm their hands|got a stitch|heart went thump|heartbeats|pockets|wrist)[^.]*/;if(re.test(T)&&!/\b(giants|animals|people|folk)\b/.test((T.match(re)||[''])[0]))add('machine body',ex(re));}
 if(one&&h==='buttercup'){const re=/hats and scarves and mittens/;if(re.test(T))add('fairy clothes',ex(re));}
 if(one&&ANIMAL.includes(h)){const re=/[^.]*\b(pockets|wrist)\b[^.]*/;if(re.test(T))add('animal pockets',ex(re));}
 {const re=/[^.]*(everyone else had gone very quiet|everyone else was far too busy|Somebody small had lost)[^.]*/;if(re.test(T))add('unnamed crowd',ex(re));}
 {const re=/[^.]*\b[Aa] little (mouse|moon-mouse)\b(?! called)[^.]*/;if(re.test(T))add('invented mouse',ex(re));}
 if(o.problem==='bean'&&/I'll look underwater/.test(T))add('underwater on the cloud',id);
 if((kit.indoorPlaces||[]).includes(PL)&&/fallen out of its nest|mind the puddles/.test(T))add('outdoors indoors',ex(/[^.]*(fallen out of its nest|mind the puddles)[^.]*/));
 if(one&&!o.papa&&!o.friend&&/everyone began to shrink/.test(T))add('solo everyone',id);
 if(party<=3&&/You carry this\. You carry that|Everybody else, stand here|"You look there,"/.test(T))add('bossy crowd',ex(/[^.]*(You carry this|Everybody else|You look there)[^.]*/));
 for(let j=1;j<P.length;j++)if(/^(Back home|When they got home)\b/.test(P[j])&&/^(Back home|When they got home)\b/.test(P[j-1]))add('home twice',id);
 {const comp=[o.friend==='pal:rachel'?'Rachel':null,o.papa?'Grandad':null].filter(Boolean);
  if(comp.length){const nm=pl.heroes?(pl.heroes.length>1?pl.heroes.slice(0,-1).join(', ')+' and '+pl.heroes.slice(-1):pl.heroes[0]):'';
   const intro=Math.max(...comp.map(c=>P.findIndex(p=>p.includes(c))));
   const k=P.findIndex((p,i)=>i>intro&&new RegExp('^(One evening, )?'+nm+' (found (himself|herself|themselves)|slid|landed|set off)\\b').test(p));
   if(intro>=0&&k>=0&&!comp.every(c=>P[k].includes(c)))add('companion left behind at the start',id+': '+P[k].slice(0,100));}}
 // V3.47 classes (batch 3)
 if(P.some(p=>/^"[^"]*" (it|he|she|they) (cawed|said|called|squeaked|laughed|squawked)\b/.test(p)))add('orphan payoff fragment',ex(/"[^"]*" (it|he|she|they) (cawed|said|called|squeaked|laughed|squawked)[^.]*\./));
 {const hi=P.findIndex(p=>/\b(carried|took|brought) them (all )?home\b|\bset off (for )?home\b|one last goodnight/.test(p));if(hi>=0&&P.slice(hi+1).some(p=>/crossed the (finishing )?line|gold medal|finishing line/.test(p)))add('home before the finish',id);}
 if(one&&!o.papa&&!(o.friend&&o.friend!=='none')&&P.some(p=>/\b[Ee]veryone (squeezed|huddled|crowded|held|climbed|hid|piled|snuggled)\b/.test(p)&&!/May I come in/.test(p)&&!(pl.helper&&p.includes(String(pl.helper).split(',')[0]))))add('solo everyone (object)',ex(/[^.]*[Ee]veryone (squeezed|huddled|crowded|held|climbed|hid|piled|snuggled)[^.]*/));
 if(one&&!o.papa&&!(o.friend&&o.friend!=='none')&&/called everyone else/.test(T))add('solo everyone else',id);
 if(one&&h==='buttercup'&&/\bmittens?\b/.test(T))add('fairy mitten',ex(/[^.]*\bmittens?\b[^.]*/));
 if(one&&h==='robot'&&/\b(his|her) (hair|toes)\b|your heart feel/.test(T))add('machine hair, toes or heart',ex(/[^.]*\b((his|her) (hair|toes)|your heart feel)\b[^.]*/));
 // V3.49 (batch 5)
 if(one&&!o.papa&&!(o.friend&&o.friend!=='none')&&/everyone called|everyone sighed|Everyone was stuck, and nobody knew/.test(T))add('solo everyone (daydreamer)',ex(/[^.]*(everyone called|everyone sighed|Everyone was stuck)[^.]*/));
 if(one&&ANIMAL.includes(h)&&/(Wolfy|Pip|Prickles|Ember|He|She) had a handful|tapped (him|her) on the shoulder/.test(T))add('animal handful or shoulder',ex(/[^.]*(handful|on the shoulder)[^.]*/));
 // V3.50: a season in the garden is at home and ladybird-sized (Laurence's real story)
 if(PL==='garden'&&/Even in the garden|toast marshmallows|warm (their|his|her) hands/.test(T))add('garden season touch',ex(/[^.]*(Even in the garden|toast marshmallows|warm (their|his|her) hands)[^.]*/));
 // V3.51: Laurence's real Wolfy story (G02)
 if(/ colours faded/.test(T)&&/undid every bit of the mischief/.test(T)&&!/colours came flooding back/.test(T))add('colours never come back',id);
 if(/Nobody has tried doing it all together yet/.test(T))add('vague chatterbox solve',id);
 if(o.quirk&&o.strength&&P.some(p=>{const n=(p.match(/\b(was a chatterbox|was always the very best of friends|was always cheerful|was a bit of a slowcoach|was very nosy|could be a little bit bossy|was a little bit clumsy|was a daydreamer)\b/g)||[]).length;return n>=3}))add('trait stack',id);
 {const k=P.findIndex(p=>/waved goodbye too/.test(p));if(k>=0&&/went slowly home[^.]*\.[^"]*waved goodbye too/.test(P[k]))add('goodbye after going home',id);}
 // V3.54: Laurence's corner batch (Muse: 0 of 24 clean)
 if(/a bit fat/.test(T))add('the retired bit fat joke stands in a story (V4.84)',id);   // V4.84: the joke is extinct for every grown-up, not only for one without the switch
 if(/"Goodnight,"[A-Z]/.test(T))add('goodnight splice',ex(/"Goodnight,"[A-Z][^.]*/));
 if(party>1&&/\b(home to|set off for) a cosy kennel/.test(T))add('everyone goes home to the kennel',id);
 if(o.papa&&new RegExp((c._grown||'Grandad')+' arrived with').test(T))add('grown-up arrives though already there',id);
 if(!/Goodnight[^.]*\.$/.test(P[P.length-1]))add('goodnight not the last word',id+': '+P[P.length-1].slice(-60));
 // V3.55: corner batch 2
 if(PL==='garden'&&/the children and the animals|The littlest ones/.test(T))add('garden crowd',ex(/[^.]*(the children and the animals|The littlest ones)[^.]*/));
 if(PL!=='fairyland'&&/\b(?<!worry )(shrank|began to shrink)\b|as small as (a )?ladybirds?/.test(T))add('size change outside Fairy Land',ex(/[^.]*(shrank|began to shrink|as small as (a )?ladybirds?)[^.]*/));
 {const f=T.search(/firework|began to get dark/i),k=T.indexOf('As the sky grew dusky, it lit up with fireworks');if(f>=0&&k>f)add('time goes backwards',id);}
 if(/the way to go next/.test(T))add('vague pointer',ex(/[^.]*the way to go next[^.]*/));
 if(/all tried together, all at once|So for the third try, everybody helped/.test(T))add('vague together solve',id);
 if(s.heroKind&&/cupboard under the stairs/.test(T))add('object home not the hero\'s',id);
 if((pl.quirk==='chatterbox'||pl.quirk==='loud')&&(pl.worry||{}).key==='shy'||pl.quirk==='slowcoach'&&(pl.powers||[]).some(q=>q.key==='fast')){if(/chatterbox|slowcoach|loudest voice/.test(T))add('contradicting traits',id);}
 // V3.59: the helper is named only after being met
 // V4.77: the lullaby's planned trip names the helper as another friend by design (Laurence's second reader pass) - not a naming before introduction; her seed still introduces her, and the engine's own V3.68 pass blanks the same sentence
 {const pk=kit.places[PL]||{},full=pk.helper,sh=pk.helperShort;if(full&&sh&&PL!=='fairyland'&&!(pl.heroes||[]).some(x=>x.includes(sh)||sh.includes(x))&&!T.slice(0,T.indexOf(sh)).match(/\bcalled$/)){const TQ=T.replace(/"[^"]*"/g,m=>' '.repeat(m.length)).replace(/had planned a trip to [^.\n]*\./g,m=>' '.repeat(m.length)).replace(/[^.\n]*had said (he|she) would show [^.\n]*how to do it\./g,m=>' '.repeat(m.length)).replace(/[^.\n]*had said (he|she) would be watching for [^.\n]*\./g,m=>' '.repeat(m.length)),a=TQ.indexOf(sh),b=TQ.indexOf(full);if(a>=0&&b>a)add('helper before introduction',id+': '+T.slice(Math.max(0,a-60),a+40));}}   // V4.92: the den's premise names the promised teacher by design (Laurence) - that sentence is blanked for this search too, as the engine's own first-mention pass blanks it, so the guide's introduction stays in his seed
 // V3.60: form state and place (typical batch)
 {const a=P.findIndex(p=>/\bturned into\b/.test(p));if(a>=0){let b=P.findIndex((p,i)=>i>a&&/turned back into|back into themselves/.test(p));if(b<0)b=P.length;const W=P.slice(a+1,b).join(' ').replace(/"[^"]*"/g,''),form=(P[a].match(/turned into ([^,.]+)/)||['',''])[1];
  if(/merm|merfolk/.test(form)&&/\b(his|her|their|my|your) (feet|legs|toes)\b/.test(W))add('form body (merfolk)',ex(/[^.]*\b(his|her|their|my|your) (feet|legs|toes)\b[^.]*/));
  if(/mouse|mice/.test(form)&&/\b(his|her|their|my|your) (hands|shoulders|fingers)\b/.test(W))add('form body (mouse)',ex(/[^.]*\b(his|her|their|my|your) (hands|shoulders|fingers)\b[^.]*/));}}
 if(/Evie and Noah turned into little knights and princesses/.test(T))add('knights and princesses for two',id);
 if(o.heroes.length>1&&/carried them on (his|her) shoulders/.test(T))add('two on one pair of shoulders',id);
 if(/market stall/.test(T)&&!['france','usa','kenya','japan','australia'].includes(PL))add('market stall out of place',id);
 if(PL==='sea'&&/\brabbit\b/.test(T))add('rabbit under the sea',id);
 if(/snowy day in the (museum|castle|palace|toyshop)/.test(T))add('snow indoors',id);
 // V3.61: typical batch 2
 if((kit.indoorPlaces||[]).includes(PL)&&/lit a little bonfire/.test(T))add('bonfire indoors',id);
 if(['space','moon','planet'].includes(PL)&&/windowsill|on a stall|on a gate/.test(T))add('earth things in space',id);
 if(PL==='desert'&&/mind the puddles/.test(T))add('puddles in the desert',id);
 if(PL==='sea'&&/plumped up the pillows|sunshine flowers/.test(T))add('dry things under the sea',id);
 if(/on their mitten\b/.test(T))add('one mitten for two',id);
 if(/because there was empty/.test(T))add('grammar: there was empty',id);
 if(/red a pointy hat/.test(T))add('grammar: red a pointy hat',id);
 {const h=P.findIndex(p=>/\b(went slowly home|set off (for )?home|went home)\b/.test(p));if(h>0&&P.slice(3,h).some(p=>/^(That evening|That night), \S+( and \S+)? (didn't ask for the television|put a few toys back|put all the toys back|smiled a sleepy smile)/.test(p)))add('that evening before going home',id);}
 if(o.papa&&/A moonbeam came down/.test(T)&&!/with Grandad close behind/.test(T)&&!/Grandad[^.]*moonbeam|moonbeam[^.]*Grandad/.test(T))add('grown-up left out of the journey',id);
 // V3.65
 {const tb=(T.match(/[^.]*turned back into themselves[^.]*/)||[''])[0];const hs=(kit.places[PL]||{}).helperShort;if(hs&&tb.includes(hs))add('helper turned back',id+': '+tb.slice(0,100));if(/Grumble|Gobbo|Grizzle/.test(tb))add('naughty one turned back',id);}
 {const h=P.findIndex(p=>/\b(went slowly home|set off (for )?home)\b/.test(p));if(h>=0&&P.slice(h+1).some(p=>/^(That evening|That night), [^.]*(was helping to look|floated up, up, up|when a voice)/.test(p)))add('premise after going home',id);}
 // V3.67
 {const hi=P.findIndex(p=>/^Then (the|they)[^.]*\bhome\b/.test(p)&&/balloon|plane|boat|broomstick|train|car\b|Chestnut|tractor|bike|carpet|rocket|hovercraft|submarine|sledge/.test(p));let ei=-1;P.forEach((p,k)=>{if(/^(Home at last|Back home|That night|When [^.]* got home)/.test(p))ei=k});if(hi>=0&&ei>hi+1&&P.slice(hi+1,ei).some(p=>!/^(Home at last|Back home|That night|When [^.]* got home)/.test(p)&&/Time to go home|party|danced|found|there was/.test(p)))add('journey home before the end',id);}
 if(/had climbed up the beanstalk too/.test(T))add('helper climbs the beanstalk',id);
 if(/gave her a sticker/.test(T))add('sticker',id);
 // V3.68
 if(/jam sandwich on a windowsill|jam tart on a stall|thumbprint on a gate/.test(T))add('compass spots not the place\'s',id);
 if(/spilled a drop of water on the recipe book/.test(T))add('wet recipe line',id);
 if((pl.powers||[]).length>1&&!(pl.powers||[]).every(q=>q.key===pl.powers[0].key))add('two powers',id);
 // V3.69
 if(/always kind, always curious, and always ready for fun/.test(T)&&(pl.quirk||pl.strength||pl.worry||(pl.powers||[]).length||(pl.themes||[]).length||pl.object||pl.season))add('profile line with an extra',id);
 if(/waking in the wet/.test(T))add('wet recipe remnant',id);
 if(/asleep[^.]*\.[^"]*gave [^.]* a big goodnight hug/.test(P[P.length-1]))add('hug after asleep',id);
 // V3.48: the hero's body, read through the whole story (Muse, batch 4)
 {const b=bodySlips(s);if(b.length)add('body anywhere in the story',id+': '+b[0].slice(0,110));}
 if(/[\u0001-\u0004]|\{\w+\}/.test(T))add('leftover marker',ex(/[^.]*([\u0001-\u0004]|\{\w+\})[^.]*/));
}});
return {stories:n,cases:Object.keys(CASES).length,faults:F,examples:EX};
}

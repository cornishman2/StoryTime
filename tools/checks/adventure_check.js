()=>{const kit=KIT_LITTLE,K='__KEY__',R=a=>a[Math.floor(Math.random()*a.length)],c={},ex={};let n=0,err=0,errEx='';const add=(k,t)=>{c[k]=(c[k]||0)+1;if(!ex[k])ex[k]=t};
['unfilled word','undefined or NaN','unmatched speech marks','sentence ends with to','Shhh','group word, child alone, before the helper','same sentence twice','first find never followed or used'].forEach(k=>c[k]=0);
const ends=Object.keys(kit.endingsList),trans=[null,null,'none','secret',...Object.keys(kit.transport)];
for(let r=0;r<3000;r++){const two=Math.random()<.5;const o={heroes:two?['kid:k1','kid:k2']:['kid:k1'],place:R(Object.keys(kit.places)),problem:K,transport:R(trans),conflict:'none',naughty:Math.random()<.3?R(Object.keys(kit.naughty)):'none',ending:R([null,...ends]),power:Math.random()<.4?R(Object.keys(kit.powers)):null,worry:Math.random()<.3?R(Object.keys(kit.worries)):null,papa:Math.random()<.4,friend:Math.random()<.4?R(['pony','puppy','owl','kitten']):null,quirk:Math.random()<.4?R(['clumsy','chatterbox','slowcoach','pockets','loud','nosy','daydreamer','bossy']):null,themes:[],length:R(['short','medium','long']),asks:false};
 let s;try{s=buildStory(o)}catch(e){err++;if(!errEx)errEx=String(e).slice(0,200);continue} n++;const t=s.paras.join(' ');let m;
 if(m=t.match(/[^.]*\{[A-Za-z0-9]+\}[^.]*/))add('unfilled word',m[0]);
 if(m=t.match(/[^.]*\b(undefined|NaN|null)\b[^.]*/))add('undefined or NaN',m[0]);
 s.paras.forEach(p=>{if((p.match(/["“”]/g)||[]).length%2)add('unmatched speech marks',p.slice(0,200))});
 if(m=t.match(/[^.!?]*\bto[.!?]/))add('sentence ends with to',m[0]);
 if(/\bs+h+h+\b/i.test(t))add('Shhh','');
 const seen={};s.paras.forEach(p=>p.split(/(?<=[.!?]["”]?)\s+(?=["“A-Z])/).forEach(x=>{if(x.length>40&&!/^["“]/.test(x)&&!/!"$/.test(x)){if(seen[x])add('same sentence twice',x);seen[x]=1}}));
 if(!two&&!o.papa&&!o.friend){const hp=[s.plan.helper,s.plan.helperShort,s.plan.keeper&&s.plan.keeper.name].filter(Boolean);let met=false;
  s.paras.forEach((p,i)=>{if(i<1||o.transport==='secret')return;p.split(/(?<=[.!?]["”]?)\s+(?=["“A-Z])/).forEach(x=>{if(hp.some(h=>x.includes(h)))met=true;if(!met&&/\b(everyone|everybody|they all|each other)\b/.test(x.replace(/"[^"]*"/g,'')))add('group word, child alone, before the helper',x)})})}
}
return {n,err,errEx,c,ex}}

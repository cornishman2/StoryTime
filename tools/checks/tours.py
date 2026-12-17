import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out','current')
from playwright.sync_api import sync_playwright
import http.server, threading, functools, re
srv=http.server.ThreadingHTTPServer(('127.0.0.1',9674),functools.partial(http.server.SimpleHTTPRequestHandler,directory=OUT))
srv.RequestHandlerClass.log_message=lambda *a:None
threading.Thread(target=srv.serve_forever,daemon=True).start()
res=[]
def ck(n,ok,info=''): res.append(bool(ok)); print(('PASS ' if ok else 'FAIL ')+n, '' if ok else info)
STUB="window.__said=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speak:u=>{window.__said.push(u.text)},cancel(){},getVoices:()=>[],pause(){},resume(){},speaking:false}});window.SpeechSynthesisUtterance=function(t){this.text=t};"
KIDS=[{'id':'k1','name':'Frankie','pron':'she','pet':{'name':'','kind':'puppy','pron':'he'},'limit':0,'powers':[],'worry':None,'friends':[]},
      {'id':'k2','name':'Flora','pron':'she','pet':{'name':'','kind':'puppy','pron':'he'},'limit':0,'powers':[],'worry':None,'friends':[]}]
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':400,'height':860}); ctx.add_init_script(STUB); pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); J=pg.evaluate
    pg.goto('http://127.0.0.1:9674/index.html'); J("s=>{localStorage.setItem('st_settings', JSON.stringify(s)); localStorage.setItem('st_welcomed','true')}",{'children':KIDS}); pg.reload(); pg.wait_for_timeout(400)
    J("try{choice.adv='treasure'}catch(e){}; tellStory(); saveInto()")   # V4.231: Make is locked - an adventure must be chosen; J("openGrown()"); pg.wait_for_timeout(150)
    secs=J("[...document.querySelectorAll('.card h3, h2.moresec')].map(e=>e.textContent)")
    print('   More:', ' | '.join(secs))
    ck('More: Who\'s listening, Help, Backup first', secs[:3]==["Who's listening?",'❓ Help: how Story Fairy works','💾 Backup'], secs[:3])
    ck('More: old cards gone', not any(x in secs for x in ['Reading a story yourself','Recorded stories','Saved stories']))
    ck('Help lists 5 tours', J("document.querySelectorAll('#help-card button.row').length")==5)
    for tid in ['start','make','voice','improve','keep']:
        J(f"tourStart('{tid}')"); n=J("tour.t.steps.length"); missing=[]
        for i in range(n):
            pg.wait_for_timeout(450)
            has_target = J("!!tour.t.steps[tour.i].target")
            if has_target and not J("!!document.querySelector('#tour .tspot')"): missing.append(i+1)
            if i==1: pg.screenshot(path=f'tour_{tid}.png')
            if i<n-1: J("tourGo(1)")
        ck(f'tour "{tid}": all {n} steps find their button', not missing, missing)
        J("tourEnd()"); pg.wait_for_timeout(200)
        ck(f'tour "{tid}": closes cleanly', not J("!!document.getElementById('tour')") and J("tour===null"))
    said=J("window.__said"); bad=[s for t in said for s in re.split(r'(?<=[.!?])\s+',t) if re.search(r'\bto[.!?]*$',s.strip()) or 'Shh' in s]
    ck('spoken: no sentence ends with "to", no Shhh (%d steps spoken)'%len(said), not bad, bad)
    J("tourStart('start')"); pg.wait_for_timeout(400); J("tour.mute=true; tourShow()"); pg.wait_for_timeout(300); ck('mute button', '🔇' in J("document.querySelector('#tour .thead').innerText")); J("tourEnd()")
    ck('no page errors', not errs, errs[:3]); print(sum(res),'/',len(res)); b.close()

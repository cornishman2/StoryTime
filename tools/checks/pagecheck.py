import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out','current')
from playwright.sync_api import sync_playwright
import http.server, threading, functools, sys, json
port=9690; js=open(sys.argv[1]).read()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(http.server.SimpleHTTPRequestHandler,directory=OUT))
threading.Thread(target=srv.serve_forever,daemon=True).start()
KIDS=[{'id':'k1','name':'Frankie','pron':'she','pet':{'name':'Biscuit','kind':'puppy','pron':'he'},'limit':0,'powers':['strong'],'worry':None,'friends':[]},{'id':'k2','name':'Flora','pron':'she','pet':{'name':'Pip','kind':'kitten','pron':'she'},'limit':0,'powers':['fly'],'worry':None,'friends':[]}]
with sync_playwright() as p:
    pg=p.chromium.launch().new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/index.html'); pg.evaluate("s=>{localStorage.setItem('st_settings', JSON.stringify(s)); localStorage.setItem('st_welcomed','true')}",{'children':KIDS,'papa':{'name':'Papa','pron':'he'}}); pg.reload(); pg.wait_for_timeout(500)
    r=pg.evaluate(js); open(sys.argv[2],"w").write(json.dumps(r)); print(errs[:2])

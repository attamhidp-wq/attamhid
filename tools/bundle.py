import hashlib as _hl
def _bundle_js(out):
    pat=re.compile(r'(?:<script[^>]*src="js/[^"]+\.js"[^>]*></script>\s*){3,}')
    def rep(m):
        tags=re.findall(r'<script([^>]*)src="(js/[^"]+\.js)"([^>]*)></script>',m.group(0))
        parts=[];ids=[]
        for a,src,b in tags:
            parts.append(open(os.path.join(R,src),encoding='utf-8').read())
            mm=re.search(r'id="([^"]+)"',a+b)
            if mm: ids.append(mm.group(1))
        body='\n;\n'.join(parts);h=_hl.sha256(body.encode()).hexdigest()[:10]
        name='js/bundle-%s.js'%h;open(os.path.join(R,name),'w',encoding='utf-8',newline='').write(body)
        first='<script id="%s" charset="utf-8" src="%s"></script>'%(ids[0],name) if ids else '<script charset="utf-8" src="%s"></script>'%name
        return first+''.join('<script id="%s"></script>'%i for i in ids[1:])
    return pat.sub(rep,out)
def _bundle_css(out):
    pat=re.compile(r'(?:<link[^>]*rel="stylesheet"[^>]*href="js/[^"]+\.css"[^>]*>\s*){2,}')
    def rep(m):
        tags=re.findall(r'<link([^>]*)href="(js/[^"]+\.css)"([^>]*)>',m.group(0))
        parts=[];ids=[]
        for a,src,b in tags:
            parts.append(open(os.path.join(R,src),encoding='utf-8').read())
            mm=re.search(r'id="([^"]+)"',a+b)
            if mm: ids.append(mm.group(1))
        body='\n'.join(parts);h=_hl.sha256(body.encode()).hexdigest()[:10]
        name='js/bundle-%s.css'%h;open(os.path.join(R,name),'w',encoding='utf-8',newline='').write(body)
        first='<link rel="stylesheet" id="%s" href="%s">'%(ids[0],name) if ids else '<link rel="stylesheet" href="%s">'%name
        return first+''.join('<style id="%s"></style>'%i for i in ids[1:])
    return pat.sub(rep,out)
out=_bundle_css(_bundle_js(out))

def _move_scripts(out):
    scripts=[]
    def rep(m):
        if 'id=p358' in m.group(0): return m.group(0)
        scripts.append(m.group(0));return ''
    out=re.sub(r'<script[^>]*>[\s\S]*?</script>',rep,out)
    return out.replace('</body>',''.join(scripts)+'</body>',1)
out=_move_scripts(out)
LOADER="<script id=\"p505-lazy\">(function(){var done=false;function load(){if(done)return;done=true;var els=[].slice.call(document.querySelectorAll('script[data-lazy-src]'));var i=0;function next(){if(i>=els.length){window.__lazyDone=1;return}var s=document.createElement('script');s.src=els[i].getAttribute('data-lazy-src');s.async=false;s.onload=s.onerror=function(){i++;next()};document.body.appendChild(s)}next()}function arm(){if(window.requestIdleCallback)requestIdleCallback(load,{timeout:1500});else setTimeout(load,600)}if(document.readyState==='complete')arm();else window.addEventListener('load',arm);['pointerdown','keydown','touchstart'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true})});setTimeout(load,6000)})();</script>"
def _lazy_heavy(html):
    seen=[False]
    def rep(m):
        tag,src=m.group(0),m.group(1)
        if 'jszip' in src and ' defer' not in tag:
            return tag.replace('<script ','<script defer ',1)
        base=src.rsplit('/',1)[-1]
        if base.startswith('bundle-') and os.path.exists(src) and os.path.getsize(src)>300000:
            seen[0]=True
        if seen[0] and src.startswith('js/'):
            return tag.replace('src="','data-lazy-src="',1)
        return tag
    html=re.sub(r'<script[^>]*src="([^"]+)"[^>]*></script>',rep,html)
    if 'data-lazy-src' in html and 'p505-lazy' not in html:
        html=html.replace('</body>',LOADER+'</body>',1)
    return html
out=_lazy_heavy(out)
out=re.sub(r'<div id="ati-gate".*?</div>','',out,flags=re.S)

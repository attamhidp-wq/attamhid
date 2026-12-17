import re,os,hashlib,sys
R=sys.argv[1]; ver=sys.argv[2]
app=open(os.path.join(R,'app.html'),encoding='utf-8').read()
parts=[]; seg=[]; segnames=[]; out=[]; last=0; n=0
def flush():
    global seg,segnames,n
    if not seg: return
    body='\n;\n'.join(seg)
    h=hashlib.sha256(body.encode()).hexdigest()[:10]
    fn=f'js/{ver}bundle{n}-{h}.js'; n+=1
    open(os.path.join(R,fn),'w',encoding='utf-8',newline='').write(body)
    out.append(f'<script charset="utf-8" src="{fn}"></script>')
    print(fn,len(body.encode())//1024,'KB from',len(segnames),'scripts')
    seg=[];segnames=[]
for m in re.finditer(r'<script([^>]*)>([\s\S]*?)</script>',app):
    a,b=m.group(1),m.group(2)
    src=re.search(r'src="([^"]+)"',a)
    is_local=src and src.group(1).split('?')[0].startswith('js/')
    is_inline=not src and 'application/ld+json' not in a
    if is_local or is_inline:
        out.append(app[last:m.start()]) if False else None
        # collect, but need preserve intervening HTML: only merge consecutive scripts separated by whitespace
        between=app[last:m.start()]
        if seg and between.strip():
            flush(); out.append(between)
        elif not seg:
            out.append(between)
        if is_local:
            p=src.group(1).split('?')[0]
            seg.append('/* '+p+' */\n'+open(os.path.join(R,p),encoding='utf-8').read()); segnames.append(p)
        else:
            seg.append(b); segnames.append('inline:'+a.strip()[:30])
        last=m.end()
    else:
        flush(); out.append(app[last:m.end()]); last=m.end()
flush(); out.append(app[last:])
open(os.path.join(R,'app.html'),'w',encoding='utf-8',newline='').write(''.join(out))

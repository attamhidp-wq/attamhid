EXTRA485=['js/v463-reregister-fix.js', 'js/v465-calendar-fix.js', 'js/v466-calendar-preview.js', 'js/v467-portal-calendar.js', 'js/v468-portal-return.js', 'js/v469-calendar-dedupe.js', 'js/v470-calendar-live-fix.js', 'js/v471-student-notice.js', 'js/v472-notice-data.js']
#!/usr/bin/env python3
"""يبني index.html الخفيف من src/index.html: تُفصل السكربتات الكبيرة إلى ملفات js/ مستقلة (بالترتيب نفسه)
حتى يخزّنها المتصفح ويعيد استخدامها دون إعادة تحميل أو إعادة تحليل، وتُحمَّل الخطوط دون حجب العرض.
التعديل يكون دائماً في src/index.html ثم: python3 tools/build.py"""
import re, hashlib, json, os, sys, subprocess
# v322: فحص أسماء الجهات قبل البناء — يتوقف البناء عند أي مخالفة
if subprocess.call([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'doclint.py')]) != 0:
    sys.exit('build aborted: doclint failed')
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UG = os.path.join(R, 'tools/uglify/bin/uglifyjs')
CACHE = os.path.join(R, 'tools/.mincache')
os.makedirs(CACHE, exist_ok=True)
def minify(body, h):
    """ضغط آمن: يُبقي الأسماء العامة كما هي (السكربتات تتشارك النطاق العام) ويحافظ على أسماء الدوال"""
    cp = os.path.join(CACHE, h + '.js')
    if os.path.exists(cp):
        return open(cp, encoding='utf-8').read()
    try:
        r = subprocess.run(['node', UG, '-c', 'merge_vars=false', '-m', '--keep-fnames', '--comments', 'false'], input=body.encode('utf-8'), capture_output=True, timeout=600)
        if r.returncode != 0 or not r.stdout:
            print('minify failed', h, r.stderr.decode()[:300]); return body
        out = r.stdout.decode('utf-8')
        open(cp, 'w', encoding='utf-8').write(out)
        return out
    except Exception as e:
        print('minify error', e); return body
src = open(os.path.join(R, 'src/index.html'), encoding='utf-8').read()
# v223: لا تُحفظ أي أسئلة أو إجابات في المستودع — مكانها قاعدة البيانات وحدها. يتوقف البناء إن ظهر نص سؤال حقيقي.
_QOK = ('سؤال تجريبي', 'سؤال نموذجي', 'عبارة نموذجية', 'عبارة تجريبية')
_QRX = re.compile(r"""["']?ty["']?\s*:\s*["'](?:mc|tf|sa)["']\s*,\s*["']?t["']?\s*:\s*["']([^"'\\]{8,})""")
def _qscan(name, text):
    bad = [m.group(1)[:40] for m in _QRX.finditer(text) if not m.group(1).startswith(_QOK)]
    if bad:
        sys.exit('BUILD BLOCKED (v223): question content found in %s — questions/answers belong in the database only: %s' % (name, bad[:3]))
_qscan('src/index.html', src)
for _f in ('i18n-bn.js',):
    _p = os.path.join(R, _f)
    if os.path.exists(_p): _qscan(_f, open(_p, encoding='utf-8').read())
MIN = 3000
MINV = 'm2:merge_vars=false;'
LAZY = {'jsqr'}  # تُحمَّل عند الحاجة فقط
files = []
n = [0]
def repl(m):
    attrs, body = m.group(1), m.group(2)
    if re.search(r'\bsrc\s*=', attrs) or len(body.encode()) < MIN or re.search(r'type\s*=\s*"(?!text/javascript)', attrs):
        return m.group(0)
    n[0] += 1
    idm = re.search(r'\bid="([^"]+)"', attrs)
    name = (idm.group(1) if idm else 's%02d' % n[0])
    # MINV: يتغيّر مع تغيّر إعدادات الضغط حتى لا يبقى في ذاكرة المتصفح ملف قديم بالاسم نفسه
    h = hashlib.sha256((MINV + body).encode()).hexdigest()[:10]
    fn = 'js/%s-%s.js' % (re.sub(r'[^A-Za-z0-9_-]', '', name), h)
    with open(os.path.join(R, fn), 'w', encoding='utf-8', newline='') as f:
        f.write(minify(body, h) if '--no-min' not in sys.argv else body)
    files.append(fn)
    if name in LAZY:
        return '<script>window.__%s=%s</script>' % (name.upper(), json.dumps(fn))
    return '<script%s charset="utf-8" src="%s"></script>' % (attrs, fn)
out = re.sub(r'<script([^>]*)>([\s\S]*?)</script>', repl, src)
def crepl(m):
    attrs, body = m.group(1), m.group(2)
    if len(body.encode()) < MIN or 'boot71' in attrs or 'media=' in attrs:
        return m.group(0)
    n[0] += 1
    idm = re.search(r'\bid="([^"]+)"', attrs)
    name = (idm.group(1) if idm else 'c%02d' % n[0])
    body = re.sub(r'/\*[\s\S]*?\*/', '', body)
    h = hashlib.sha256(body.encode()).hexdigest()[:10]
    fn = 'js/%s-%s.css' % (re.sub(r'[^A-Za-z0-9_-]', '', name), h)
    open(os.path.join(R, fn), 'w', encoding='utf-8', newline='').write(body)
    files.append(fn)
    return '<link rel="stylesheet"%s href="%s">' % ((' id="%s"' % idm.group(1)) if idm else '', fn)
out = re.sub(r'<style([^>]*)>([\s\S]*?)</style>', crepl, out)
# الخطوط: لا تحجب العرض
def font(m):
    t = m.group(0)
    if 'fonts.googleapis.com' not in t or 'media=' in t or "'+l.href+'" in t:
        return t
    return t[:-1] + ' media="print" onload="this.media=\'all\'">'
out = re.sub(r'<link[^>]*rel="stylesheet"[^>]*>|<link[^>]*href="https://fonts[^>]*>', font, out, count=0)
if 'rel="preconnect" href="https://fonts.gstatic.com"' not in out:
    out = out.replace('<head>', '<head>\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>\n<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>', 1)
TOOLS=os.path.join(R,'tools')
# v518: version.json هو مصدر الإصدار الوحيد؛ ختم src قد يتخلف (ملفه كبير لا يُرفع) فلا يُبعث إصدار قديم
_bv=json.load(open(os.path.join(R,'version.json'),encoding='utf-8'))['v']
if "__BUILD__='"+_bv+"'" not in src:
    src=re.sub(r"__BUILD__='v\d+'","__BUILD__='"+_bv+"'",src,count=1)
    open(os.path.join(R,'src/index.html'),'w',encoding='utf-8',newline='').write(src)
out=re.sub(r"__BUILD__='v\d+'","__BUILD__='"+_bv+"'",out)
_p358=re.sub(r"__BUILD__='v\d+'","__BUILD__='"+_bv+"'",open(os.path.join(TOOLS,"p358.js"),encoding="utf-8").read(),count=1)
assert "__BUILD__='"+_bv+"'" in _p358, "p358 stamp sync"
out=out.replace("<head>","<head><link rel=preload as=fetch href=version.json crossorigin><script id=p358>"+_p358+"</script>",1)
assert "ati-gate" in out, "p358 gate missing"
assert "serviceWorker.register" in out, "p358 SW register missing"
# v231: التطبيق الكامل في app.html؛ وindex.html صفحة رئيسية خفيفة مُصيَّرة مسبقاً (tools/prerender.js على GitHub Actions)
# p502 perf: warm the data origin early; QR lib is not needed during parsing (deferred, still before DOMContentLoaded)
if 'rel="preconnect" href="https://ttuelhswxyjbjdnydmns.supabase.co"' not in out:
    out=out.replace('<head>','<head><link rel="preconnect" href="https://ttuelhswxyjbjdnydmns.supabase.co" crossorigin>',1)
out=re.sub(r'<script(?![^>]*\bdefer\b)([^>]*src="[^"]*qrcode\.min\.js[^"]*"[^>]*)>',r'<script defer\1>',out)
exec(open(os.path.join(R,'tools/bundle.py'),encoding='utf-8').read())
open(os.path.join(R, 'app.html'), 'w', encoding='utf-8', newline='').write(out)
_ix = os.path.join(R, 'index.html')
if not (os.path.exists(_ix) and 'data-ati-shell=' in open(_ix, encoding='utf-8').read(400)):
    open(_ix, 'w', encoding='utf-8', newline='').write(out)  # قبل أول توليد للصفحة الخفيفة: نسخة كاملة تعمل كما كانت
# تنظيف (v291): تبقى ملفات آخر 12 بناءً مختلفاً، حتى لا تنكسر صفحة محفوظة مؤقتاً لدى زائر بعد عدة تحديثات متتالية
mp = os.path.join(R, 'js/manifest.json')
bv=_bv
bv=_bv
out=out.replace('</body>',''.join('<script src="'+x+'?v='+bv+'"></script>' for x in EXTRA485)+'</body>')
hist = []
if os.path.exists(mp):
    try:
        M = json.load(open(mp))
        hist = M.get('hist') or [M.get('cur', []), M.get('prev', [])]
    except Exception: hist = []
hist = [h for h in hist if h]
if not hist or set(hist[0]) != set(files): hist = [files] + hist
hist = hist[:12]
keep = set(x for h in hist for x in h)|{os.path.basename(x) for x in EXTRA485}|{os.path.basename(x) for x in re.findall('js/bundle-[^'+chr(34)+']+',out)}
for f in os.listdir(os.path.join(R, 'js')):
    p = 'js/' + f
    if (f.endswith('.js') or f.endswith('.css')) and p not in keep and not f.startswith("bundle-"):
        os.remove(os.path.join(R, p))
json.dump({'cur': files, 'prev': hist[1] if len(hist) > 1 else [], 'hist': hist}, open(mp, 'w'), indent=0)
# v132: عامل الخدمة (تطبيق قابل للتثبيت يعمل دون اتصال): يُولَّد بإصدار البناء وقائمة الملفات الحالية
try:
    bv = _bv
    pre = [  # v380: i18n-bn.js يُحمَّل عند الحاجة في الوضع البنغالي فقط، لا يُخزَّن مسبقاً للجميع
                      'manifest.webmanifest', 'img/app-192-v132.png', 'img/logom-243bc940.webp', 'img/logo-a8d46018.webp', 'img/favicon-512aae70.png', 'fonts/amiri-400-v171.woff', 'fonts/amiri-700-v171.woff', 'fonts/ruqaa-400-v171.woff', 'fonts/ruqaa-700-v171.woff', 'fonts/tinos-400-v171.woff', 'fonts/tinos-700-v171.woff']
    tpl = open(os.path.join(R, 'tools/sw.tpl.js'), encoding='utf-8').read()
    open(os.path.join(R, 'sw.js'), 'w', encoding='utf-8', newline='').write(tpl.replace('__V__', bv + '-' + hashlib.sha256(''.join(files).encode()).hexdigest()[:8]).replace('__PRE__', json.dumps(pre)))
except Exception as e:
    print('sw build failed', e)
# v380: قائمة النشر — القشرة الخفيفة app.html + الحزم، دون src/index.html (4.9MB يفشل رفعه 413؛ المصدر يبقى في المستودع المحلي/الفرع)
try:
    bv2 = _bv
    json.dump({'v': bv2}, open(os.path.join(R, 'version.json'), 'w'))
    # v519: الحزم المرجعية في القشرة جزء من النشر؛ غيابها = واجهة قديمة رغم ختم إصدار جديد
    _refs = sorted(set(re.findall(r'(?:src|data-lazy-src|href)="(js/[^"]+\.(?:js|css))"', out)))
    _missing = [r for r in _refs if not os.path.exists(os.path.join(R, r))]
    assert not _missing, 'referenced files missing on disk: %s' % _missing
    pub = [ 'index.html', 'app.html', 'sw.js', 'version.json', 'js/manifest.json', 'manifest.webmanifest', 'i18n-bn.js', 'js/vendor/jspdf.umd.min.js', 'js/vendor/html2canvas.min.js'] + files + [r for r in _refs if r not in files]
    assert all(r in pub for r in _refs), 'referenced file not in publish manifest'
    man = [{'path': f, 'bytes': os.path.getsize(os.path.join(R, f))} for f in pub if os.path.exists(os.path.join(R, f))]
    assert all(m['bytes'] < 3000000 for m in man), [m for m in man if m['bytes'] >= 3000000]
    json.dump({'build': bv2, 'shell':'app.html','exclude': ['src/index.html'], 'files': man}, open(os.path.join(R, 'publish-manifest.json'), 'w'), ensure_ascii=False, indent=1)
    print('publish-manifest:', len(man), 'files, max', max(m['bytes'] for m in man), 'bytes')
except Exception as e:
    print('publish manifest failed', e)
print( len(out.encode()), 'bytes;', len(files), 'js files;', sum(os.path.getsize(os.path.join(R, f)) for f in files), 'bytes')

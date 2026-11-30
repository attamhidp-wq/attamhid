#!/usr/bin/env python3
"""v322: فحص ما قبل البناء — يمنع عودة الأسماء غير المعتمدة للجهات إلى الوثائق والرسائل.
يُستدعى من tools/build.py ويوقف البناء عند أي مخالفة. التكرارات داخل أنماط الاستبدال (/…/g) مستثناة."""
import re, sys, glob, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BANNED = [
    'Admission & Registration', 'Admission &amp; Registration', 'Deanship of Admission', 'Deanship of Admissions',
    'Deanship of Student Affairs', 'إدارة الموارد البشرية', 'Human Resources',
    'عمادة القبول والتسجيل', 'إدارة القبول والتسجيل', 'إدارة شؤون الطلاب', 'عمادة شؤون الطلاب',
    'إدارة شؤون أعضاء هيئة التدريس', 'إدارة شؤون الموظفين',
]
FILES = ['src/index.html', 'supabase/functions/v63-accounts/index.ts', 'tools/robot.js'] + \
        [os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, 'tools', 'p[0-9]*.js'))]
def in_pattern(s, a, b):
    pre, post = s[max(0, a - 3):a], s[b:b + 3]
    return ('/' in pre or '|' in pre or '(' in pre[-1:]) and ('/' in post or '|' in post or ')' in post[:1])
def main():
    bad = []
    for f in FILES:
        p = os.path.join(ROOT, f)
        if not os.path.exists(p):
            continue
        s = open(p, encoding='utf-8').read()
        for w in BANNED:
            for m in re.finditer(re.escape(w), s):
                if in_pattern(s, m.start(), m.end()):
                    continue
                ln = s.count('\n', 0, m.start()) + 1
                bad.append(f'{f}:{ln}: «{w}» … {s[max(0, m.start() - 40):m.end() + 20]!r}')
    if bad:
        print('doclint: أسماء جهات غير معتمدة:\n' + '\n'.join(bad[:40]))
        return 1
    print('doclint: OK')
    return 0
if __name__ == '__main__':
    sys.exit(main())

-- v377 منع تكرار المطالبات المالية — تُطبَّق يدوياً على قاعدة البيانات الحية بعد مراجعة الإدارة المركزية.
-- المشكلة: ظهرت في بوابة الطالب مطالبات مكررة (رسوم اختبار تحديد مستوى معفاة مرات، ورسوم فصل منها ملغاة).
-- الواجهة الآن تعرض مطالبات الطالب نفسه فقط (ref = رقمه الأكاديمي) مدمجة بلا ملغاة، وهذا الملف يمنع التكرار في القاعدة نفسها.
-- لا يُحذف أي سجل: المكررات تُلغى (cancelled) وتبقى للتدقيق في السجل المالي للإدارة.

-- 1) إلغاء المكررات مع إبقاء واحدة: الفعّالة (due/claimed) ثم المؤكدة/المعفاة ثم الأحدث تحديثاً.
with ranked as (
  select id,
         row_number() over (
           partition by ref, kind, coalesce(term, ''),
                        case when kind = 'other' then coalesce(descr, '') || '|' || coalesce(base::text, '') || '|' || coalesce(cur, '') else '' end
           order by case status when 'due' then 3 when 'claimed' then 3
                                when 'confirmed' then 2 when 'waived' then 2 else 1 end desc,
                    updated_at desc nulls last, created_at desc nulls last
         ) as rn
    from public.fin263
   where status <> 'cancelled'
)
update public.fin263 f
   set status = 'cancelled', updated_at = now()
  from ranked r
 where f.id = r.id and r.rn > 1;

-- 2) منع إنشاء مطالبة فصل مكررة للطالب نفسه والفصل نفسه (غير الملغاة).
create unique index if not exists fin263_sem_uniq377
  on public.fin263 (ref, term)
  where kind = 'sem' and status <> 'cancelled';

-- 3) منع مطالبة «مبلغ آخر» مطابقة (نفس الطالب والوصف والمبلغ والعملة والفصل).
create unique index if not exists fin263_other_uniq377
  on public.fin263 (ref, coalesce(term, ''), coalesce(descr, ''), base, cur)
  where kind = 'other' and status <> 'cancelled';

-- 4) منع أكثر من مطالبة اختبار تحديد مستوى فعّالة لطلب الاختبار نفسه.
--    ملاحظة: مطالبات الاختبار مرتبطة بطلب الاختبار (ref) لا بالرقم الأكاديمي،
--    لذلك لا تظهر في بوابة الطالب (الواجهة تقصر العرض على ref = الرقم الأكاديمي)؛
--    ودمجها للشخص الواحد عند تعدد طلباته يتم في عرض الإدارة، لا بحذف سجلات أشخاص متشابهي الأسماء.
create unique index if not exists fin263_plt_uniq377
  on public.fin263 (ref)
  where kind = 'plt' and status <> 'cancelled';

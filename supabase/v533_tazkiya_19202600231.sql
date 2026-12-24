-- v533: register Coulibaly recommendation letter only, own number 19202600231.
-- Certificate 10202600012 untouched. No student record.
insert into public.certs(id,data) values('19202600231', jsonb_build_object(
 'rec','19202600231','type','rec','original_type','rec',
 'name','كوليبالي عبدالله','nameEn','COULIBALY ABDOULAYE',
 'title','خطاب التوصية','titleEn','Letter of Recommendation',
 'prog','الدبلوم العالي في اللغة العربية وآدابها','progName','الدبلوم العالي في اللغة العربية وآدابها',
 'prog_name','الدبلوم العالي في اللغة العربية وآدابها','program_name','الدبلوم العالي في اللغة العربية وآدابها',
 'progEn','Higher Diploma in Arabic Language and Literature',
 'grade','ممتاز','gpa','4.80','date','2026-12-24',
 'academic','25/0102345','sid','25/0102345','decision','014325','session','05',
 'nat','عاجية','natEn','Ivorian','certRec','10202600012'))
on conflict(id) do nothing;

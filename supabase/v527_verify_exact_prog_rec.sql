-- v527: verify page for 10202600012 showed hybrid program
-- «الدبلوم العالي في اللغة العربية لغير الناطقين بها» and blank record number.
-- Cause: live verify_cert returned prog/prog_name hybrid and no rec field.
-- Fix stored data + return exact prog, rec, academic/sid for every cert.
update public.certs
set data = data || jsonb_build_object(
  'rec','10202600012',
  'prog','الدبلوم العالي في اللغة العربية وآدابها',
  'progName','الدبلوم العالي في اللغة العربية وآدابها',
  'prog_name','الدبلوم العالي في اللغة العربية وآدابها',
  'program_name','الدبلوم العالي في اللغة العربية وآدابها',
  'progEn','Higher Diploma in Arabic Language and Literature',
  'academic','25/0102345',
  'sid','25/0102345','title','شهادة التخرج')
where id='10202600012';

drop function if exists public.verify_cert(text);
create function public.verify_cert(q text)
returns setof jsonb language sql security definer set search_path=public as $$
  select jsonb_build_object(
    'id',c.id,
    'rec',coalesce(nullif(c.data->>'rec',''),c.id),
    'num',coalesce(nullif(c.data->>'rec',''),c.id),
    'type',c.data->>'type','original_type',c.data->>'type',
    'name',c.data->>'name','nameEn',c.data->>'nameEn',
    'nat',c.data->>'nat','natEn',c.data->>'natEn',
    'prog',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog',''),
      case when c.data->>'type' in ('dgrad','ggrad') then 'دبلوم عام في اللغة العربية لغير الناطقين بها' end),
    'progName',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog','')),
    'prog_name',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog','')),
    'program_name',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog','')),
    'progEn',c.data->>'progEn',
    'academic',coalesce(nullif(c.data->>'academic',''),c.data->>'sid'),
    'sid',coalesce(nullif(c.data->>'sid',''),c.data->>'academic'),
    'grade',c.data->>'grade','gpa',c.data->>'gpa','hours',c.data->'hours','level',c.data->'level',
    'title',c.data->>'title','date',c.data->>'date',
    'decision',c.data->>'decision','session',c.data->>'session',
    'revoked',coalesce((c.data->>'revoked')::boolean,false),'reason',c.data->>'reason','rdate',c.data->>'rdate')
  from public.certs c where c.id=q or c.data->>'rec'=q limit 5;
$$;
grant execute on function public.verify_cert(text) to anon, authenticated;
-- Expected after apply: verify_cert('10202600012') prog exactly
-- «الدبلوم العالي في اللغة العربية وآدابها»,
-- rec 10202600012, academic/sid 25/0102345.

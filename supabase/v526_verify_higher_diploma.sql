-- v526: stored prog for 10202600012 was numeric 1000 (general diploma) from CSV restore.
-- Set explicit Higher Diploma program text; verify_cert returns progName/progEn.
update public.certs
set data = data || jsonb_build_object(
  'prog','الدبلوم العالي في اللغة العربية تخصص اللغة العربية وآدابها',
  'progName','الدبلوم العالي في اللغة العربية تخصص اللغة العربية وآدابها',
  'progEn','Higher Diploma in Arabic Language, specialising in Arabic Language and Literature')
where id='10202600012';
create or replace function public.verify_cert(q text)
returns setof jsonb language sql security definer set search_path=public as $$
  select jsonb_build_object(
    'rec',c.data->>'rec','type',c.data->>'type','name',c.data->>'name','nameEn',c.data->>'nameEn',
    'prog',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog',''),
      case when c.data->>'type' in ('dgrad','ggrad') then 'دبلوم عام في اللغة العربية لغير الناطقين بها' end),
    'progName',coalesce(nullif(c.data->>'progName',''),nullif(c.data->>'prog','')),
    'progEn',c.data->>'progEn',
    'academic',coalesce(nullif(c.data->>'academic',''),c.data->>'sid'),
    'sid',coalesce(nullif(c.data->>'sid',''),c.data->>'academic'),
    'grade',c.data->>'grade','gpa',c.data->>'gpa','hours',c.data->'hours','level',c.data->'level',
    'title',c.data->>'title','date',c.data->>'date',
    'revoked',coalesce((c.data->>'revoked')::boolean,false),'reason',c.data->>'reason','rdate',c.data->>'rdate')
  from public.certs c where c.id=q or c.data->>'rec'=q limit 5;
$$;
grant execute on function public.verify_cert(text) to anon, authenticated;

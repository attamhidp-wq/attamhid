-- v525: verify_cert returns stored prog/academic/nameEn/gpa when present
-- (manual/non-student documents), instead of the fixed general-diploma name.
-- Apply in Supabase SQL editor; client display already reads these fields.
create or replace function public.verify_cert(q text)
returns setof jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'rec', c.data->>'rec',
    'type', c.data->>'type',
    'name', c.data->>'name',
    'nameEn', c.data->>'nameEn',
    'prog', coalesce(nullif(c.data->>'prog',''),
                     case when c.data->>'type' in ('dgrad','ggrad')
                          then 'دبلوم عام في اللغة العربية لغير الناطقين بها' end),
    'academic', coalesce(nullif(c.data->>'academic',''), c.data->>'sid'),
    'sid', coalesce(nullif(c.data->>'sid',''), c.data->>'academic'),
    'grade', c.data->>'grade',
    'gpa', c.data->>'gpa',
    'hours', c.data->'hours',
    'level', c.data->'level',
    'title', c.data->>'title',
    'date', c.data->>'date',
    'revoked', coalesce((c.data->>'revoked')::boolean, false),
    'reason', c.data->>'reason',
    'rdate', c.data->>'rdate'
  )
  from public.certs c
  where c.id = q or c.data->>'rec' = q
  limit 5;
$$;
grant execute on function public.verify_cert(text) to anon, authenticated;

-- v542 READ-ONLY audit: run in Supabase SQL editor; no writes.
select count(*) total_students,
 count(*) filter (where coalesce(data->>'deleted','') not in ('true','1')) visible_students
from public.students;
select lower(regexp_replace(coalesce(data->>'name',''),'^(السيدة|السيد)\s+','')) norm_name,
 data->>'prog' prog, data->>'status' status, count(*) n,
 array_agg(id order by id) ids,
 array_agg(nullif(data->>'email','') order by id) emails,
 array_agg(nullif(data->>'pid','') order by id) pids
from public.students
where coalesce(data->>'deleted','') not in ('true','1')
group by 1,2,3 having count(*)>1 order by n desc,1;
select s.id,s.data->>'name' name,s.data->>'email' email,s.data->>'pid' pid,
 (select count(*) from public.certs c where c.data::text like '%"'||s.id||'"%') cert_refs,
 (select count(*) from public.submissions x where x.data::text like '%"'||s.id||'"%') submission_refs,
 (select count(*) from public.requests r where r.data::text like '%"'||s.id||'"%') request_refs
from public.students s
where coalesce(s.data->>'deleted','') not in ('true','1')
order by s.data->>'name',s.id;

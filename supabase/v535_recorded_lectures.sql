-- v535: المحاضرات المسجلة الذاتية داخل بوابة الطالب فقط.
-- الروابط غير المدرجة لا تُحفظ في programs العامة ولا في شيفرة الموقع؛
-- تُقرأ عبر RPC بعد التحقق من تسجيل الطالب في المقرر نفسه.
create table if not exists public.v535_recorded_lectures (
  course_id text not null,
  lecture_no int not null check (lecture_no between 1 and 16),
  title text not null default '',
  youtube_url text not null default '',
  exam_id text not null default '',
  updated_at timestamptz not null default now(),
  updated_by uuid,
  primary key (course_id, lecture_no),
  check (lecture_no < 16 or youtube_url = '')
);
create table if not exists public.v535_lecture_progress (
  student_id text not null,
  course_id text not null,
  lecture_no int not null check (lecture_no between 1 and 15),
  watched_at timestamptz not null default now(),
  primary key (student_id, course_id, lecture_no)
);
alter table public.v535_recorded_lectures enable row level security;
alter table public.v535_lecture_progress enable row level security;
revoke all on public.v535_recorded_lectures from public, anon, authenticated;
revoke all on public.v535_lecture_progress from public, anon, authenticated;

create or replace function public.v535_course_access(p_course text)
returns jsonb language plpgsql stable security definer set search_path=public as $$
declare pr record; st jsonb; fa jsonb;
begin
  if auth.uid() is null then return jsonb_build_object('ok',false); end if;
  if public.v51_is_central() then
    return jsonb_build_object('ok',true,'role','admin');
  end if;
  select role, ref_id into pr from public.profiles where id=auth.uid();
  if pr.role='student' then
    select data into st from public.students where id=pr.ref_id;
    if st is not null and coalesce(st->>'status','')='منتظم'
       and coalesce(st->'reg','[]'::jsonb) @> jsonb_build_array(p_course) then
      return jsonb_build_object('ok',true,'role','student','ref_id',pr.ref_id);
    end if;
  elsif pr.role='faculty' then
    select data into fa from public.faculty where id=pr.ref_id;
    if fa is not null and coalesce(fa->'teach','[]'::jsonb) @> jsonb_build_array(p_course) then
      return jsonb_build_object('ok',true,'role','faculty','ref_id',pr.ref_id);
    end if;
  end if;
  return jsonb_build_object('ok',false);
end $$;

create or replace function public.v535_lectures_list(p_course text)
returns jsonb language plpgsql stable security definer set search_path=public as $$
declare acc jsonb := public.v535_course_access(p_course); rows jsonb;
begin
  if coalesce((acc->>'ok')::boolean,false) is not true then
    raise exception 'forbidden' using errcode='42501';
  end if;
  select coalesce(jsonb_agg(x order by (x->>'lecture_no')::int),'[]'::jsonb) into rows
  from (
    select jsonb_build_object(
      'lecture_no', n,
      'title', coalesce(l.title,''),
      'youtube_url', case when n<16 then coalesce(l.youtube_url,'') else '' end,
      'exam_id', coalesce(l.exam_id,''),
      'watched_at', p.watched_at,
      'watched_count', case when acc->>'role' in ('admin','faculty')
        then (select count(*) from public.v535_lecture_progress q
              where q.course_id=p_course and q.lecture_no=n) else null end
    ) x
    from generate_series(1,16) n
    left join public.v535_recorded_lectures l
      on l.course_id=p_course and l.lecture_no=n
    left join public.v535_lecture_progress p
      on acc->>'role'='student' and p.student_id=acc->>'ref_id'
     and p.course_id=p_course and p.lecture_no=n
  ) s;
  return jsonb_build_object('ok',true,'role',acc->>'role','course_id',p_course,
    'configured',exists(select 1 from public.v535_recorded_lectures where course_id=p_course),
    'lectures',rows);
end $$;

create or replace function public.v535_lecture_save(
  p_course text, p_no int, p_title text, p_url text, p_exam text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare u text := btrim(coalesce(p_url,''));
begin
  if not public.v51_is_central() then raise exception 'forbidden' using errcode='42501'; end if;
  if p_no is null or p_no<1 or p_no>16 then raise exception 'lecture_no'; end if;
  if p_no=16 then u:=''; end if;
  if u<>'' and u !~ '^https://(www\.)?(youtube\.com/(watch\?v=|embed/|shorts/)|youtu\.be/)[A-Za-z0-9_-]{6,}' then
    raise exception 'youtube_url';
  end if;
  insert into public.v535_recorded_lectures(course_id,lecture_no,title,youtube_url,exam_id,updated_at,updated_by)
  values(p_course,p_no,left(btrim(coalesce(p_title,'')),200),u,left(btrim(coalesce(p_exam,'')),80),now(),auth.uid())
  on conflict(course_id,lecture_no) do update set
    title=excluded.title,youtube_url=excluded.youtube_url,exam_id=excluded.exam_id,
    updated_at=now(),updated_by=auth.uid();
  return jsonb_build_object('ok',true);
end $$;

create or replace function public.v535_lecture_delete(p_course text,p_no int)
returns jsonb language plpgsql security definer set search_path=public as $$
begin
  if not public.v51_is_central() then raise exception 'forbidden' using errcode='42501'; end if;
  delete from public.v535_recorded_lectures where course_id=p_course and lecture_no=p_no;
  return jsonb_build_object('ok',true);
end $$;

create or replace function public.v535_lecture_watch(p_course text,p_no int)
returns jsonb language plpgsql security definer set search_path=public as $$
declare acc jsonb := public.v535_course_access(p_course);
begin
  if acc->>'role' <> 'student' then raise exception 'forbidden' using errcode='42501'; end if;
  if p_no is null or p_no<1 or p_no>15 then raise exception 'lecture_no'; end if;
  if not exists(select 1 from public.v535_recorded_lectures
                where course_id=p_course and lecture_no=p_no and youtube_url<>'') then
    raise exception 'lecture_unavailable';
  end if;
  insert into public.v535_lecture_progress(student_id,course_id,lecture_no)
  values(acc->>'ref_id',p_course,p_no)
  on conflict(student_id,course_id,lecture_no) do nothing;
  return jsonb_build_object('ok',true);
end $$;

-- مهارة القراءة ١: ١٥ خانة، الأولى مرتبطة، والباقي قادم؛ ١٦ إعداد الاختبار النهائي فقط.
insert into public.v535_recorded_lectures(course_id,lecture_no,title,youtube_url,exam_id)
values
 ('P23-1101',1,'مهارة القراءة ١ — المحاضرة الأولى','https://youtu.be/zydUq1d54Ok',''),
 ('P23-1101',16,'الاختبار النهائي — مهارة القراءة ١','','')
on conflict(course_id,lecture_no) do update set
  title=excluded.title,
  youtube_url=case when excluded.youtube_url<>'' then excluded.youtube_url
                   else public.v535_recorded_lectures.youtube_url end,
  updated_at=now();

revoke execute on function public.v535_course_access(text) from public, anon, authenticated;
revoke execute on function public.v535_lectures_list(text) from public, anon;
revoke execute on function public.v535_lecture_save(text,int,text,text,text) from public, anon;
revoke execute on function public.v535_lecture_delete(text,int) from public, anon;
revoke execute on function public.v535_lecture_watch(text,int) from public, anon;
grant execute on function public.v535_lectures_list(text) to authenticated;
grant execute on function public.v535_lecture_save(text,int,text,text,text) to authenticated;
grant execute on function public.v535_lecture_delete(text,int) to authenticated;
grant execute on function public.v535_lecture_watch(text,int) to authenticated;

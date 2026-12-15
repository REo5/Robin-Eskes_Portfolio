create table admins(user_id uuid primary key references auth.users on delete cascade);
create function is_admin() returns boolean language sql security definer stable as $$ select exists(select 1 from admins where user_id=auth.uid()) $$;

create table settings(id int primary key default 1 check(id=1), headline text, roles text[], intro text, about text, avatar_url text, email text, github text, linkedin text, seo_title text, seo_description text);
create table skills(id uuid primary key default gen_random_uuid(), name text not null, level int default 80, position int default 0);
create table projects(id uuid primary key default gen_random_uuid(), title text not null, description text, image_url text, tech text[] default '{}', live_url text, github_url text, position int default 0, created_at timestamptz default now());
create table experience(id uuid primary key default gen_random_uuid(), kind text check(kind in ('work','education','achievement')), title text, org text, period text, description text, position int default 0);
create table messages(id uuid primary key default gen_random_uuid(), name text, email text, body text, created_at timestamptz default now());

do $$ declare t text; begin
 foreach t in array array['admins','settings','skills','projects','experience','messages'] loop execute format('alter table %I enable row level security',t); end loop;
 foreach t in array array['settings','skills','projects','experience'] loop
  execute format('create policy "public read" on %I for select using(true)',t);
  execute format('create policy "admin write" on %I for all using(is_admin()) with check(is_admin())',t);
 end loop;
end $$;
create policy "anyone can send" on messages for insert with check(length(body) between 1 and 4000);
create policy "admin reads messages" on messages for select using(is_admin());
create policy "admin deletes messages" on messages for delete using(is_admin());
create policy "admin reads admins" on admins for select using(user_id=auth.uid());

insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "media read" on storage.objects for select using(bucket_id='media');
create policy "media admin write" on storage.objects for all using(bucket_id='media' and is_admin()) with check(bucket_id='media' and is_admin());

-- placeholder content (edit it all from /admin)
insert into settings values(1,'I build fast, considered software for the web.',array['interfaces','APIs','small tools that stick'],'Developer based in the Netherlands. I like turning rough ideas into things people actually use.','I started with HTML and never stopped. These days I move between React front ends and Python or PHP back ends, with the occasional Lua script for games. I care about small details, readable code and shipping.',null,'hello@example.com','https://github.com/yourname','https://linkedin.com/in/yourname','Your Name – Developer','Portfolio of a web developer: projects, skills and experience.');
insert into skills(name,level,position) values('HTML',95,1),('CSS',90,2),('JavaScript',88,3),('React',85,4),('Python',80,5),('PHP',75,6),('Lua',70,7),('SQL',78,8);
insert into projects(title,description,tech,live_url,github_url,position) values('Orbit Tasks','A keyboard-first task manager with offline sync.',array['React','SQL'],'https://example.com','https://github.com/yourname/orbit',1);
insert into experience(kind,title,org,period,description,position) values('work','Junior Web Developer','Studio Example','2024 – now','Built client sites and internal tools.',1),('education','Software Development','Your University','2021 – 2024','Focus on web technologies and databases.',2);

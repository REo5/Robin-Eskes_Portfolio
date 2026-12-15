# Portfolio (Next.js 14 + Supabase)
1. Create a Supabase project. In Auth → Providers → Email, **disable "Allow new users to sign up"**.
2. SQL editor: run `supabase/schema.sql` (tables, row-level security, storage bucket, placeholder content).
3. Auth → Users → **Add user** (your email + password). Then run:
   `insert into admins select id from auth.users where email='you@example.com';`
4. `cp .env.example .env.local`, fill in URL + anon key (the anon key is public by design; RLS protects the data).
5. `npm install && npm run dev` → site at `/`, admin at `/admin`.
Only users listed in `admins` can write: checked in middleware, in every server action, and by database policies.

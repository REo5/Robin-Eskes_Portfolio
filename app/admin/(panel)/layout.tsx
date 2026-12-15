import Link from 'next/link'
import {redirect} from 'next/navigation'
import {createClient} from '@/lib/supabase/server'
import {signOut} from '@/lib/actions'
import {CONFIG} from '@/lib/admin-config'
export const dynamic='force-dynamic'
export default async function Panel({children}:{children:React.ReactNode}){
  const s=createClient()
  const {data:{user}}=await s.auth.getUser()
  const {data:ok}=await s.rpc('is_admin')
  if(!user||!ok)redirect('/admin/login')
  const links=[['/admin','Overview'],...Object.entries(CONFIG).map(([k,v])=>['/admin/'+k,v.label]),['/admin/settings','Settings']]
  return <div className="flex min-h-screen"><aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col justify-between border-r border-white/5 bg-card p-4">
    <nav className="grid gap-1 text-sm">{links.map(([h,l])=><Link key={h} href={h} className="rounded-lg px-3 py-2 text-zinc-400 transition hover:bg-white/5 hover:text-white">{l}</Link>)}<a href="/" target="_blank" className="mt-4 px-3 text-zinc-500 hover:text-white">View site</a></nav>
    <form action={signOut}><button className="w-full rounded-lg border border-white/10 py-2 text-sm hover:border-accent">Sign out</button></form></aside>
    <main className="flex-1 p-8"><div className="mx-auto max-w-3xl">{children}</div></main></div>
}

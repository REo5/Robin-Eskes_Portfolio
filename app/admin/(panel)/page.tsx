import {createClient} from '@/lib/supabase/server'
import {CONFIG} from '@/lib/admin-config'
import {deleteMessage} from '@/lib/actions'
export default async function Overview(){
  const s=createClient()
  const counts=await Promise.all(Object.keys(CONFIG).map(async t=>[t,(await s.from(t).select('id',{count:'exact',head:true})).count??0] as const))
  const {data:msgs}=await s.from('messages').select().order('created_at',{ascending:false}).limit(20)
  return <><h1 className="text-3xl font-semibold">Overview</h1>
    <div className="mt-6 grid grid-cols-3 gap-4">{counts.map(([t,n])=><div key={t} className="rounded-2xl bg-card p-5"><p className="text-3xl text-white">{n}</p><p className="text-sm text-zinc-500">{CONFIG[t].label}</p></div>)}</div>
    <h2 className="mt-10 text-xl font-semibold">Recent messages</h2>
    <ul className="mt-4 grid gap-3">{msgs?.length?msgs.map((m:any)=><li key={m.id} className="flex items-start justify-between gap-4 rounded-xl bg-card p-4">
      <div><p className="text-white">{m.name} <span className="text-sm text-zinc-500">· {m.email} · {new Date(m.created_at).toLocaleString()}</span></p><p className="mt-1 text-zinc-400">{m.body}</p></div>
      <form action={deleteMessage}><input type="hidden" name="id" value={m.id}/><button className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-red-400 transition hover:border-red-400 active:scale-95">Delete</button></form>
    </li>):<li className="text-zinc-500">No messages yet. They appear here when someone uses your contact form.</li>}</ul></>
}
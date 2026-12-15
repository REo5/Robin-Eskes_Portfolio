import {notFound} from 'next/navigation'
import {createClient} from '@/lib/supabase/server'
import {CONFIG} from '@/lib/admin-config'
import {save,remove,move} from '@/lib/actions'
import Fields from '@/components/admin/Fields'
const btn='rounded-lg border border-white/10 px-3 py-1.5 text-sm transition hover:border-accent active:scale-95'
export default async function Manage({params}:{params:{table:string}}){
  const cfg=CONFIG[params.table];if(!cfg)notFound()
  const t=params.table
  const {data}=await createClient().from(t).select().order('position')
  return <><h1 className="text-3xl font-semibold">{cfg.label}</h1>
    <details className="mt-6 rounded-2xl bg-card p-5"><summary className="cursor-pointer text-white">Add new</summary>
      <form action={save.bind(null,t)} className="mt-4 grid gap-4"><Fields fields={cfg.fields}/><button className="justify-self-start rounded-lg bg-accent px-5 py-2 text-white active:scale-95">Save {cfg.label.toLowerCase()}</button></form></details>
    <ul className="mt-6 grid gap-3">{data?.length?data.map((r:any)=><li key={r.id} className="rounded-2xl bg-card p-4">
      <div className="flex items-center justify-between gap-3"><span className="text-white">{r[cfg.title]}</span>
        <div className="flex gap-2">
          {['up','down'].map(d=><form key={d} action={move.bind(null,t)}><input type="hidden" name="id" value={r.id}/><input type="hidden" name="dir" value={d}/><button className={btn} aria-label={'Move '+d}>{d==='up'?'↑':'↓'}</button></form>)}
          <form action={remove.bind(null,t)}><input type="hidden" name="id" value={r.id}/><button className={btn+' text-red-400'}>Delete</button></form></div></div>
      <details className="mt-3"><summary className="cursor-pointer text-sm text-zinc-400">Edit</summary>
        <form action={save.bind(null,t)} className="mt-4 grid gap-4"><input type="hidden" name="id" value={r.id}/><Fields fields={cfg.fields} v={r}/><button className="justify-self-start rounded-lg bg-accent px-5 py-2 text-white active:scale-95">Save changes</button></form></details>
    </li>):<li className="text-zinc-500">Nothing here yet. Use “Add new” to create your first entry.</li>}</ul></>
}

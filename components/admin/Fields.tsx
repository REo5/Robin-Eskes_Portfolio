import type {Field} from '@/lib/admin-config'
const inp='w-full rounded-lg bg-bg border border-white/10 px-3 py-2 text-white focus:border-accent'
export default function Fields({fields,v={}}:{fields:Field[];v?:any}){
  return <>{fields.map(f=><label key={f.k} className="grid gap-1.5 text-sm"><span className="text-zinc-400">{f.l}</span>
    {f.t==='area'?<textarea name={f.k} rows={4} defaultValue={v[f.k]??''} className={inp}/>
    :f.t==='select'?<select name={f.k} defaultValue={v[f.k]} className={inp}>{f.o!.map(o=><option key={o}>{o}</option>)}</select>
    :f.t==='image'?<><input type="file" name={f.k} accept="image/*" className={inp}/>{v[f.k]&&<span className="text-xs text-zinc-500">Current image kept unless you choose a new one.</span>}<input type="hidden" name={'_old_'+f.k} value={v[f.k]??''}/></>
    :<input name={f.k} type={f.t==='number'?'number':'text'} defaultValue={f.t==='tags'?(v[f.k]??[]).join(', '):(v[f.k]??'')} className={inp}/>}</label>)}</>
}

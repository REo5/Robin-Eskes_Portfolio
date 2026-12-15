'use server'
import {revalidatePath} from 'next/cache'
import {redirect} from 'next/navigation'
import {createClient} from './supabase/server'
import {CONFIG,SETTINGS,type Field} from './admin-config'

// Every admin action re-checks the session AND admin membership on the server; RLS enforces it again in the database.
async function admin(){
  const s=createClient()
  const {data:{user}}=await s.auth.getUser()
  if(!user)redirect('/admin/login')
  const {data}=await s.rpc('is_admin')
  if(!data)redirect('/admin/login')
  return s
}
export async function signIn(fd:FormData){
  const s=createClient()
  const {error}=await s.auth.signInWithPassword({email:String(fd.get('email')),password:String(fd.get('password'))})
  if(error)redirect('/admin/login?e=1')
  const {data}=await s.rpc('is_admin')
  if(!data){await s.auth.signOut();redirect('/admin/login?e=1')}
  redirect('/admin')
}
export async function signOut(){await createClient().auth.signOut();redirect('/admin/login')}

async function upload(s:any,f:File){
  if(f.size>5_000_000||!f.type.startsWith('image/'))throw new Error('Images only, max 5 MB')
  const p=`${Date.now()}-${f.name.replace(/[^\w.]/g,'_')}`
  const {error}=await s.storage.from('media').upload(p,f)
  if(error)throw error
  return s.storage.from('media').getPublicUrl(p).data.publicUrl
}
async function parse(s:any,fields:Field[],fd:FormData){
  const row:any={}
  for(const f of fields){
    const v=fd.get(f.k)
    if(f.t==='image'){const file=v as File;row[f.k]=file&&file.size?await upload(s,file):String(fd.get('_old_'+f.k)||'')||null}
    else if(f.t==='tags')row[f.k]=String(v||'').split(',').map(x=>x.trim()).filter(Boolean)
    else if(f.t==='number')row[f.k]=Math.min(100,Math.max(0,Number(v)||0))
    else row[f.k]=String(v||'')
  }
  return row
}
export async function save(table:string,fd:FormData){
  const cfg=CONFIG[table];if(!cfg)return
  const s=await admin();const row=await parse(s,cfg.fields,fd);const id=fd.get('id')
  if(id)await s.from(table).update(row).eq('id',id)
  else{const {data}=await s.from(table).select('position').order('position',{ascending:false}).limit(1);row.position=(data?.[0]?.position??0)+1;await s.from(table).insert(row)}
  revalidatePath('/');revalidatePath('/admin/'+table)
}
export async function remove(table:string,fd:FormData){
  if(!CONFIG[table])return
  const s=await admin();await s.from(table).delete().eq('id',fd.get('id'))
  revalidatePath('/');revalidatePath('/admin/'+table)
}
export async function move(table:string,fd:FormData){
  if(!CONFIG[table])return
  const s=await admin();const id=fd.get('id'),d=fd.get('dir')==='up'?-1:1
  const {data}=await s.from(table).select('id,position').order('position');if(!data)return
  const i=data.findIndex((r:any)=>r.id===id),j=i+d;if(i<0||!data[j])return
  await s.from(table).update({position:data[j].position}).eq('id',data[i].id)
  await s.from(table).update({position:data[i].position}).eq('id',data[j].id)
  revalidatePath('/');revalidatePath('/admin/'+table)
}
export async function saveSettings(fd:FormData){
  const s=await admin();await s.from('settings').update(await parse(s,SETTINGS,fd)).eq('id',1)
  revalidatePath('/',"layout");revalidatePath('/admin/settings')
}
export async function sendMessage(fd:FormData){
  if(fd.get('website'))redirect('/?sent=1#contact') // honeypot
  const s=createClient()
  const {error}=await s.from('messages').insert({name:String(fd.get('name')).slice(0,120),email:String(fd.get('email')).slice(0,200),body:String(fd.get('body')).slice(0,4000)})
  redirect(error?'/?sent=0#contact':'/?sent=1#contact')
}

export async function deleteMessage(fd:FormData){
  const s=await admin();await s.from('messages').delete().eq('id',fd.get('id'))
  revalidatePath('/admin')
}
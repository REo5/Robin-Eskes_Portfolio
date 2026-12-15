import {createClient} from '@/lib/supabase/server'
import {SETTINGS} from '@/lib/admin-config'
import {saveSettings} from '@/lib/actions'
import Fields from '@/components/admin/Fields'
export default async function Settings(){
  const {data}=await createClient().from('settings').select().eq('id',1).single()
  return <><h1 className="text-3xl font-semibold">Settings</h1><p className="mt-2 text-zinc-500">Headline, about text, profile picture, contact details, social links and SEO.</p>
    <form action={saveSettings} className="mt-6 grid gap-4 rounded-2xl bg-card p-6"><Fields fields={SETTINGS} v={data||{}}/><button className="justify-self-start rounded-lg bg-accent px-5 py-2 text-white active:scale-95">Save changes</button></form></>
}

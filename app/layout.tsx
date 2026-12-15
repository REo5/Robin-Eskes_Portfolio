import './globals.css'
import type {Metadata} from 'next'
import {Bricolage_Grotesque,Instrument_Sans} from 'next/font/google'
import {createClient} from '@/lib/supabase/server'
const display=Bricolage_Grotesque({subsets:['latin'],variable:'--font-display'})
const body=Instrument_Sans({subsets:['latin'],variable:'--font-body'})
export async function generateMetadata():Promise<Metadata>{
  const {data}=await createClient().from('settings').select('seo_title,seo_description').eq('id',1).single()
  return {title:data?.seo_title||'Portfolio',description:data?.seo_description||''}
}
export default function Root({children}:{children:React.ReactNode}){
  return <html lang="en"><body className={`${display.variable} ${body.variable}`}>{children}</body></html>
}

import Image from 'next/image'
import {createClient} from '@/lib/supabase/server'
import {sendMessage} from '@/lib/actions'
import Typed from '@/components/Typed'
import Reveal from '@/components/Reveal'
export const dynamic='force-dynamic'
const sec='mx-auto max-w-6xl px-6 py-28'
const inp='w-full rounded-xl bg-card border border-white/10 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-accent'
const kinds:any={work:'Work',education:'Education',achievement:'Achievement'}

export default async function Home({searchParams}:{searchParams:{sent?:string}}){
  const s=createClient()
  const [{data:c},{data:skills},{data:projects},{data:exp}]=await Promise.all([
    s.from('settings').select().eq('id',1).single(),s.from('skills').select().order('position'),
    s.from('projects').select().order('position'),s.from('experience').select().order('position')])
  const cfg:any=c||{}
  return <>
    <header className="fixed inset-x-0 top-0 z-40"><nav className="glass mx-auto mt-4 flex max-w-3xl items-center justify-between rounded-full px-6 py-3 text-sm">
      <a href="#top" className="font-display text-white">Home</a>
      <div className="flex gap-6">{['about','skills','projects','experience','contact'].map(l=><a key={l} href={'#'+l} className="capitalize text-zinc-400 transition hover:text-white">{l}</a>)}</div>
    </nav></header>

    <main id="top">
      <section className="relative overflow-hidden"><div aria-hidden className="aura pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-accent/20 blur-[120px]"/>
        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pt-28 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="text-5xl font-semibold leading-[1.05] sm:text-7xl">{cfg.headline}</h1>
            <p className="mt-6 text-xl text-zinc-400">Ik maak <Typed words={cfg.roles||[]}/></p>
            <p className="mt-4 max-w-xl text-zinc-400">{cfg.intro}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="rounded-full bg-white px-7 py-3 font-medium text-black transition hover:bg-accent hover:text-white active:scale-95">Bekijk mijn projecten</a>
              <a href="#contact" className="rounded-full border border-white/15 px-7 py-3 text-white transition hover:border-accent active:scale-95">Contacteer mij</a>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-[2.5rem] border border-white/10 bg-card md:w-full md:max-w-sm">
            {cfg.avatar_url?<Image src={cfg.avatar_url} alt="Portrait" fill priority className="object-cover" sizes="400px"/>:<div className="grid h-full place-items-center font-display text-7xl text-zinc-700">YN</div>}
          </div>
        </div>
      </section>

      <section id="about" className={sec}><Reveal><h2 className="text-4xl font-semibold">Over mij</h2><p className="mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-zinc-400">{cfg.about}</p></Reveal></section>

      <section id="skills" className={sec}><Reveal><h2 className="text-4xl font-semibold">Skills</h2></Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skills?.map((k:any,i:number)=><li key={k.id}><Reveal delay={i*.04}>
          <div className="rounded-2xl bg-card p-5 ring-1 ring-white/5 transition hover:ring-accent/50"><div className="flex justify-between text-white"><span>{k.name}</span><span className="text-sm text-zinc-500">{k.level}%</span></div>
          <div className="mt-4 h-1 rounded-full bg-white/10"><div className="h-1 rounded-full bg-accent" style={{width:k.level+'%'}}/></div></div></Reveal></li>)}</ul></section>

      <section id="projects" className={sec}><Reveal><h2 className="text-4xl font-semibold">Projecten</h2></Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">{projects?.map((p:any,i:number)=><Reveal key={p.id} delay={(i%2)*.08}>
          <article className="group overflow-hidden rounded-3xl bg-card ring-1 ring-white/5 transition duration-300 hover:-translate-y-1 hover:ring-accent/50">
            <div className="relative aspect-[16/9] bg-white/[.03]">{p.image_url&&<Image src={p.image_url} alt={p.title} fill sizes="600px" className="object-cover transition duration-500 group-hover:scale-105"/>}</div>
            <div className="p-6"><h3 className="text-2xl font-semibold">{p.title}</h3><p className="mt-2 text-zinc-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.tech?.map((t:string)=><span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300">{t}</span>)}</div>
              <div className="mt-5 flex gap-5 text-sm">{p.live_url&&<a className="text-white underline decoration-accent underline-offset-4" href={p.live_url} target="_blank" rel="noopener">Live demo</a>}{p.github_url&&<a className="text-zinc-400 hover:text-white" href={p.github_url} target="_blank" rel="noopener">GitHub</a>}</div></div>
          </article></Reveal>)}</div></section>

      <section id="experience" className={sec}><Reveal><h2 className="text-4xl font-semibold">Ervaring & Educatie</h2></Reveal>
        <ol className="mt-10 max-w-3xl border-l border-white/10">{exp?.map((e:any)=><li key={e.id} className="relative pb-10 pl-8"><span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent"/>
          <Reveal><p className="text-sm text-zinc-500">{e.period} · {kinds[e.kind]}</p><h3 className="mt-1 text-xl font-semibold">{e.title}{e.org&&<span className="text-zinc-400"> at {e.org}</span>}</h3><p className="mt-2 text-zinc-400">{e.description}</p></Reveal></li>)}</ol></section>

      <section id="contact" className={sec}><Reveal><h2 className="text-4xl font-semibold">Laten we praten.</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-3 text-lg"><a className="block text-white hover:text-accent" href={`mailto:${cfg.email}`}>{cfg.email}</a>{cfg.github&&<a className="block text-zinc-400 hover:text-white" href={cfg.github} target="_blank" rel="noopener">GitHub</a>}{cfg.linkedin&&<a className="block text-zinc-400 hover:text-white" href={cfg.linkedin} target="_blank" rel="noopener">LinkedIn</a>}</div>
          <form action={sendMessage} className="grid gap-4">
            <input name="name" required placeholder="Your name" className={inp} aria-label="Your name"/><input name="email" type="email" required placeholder="Your email" className={inp} aria-label="Your email"/>
            <textarea name="body" required rows={5} placeholder="What are you working on?" className={inp} aria-label="Message"/>
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
            <button className="justify-self-start rounded-full bg-accent px-7 py-3 font-medium text-white transition hover:brightness-110 active:scale-95">Stuur Bericht</button>
            {searchParams.sent==='1'&&<p role="status" className="text-emerald-400">Bericht gestuurd</p>}
            {searchParams.sent==='0'&&<p role="alert" className="text-red-400">Kon uw bericht niet versturen. Probeer opnieuw of email mij direct.</p>}
          </form></div></Reveal></section>
    </main>
    <footer className="py-10 text-center text-sm text-zinc-600">© {new Date().getFullYear()} · <a href="/admin" className="hover:text-zinc-400">Admin</a></footer>
  </>
}

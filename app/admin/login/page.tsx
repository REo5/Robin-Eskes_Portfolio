import {signIn} from '@/lib/actions'
export default function Login({searchParams}:{searchParams:{e?:string}}){
  const inp='w-full rounded-lg bg-bg border border-white/10 px-3 py-2.5 text-white focus:border-accent'
  return <main className="grid min-h-screen place-items-center px-6"><form action={signIn} className="grid w-full max-w-sm gap-4 rounded-2xl bg-card p-8 ring-1 ring-white/5">
    <h1 className="text-2xl font-semibold">Admin sign in</h1>
    <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={inp}/>
    <input name="password" type="password" required autoComplete="current-password" placeholder="Password" aria-label="Password" className={inp}/>
    {searchParams.e&&<p role="alert" className="text-sm text-red-400">Email or password is incorrect.</p>}
    <button className="rounded-lg bg-accent py-2.5 font-medium text-white transition hover:brightness-110 active:scale-95">Sign in</button></form></main>
}

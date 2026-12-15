'use client'
import {useEffect,useState} from 'react'
export default function Typed({words}:{words:string[]}){
  const [i,setI]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false)
  useEffect(()=>{
    if(!words.length)return
    const w=words[i%words.length]
    const t=setTimeout(()=>{
      if(!del&&n<w.length)setN(n+1)
      else if(!del)setDel(true)
      else if(n>0)setN(n-1)
      else{setDel(false);setI(i+1)}
    },!del&&n===w.length?1600:del?35:70)
    return()=>clearTimeout(t)
  },[n,del,i,words])
  return <span className="text-accent" aria-label={words.join(', ')}>{(words[i%words.length]||'').slice(0,n)}<span aria-hidden className="ml-0.5 inline-block w-[2px] h-[1em] translate-y-[2px] bg-accent"/></span>
}

"use client"
import {useEffect,useState} from 'react'
export default function Timer({end,now}:{end:number,now:number}){
 const [left,setLeft]=useState(Math.ceil((end-now)/1000))
 useEffect(()=>{
  const start=Date.now()
  const tick=()=>{
    const seconds=Math.ceil((end-now-Date.now()+start)/1000)
    if(seconds<=0)location.reload()
    else setLeft(seconds)
  }
  const t=setInterval(tick,1000)
  return ()=>clearInterval(t)
 },[end,now])
 const digits=(n:number)=>Math.floor(n).toString().padStart(2,'0')
 return <span role="timer" className="tabular-nums font-bold">{Math.floor(left/86400)} hari {digits(left/3600%24)} : {digits(left/60%60)} : {digits(left%60)}</span>
}

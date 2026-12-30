import {useEffect,useState} from 'react'
import {isScaleValid,pxPerMmFromCard,type Scale} from './core/scale'
const key='tooSmall.scale.v1'
function dimensions(){
 return {width:document.documentElement.clientWidth,zoom:window.visualViewport?.scale??1,dpr:devicePixelRatio,screenMin:Math.min(screen.width,screen.height)}
}
export function useDisplay(){
 const [display,update]=useState(dimensions)
 const [saved,setSaved]=useState<Scale|null>(()=>{
  try{return JSON.parse(localStorage.getItem(key)??'null')}catch{return null}
 })
 useEffect(()=>{
  const resize=()=>update(dimensions())
  const ratio=matchMedia('(resolution: '+display.dpr+'dppx)')
  ratio.addEventListener('change',resize)
  window.addEventListener('resize',resize)
  window.addEventListener('pageshow',resize)
  window.visualViewport?.addEventListener('resize',resize)
  return ()=>{
   ratio.removeEventListener('change',resize)
   window.removeEventListener('resize',resize)
   window.removeEventListener('pageshow',resize)
   window.visualViewport?.removeEventListener('resize',resize)
  }
 },[display.dpr])
 const {screenMin,dpr}=display
 const scale=saved && isScaleValid(saved,dpr,screenMin)? saved.pxPerMm:null
 function save(px:number){
  const s={pxPerMm:pxPerMmFromCard(px),dpr,screenMin,savedAt:new Date().toISOString()}
  setSaved(s)
  try{localStorage.setItem(key,JSON.stringify(s))}catch{/* This visit only. */}
 }
 return {...display,scale,save}
}
export type Display=ReturnType<typeof useDisplay>

export function useAwake(){
 useEffect(()=>{
  let lock:WakeLockSentinel|undefined, active=true
  async function request(){
   if(document.visibilityState!=='visible'||!navigator.wakeLock)return
   try{
    const next=await navigator.wakeLock.request('screen')
    if(active) lock=next
    else await next.release()
   }catch{/* The browser can decline. */}
  }
  void request()
  document.addEventListener('visibilitychange',request)
  return ()=>{active=false;document.removeEventListener('visibilitychange',request);void lock?.release().catch(()=>{})}
 },[])
}

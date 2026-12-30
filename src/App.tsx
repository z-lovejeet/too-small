import {useState,useEffect} from 'react'
import {Setup} from './screens/Setup'
import {Look} from './screens/Look'
import {Brand} from './ui/Brand'
import {useDisplay} from './useDisplay'
import {Home} from './screens/Home'
import {Shape} from './screens/Shape'
import {Result} from './screens/Result'
import {Danger} from './screens/Danger'
import {Help} from './screens/Help'
import {Report} from './screens/Report'
import {About} from './screens/About'
import {Demo} from './screens/Demo'
import {PaperRing} from './screens/PaperRing'
import {firstLook,secondLook,afterShape,type Step} from './core/verdict'
import type {Hazard} from './core/hazards'
import type {RingKind} from './ui/Ring'

function route(){return location.hash.slice(2)||'home'}
function go(path:string){location.hash='/'+path}

export function App(){
 const d=useDisplay()
 const [page,setPage]=useState(route)
 const [step,setStep]=useState<Step|null>(null)
 const [hazard,warn]=useState<Hazard|null>(null)
 const [kind,ring]=useState<RingKind>('any')
 const [results,record]=useState<boolean[]>([])
 const [tip,setTip]=useState(()=>{try{return !localStorage.getItem('tooSmall.tip')}catch{return true}})
 useEffect(()=>{
  function sync(){
   const p=route()
   if(p==='home'){setStep(null);warn(null);ring('any')}
   setPage(p)
  }
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[])
 const testing=page==='ring'
 const result=testing&&step?.kind==='result'?step:null
 const setup=page==='setup'||(testing&&!d.scale)
 useEffect(()=>{
  window.scrollTo(0,0)
  document.querySelector<HTMLElement>('main')?.focus({preventScroll:true})
 },[page,step,hazard,setup])
 if(setup)return <Setup display={d} done={()=>go('ring')}/>
 function advance(s:Step){
  setTip(false)
  try{localStorage.setItem('tooSmall.tip','seen')}catch{/* In memory only. */}
  if(s.kind==='second_look')ring(s.ring)
  if(s.kind==='result')record(old=>[...old,s.result==='too_small'])
  setStep(s)
 }
 function next(){
  warn(null);ring('any');setStep(null)
  if(results.length>=10)go('report')
 }
 function content(){
  if(testing){
   if(hazard)return <Danger kind={hazard} display={d} back={()=>warn(null)} next={next}/>
   if(result)return <Result small={result.result==='too_small'} unsure={result.unsure} display={d} kind={kind} next={next} warn={warn}/>
   if(step?.kind==='ask_shape')return <Shape pick={s=>advance(afterShape(s))}/>
   return <Look display={d} second={step?.kind==='second_look'?step.ring:undefined} first={tip} answer={a=>advance(step?secondLook(a):firstLook(a))}/>
  }
  switch(page){
   case 'help':return <Help/>
   case 'about':return <About/>
   case 'print':return <PaperRing/>
   case 'demo':return <Demo/>
   case 'report':if(results.length===10)return <Report count={results.filter(Boolean).length} restart={()=>{record([]);go('ring')}}/>
  }
  return <Home display={d}/>
 }
 const tone=testing&&hazard?'yellow':result?result.result==='too_small'?'red':'blue':''
 return <div className={'surface '+tone}>
 <main tabIndex={-1} className={tone?'result':testing?'look':page}>
 {page!=='home'&&<header><a href="#/" aria-label="Too Small?"><Brand/></a>{testing&&Math.min(10,results.length+(result?0:1))+' of 10'}</header>}
 {content()}
 {page!=='help'&&<a className="emergency" href="#/help">Choking right now? What to do</a>}
 </main>
 </div>
}

import {useState} from 'react'
import {DEMO_MM,RINGS,BAND_MM} from '../core/constants'
import {demoSources} from '../core/claims'
import {en} from '../i18n/en'
type Item=keyof typeof DEMO_MM
const items=Object.keys(DEMO_MM) as Item[]
export function Demo(){
 const [item,set]=useState<Item|null>(null)
 const round=item==='Golf ball'||item==='Grape'
 const ring=round?RINGS.round:RINGS.any
 const scale=3
 function object(name:Item){
  const [w,h]=DEMO_MM[name]
  return <span aria-hidden="true" className={'obj item'+items.indexOf(name)} style={{width:w*scale,height:h*scale}}/>
 }
 return <>
 <h1>On a computer? Drag these onto the ring.</h1>
 <p>Demo · not real size</p>
 <div className="drop" onDragOver={e=>e.preventDefault()} onDrop={e=>{
  e.preventDefault()
  const name=e.dataTransfer.getData('text/plain') as Item
  if(items.includes(name))set(name)
 }}>
 <div style={{width:(ring.drawnMm+2*BAND_MM)*scale,borderWidth:BAND_MM*scale}}>{item&&object(item)}</div>
 </div>
 <div aria-live="polite">{item&&<><h2>{DEMO_MM[item][1]<=ring.drawnMm?en.too_small:en.bigger}</h2>
 <a href={demoSources[item]}>{item} · {DEMO_MM[item].map(n=>Number(n.toFixed(2))).join(' × ')} mm</a>
 {item==='Grape'&&<p>Food needs a separate check.</p>}</>}</div>
 <div className="demo-items">{items.map(name=><button key={name} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',name)} onClick={()=>set(name)}>{object(name)}{name}</button>)}</div>
 <a href="#/ring">Start</a>
 <img width="136" height="136" src="print/phone.svg" alt="Open on a phone"/>
 </>
}

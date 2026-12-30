import {useState} from 'react'
import {CARD_WIDTH_MM,SCALE} from '../core/constants'
import type {Display} from '../useDisplay'

export function Setup({display,done}:{display:Display,done:()=>void}){
 const min=Math.ceil(SCALE.min*CARD_WIDTH_MM),max=Math.floor(SCALE.max*CARD_WIDTH_MM)
 const [px,set]=useState(Math.round((display.scale??SCALE.initial)*CARD_WIDTH_MM))
 const hidden=px>display.width
 return <main className="setup">
  <h1>Lay any bank or library card here. Slide until both sides match.</h1>
  <div className="guide"><div className="card" style={{width:px}}>your card</div></div>
  <div className="adjust">
   <button aria-label="Narrower" disabled={px<=min} onClick={()=>set(px-1)}>−</button>
   <input aria-label="Card width" type="range" min={min} max={max} value={px} onChange={e=>set(+e.target.value)}/>
   <button aria-label="Wider" disabled={px>=max} onClick={()=>set(px+1)}>+</button>
  </div>
  {display.zoom!==1?<p role="alert">Zoom out to see the real size</p>:hidden?<p role="alert">Slide left until both sides are visible.</p>:null}
  <button className="ink" disabled={hidden||display.zoom!==1} onClick={()=>{display.save(px);done()}}>Both sides match</button>
  <p>We never see your card. No camera is used here.</p>
 </main>
}

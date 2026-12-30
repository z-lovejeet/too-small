import {useState} from 'react'
import {BAND_MM,CARD_WIDTH_MM,RINGS} from '../core/constants'
export function PaperRing(){
 const [size,set]=useState('A4')
 return <>
 <h1>Print at 100%. Then check it with your card.</h1>
 <label>Paper <select value={size} onChange={e=>set(e.target.value)}><option>A4</option><option>Letter</option></select></label>
 <button className="ink" onClick={()=>window.print()}>Print the paper ring</button>
 <style>{'@page {size: '+size+' portrait; margin: 12mm}'}</style>
 <div className="print">
 {[false,true].map(cut=><section key={String(cut)}>
  <h2>Too Small?</h2>
  <h3>{cut?'If it drops through, it is too small.':'See red all the way round? Too small.'}</h3>
  <p>{cut?'Cut out the two holes along the inside edge.':'Look straight down. Try the narrow side too.'}</p>
  <div className="holes">{[RINGS.any,RINGS.round].map((ring,i)=>{
   const mm=cut?ring.trueMm:ring.drawnMm
   return <div key={mm}><i style={{width:mm+'mm',borderWidth:cut?'0.3mm':BAND_MM+'mm'}}/>{i?'Round':'Any shape'} · {mm} mm</div>
  })}</div>
  <div className="outline" style={{width:CARD_WIDTH_MM+'mm'}}>your card</div>
  <p>Print at 100%. Then check it with your card.</p>
  {!cut&&<img src="print/phone.svg" alt="Open on a phone"/>}
 </section>)}
 </div>
 </>
}

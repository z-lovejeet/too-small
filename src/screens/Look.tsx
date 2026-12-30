import {useAwake,type Display} from '../useDisplay'
import {Ring,blocker,type RingKind} from '../ui/Ring'
import type {Answer} from '../core/verdict'
import {en} from '../i18n/en'
export function Look({display,second,answer,first}:{display:Display,second?:RingKind,answer:(a:Answer)=>void,first:boolean}){
 useAwake()
 const kind=second??'any'
 return <>
  <Ring display={display} kind={kind}/>
  {!blocker(display,kind)?<>
   <h1>{!second?'Look straight down.':second==='round'?'Round things get a bigger ring.':'Lay it down, narrow side going left to right.'}<br/>{second?'See red on both sides?':'See red all the way round?'}</h1>
   <div className="answers">
    <button className="red" onClick={()=>answer('yes')}>{second?'Yes, both sides':'Yes, all round'}</button>
    <button className="blue" onClick={()=>answer('no')}>{second?'No':'No, some is hidden'}</button>
   </div>
   <button className="link" onClick={()=>answer('unsure')}>{en.unsure}</button>
   {first&&!second&&<p>Keep your eye about a ruler's length (30 cm) above. Dry, clean things only. Do this away from the baby.</p>}
  </>:<a href="#/print">Print the paper ring</a>}
 </>
}

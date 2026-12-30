import {useState} from 'react'
import {explanation} from '../core/claims'
import {kinds,type Hazard} from '../core/hazards'
import {en} from '../i18n/en'
import {Ring,type RingKind} from '../ui/Ring'
import type {Display} from '../useDisplay'

export function Result({small,unsure,display,kind,next,warn}:{small:boolean,unsure:boolean,display:Display,kind:RingKind,next:()=>void,warn:(h:Hazard)=>void}){
 const [official,show]=useState(false)
 const title=unsure?en.uncertain:small?en.too_small:en.bigger
 const advice=small?'Keep it away from children under 3. Put it somewhere high and closed.':'That is not a promise. Pull at eyes, wheels and buttons. If a piece comes off, test the piece.'
 return <>
  <h1>{title}</h1>
  <p>{advice}</p>
  <div className="note">{small?<>{!unsure&&<>{explanation.text} <a href={explanation.url}>{explanation.label}</a></>}
  <button className="link" aria-expanded={official} onClick={()=>show(!official)}>Show me the official size</button>
  {official&&<div className="comparison"><Ring kind={kind} display={display} official/></div>}</>:'Stay close when a baby plays. This app never says that something is safe.'}</div>
  <h2>Is it one of these?</h2>
  <div className="choices">{kinds.map(h=><button key={h} onClick={()=>warn(h)}>{h}</button>)}</div>
  <button className="next" onClick={next}>Test the next thing</button>
 </>
}

import {useState} from 'react'
import {hazards,type Hazard} from '../core/hazards'
import {FOOD_SQUARE_MM} from '../core/constants'
import type {Display} from '../useDisplay'

export function Danger({kind,display,back,next}:{kind:Hazard,display:Display,back:()=>void,next:()=>void}){
 const [confirmed,confirm]=useState(false)
 const h=hazards[kind]
 if(kind==='Battery'&&!confirmed)return <>
  <h1>Coin or battery?</h1>
  <p>I cannot tell them apart in a photo. Look for a plus sign, a number, or "3V".</p>
  <button className="red" onClick={()=>confirm(true)}>It is a battery</button>
  <button onClick={back}>It is a coin</button>
  <button onClick={()=>confirm(true)}>I cannot tell</button>
  <strong>{h.urgent}</strong><a href={h.url}>CPSC</a>
 </>
 return <>
  <h1>{kind}</h1>
  <p>{h.text}</p>
  {kind==='Food'&&(display.zoom!==1?<p>Zoom out to see the real size</p>:display.scale?<div aria-label="Half-inch square" role="img" className="food" style={{width:FOOD_SQUARE_MM*display.scale}}/>:<a href="#/setup">Set the size</a>)}
  {h.urgent&&<strong>{h.urgent}</strong>}
  {h.after&&<p>{h.after}</p>}
  <a href={h.url}>{kind==='Food'?'AAP':'CPSC'}</a>
  <button onClick={back}>Back</button>
  <button className="ink" onClick={next}>Test the next thing</button>
 </>
}

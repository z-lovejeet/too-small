import {ringPx} from '../core/scale'
import type {Display} from '../useDisplay'

export type RingKind='any'|'round'
export function blocker(d:Display,kind:RingKind){
 if(d.zoom!==1)return 'Zoom out to see the real size'
 if(d.scale&&ringPx(kind,d.scale).outer>d.width)return 'Your screen is too narrow for this ring. Use the paper ring.'
 return null
}
export function Ring({display,kind,official=false}:{display:Display,kind:RingKind,official?:boolean}){
 const warning=blocker(display,kind)
 if(warning)return <p role="alert">{warning}</p>
 if(!display.scale)return null
 const {outer,band,inner}=ringPx(kind,display.scale)
 const half=outer/2
 return <svg className={'ring '+kind} role="img" aria-label="Red ring" width={outer} height={outer}>
  <circle style={{'--initial-radius': (ringPx('any',display.scale).inner+band)/2+'px'} as React.CSSProperties} cx={half} cy={half} r={(inner+band)/2} strokeWidth={band} fill="none" stroke="var(--red)"/>
  {official&&<circle cx={half} cy={half} r={ringPx('official',display.scale).inner/2+1} strokeWidth="2" strokeDasharray="6 5" fill="none" stroke="var(--ink)"/>}
 </svg>
}

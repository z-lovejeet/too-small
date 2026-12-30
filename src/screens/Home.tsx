import {Brand} from '../ui/Brand'
import {Ring,blocker} from '../ui/Ring'
import type {Display} from '../useDisplay'
export function Home({display}:{display:Display}){
 return <>
 <h1 aria-label="Too Small?" className="title"><Brand/></h1>
 <div className="hero">
 {display.scale&&!blocker(display,'any')?<Ring kind="any" display={display}/>:
 <svg width="210" height="210" aria-hidden="true"><circle cx="105" cy="105" r="96" fill="none" stroke="var(--red)" strokeWidth="18"/></svg>}
 </div>
 <div><h2>Could a baby choke on it?</h2><p>Put it on the ring and see.</p></div>
 <a className="btn ink" href="#/ring">Start</a>
 <a className="btn" href="#/scan">Scan several things</a>
 <a className="btn" href="#/print">Print the paper ring</a>
 <nav><a href="#/about">How it works</a><a href="#/demo">Demo</a></nav>
 </>
}

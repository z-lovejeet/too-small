import {claims} from '../core/claims'
import {RINGS} from '../core/constants'
export function About(){
 return <section className="help">
 <h1>How it works</h1>
 <p>Set the size with a card. Look straight down. See red all the way round? Too small.</p>
 <p>The openings on screen are {RINGS.any.drawnMm} mm and {RINGS.round.drawnMm} mm. They allow for objects looking wider from above.</p>
 <a href="#/setup">Set the size</a>
 <h2>Limits</h2>
 <p>This is an education tool. The stricter ring is a research proposal, not the law. Nobody has tested whether this app prevents injuries. A flat screen cannot reproduce a physical gauge.</p>
 <p>Keep watching children. If you are unsure, treat the object as too small.</p>
 <h2>Sources</h2>
 {[claims.E1,claims.E3,claims.E4,claims.E6,claims.E7,claims.E8,claims.E13].map(c=><p key={c.text}>{c.text}. <a href={c.url}>{c.label}</a></p>)}
 </section>
}

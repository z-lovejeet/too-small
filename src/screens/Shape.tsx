import type {Shape as Choice} from '../core/verdict'
export function Shape({pick}:{pick:(s:Choice)=>void}){
 return <section className="shape">
  <h1>One more look.<br/>What shape is it?</h1>
  <button onClick={()=>pick('round')}><i className="ball"/>Round, like a ball or egg</button>
  <button onClick={()=>pick('long')}><i className="stick"/>Long, or like a block</button>
  <button onClick={()=>pick('bigger')}><i/>Bigger, every way I turn it</button>
  <button className="link" onClick={()=>pick('unsure')}>Not sure</button>
 </section>
}

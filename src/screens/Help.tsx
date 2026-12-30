import {emergency as e} from '../core/claims'

// The public build waits for a trained adult to review the instructions.
export function Help(){
 return <section className="help">
  <h1>{e.title}</h1>
  <div className="calls">{e.calls.map(([number,region])=><a key={number} href={'tel:'+number}>{number}<small>{region}</small></a>)}</div>
  {import.meta.env.VITE_FIRST_AID_REVIEWED==='true'&&<>
   {e.steps.map(([who,step])=><p key={who}><strong>{who}: </strong>{step}</p>)}
   <p>{e.warning}</p>
  </>}
  {e.sources.map(([name,url])=><a key={name} href={url}>{name}</a>)}
  <p>This is a reminder, not training. Take a first aid class.</p>
  <button onClick={()=>history.back()}>Back</button>
 </section>
}

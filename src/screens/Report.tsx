import {useState} from 'react'
export function Report({count,restart}:{count:number,restart:()=>void}){
 const text=count+' of 10 things fit the ring.'
 const url=location.href.split('#')[0]!
 const [fallback,set]=useState(false)
 async function share(){
  try{await navigator.share({text,url})}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))set(true)}
 }
 return <>
 <h1>{text}</h1><p>Move these today. Look again after a birthday, a holiday or a visit.</p>
 <button className="ink" onClick={share}>Share the result</button>
 {fallback&&<textarea readOnly aria-label="Copy the result" onFocus={e=>e.target.select()} value={text+' '+url}/>}
 <button onClick={restart}>Start again</button>
 </>
}

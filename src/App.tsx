import {Splash} from './screens/Splash'
import {Setup} from './screens/Setup'
import {Look} from './screens/Look'
import {Brand} from './ui/Brand'
import {useDisplay} from './useDisplay'

function First(){
 const display=useDisplay()
 if(!display.scale)return <Setup display={display} done={()=>{}}/>
 return <main><header><Brand/>1 of 10</header><Look display={display} first answer={()=>{}}/></main>
}
export function App(){
 return typeof location!=='undefined'&&location.hash==='#/ring'?<First/>:<Splash/>
}

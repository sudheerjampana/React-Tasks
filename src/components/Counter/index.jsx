import { useState } from "react"

function Counter(){
    const[count,setCount]=useState(0)
    let c=count
    const handleInc = () => {
        c+=1
        setCount(c);
    }
    const handleDec = () => {
        c>0?c-=1:0
        setCount(c);
    }
    const handleReset = () => {
        c=0
        setCount(c);
    }
    return(
        <div>
            <h1>Counter</h1>
            <p>{count}</p>
            <button onClick={handleInc}>Inc</button>
            <button onClick={handleDec}>Dec</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    )   
}
export default Counter

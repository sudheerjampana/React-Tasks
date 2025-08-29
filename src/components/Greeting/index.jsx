import { useState } from "react";
function Greeting(){
    const[greetText,setGreetText]=useState('')
    const[isSubmit,setIsSubmit]=useState(false)
    const ongreet=(event)=>{
        setGreetText(event.target.value)
    }
    const handleLogin=()=>{
        setIsSubmit(!isSubmit)
    }
    return(
        <div className="background">
            <div className="card">
                <h1>Greeting</h1>
                <input type="text" placeholder="enter your name" onChange={ongreet}/>
                <button onClick={handleLogin}>Submit</button>
                {(isSubmit && greetText!='') && <p>Hello, {greetText}</p>}
            </div>
        </div>
        
    )
}
export default Greeting
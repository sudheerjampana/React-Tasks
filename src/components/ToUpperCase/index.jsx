import { useState } from "react";
function ToUpperCase(){
    const[text,setText]=useState('')
        const handleChange=(event)=>{
        setText(event.target.value)
    }
    return(
        <div className="background">
            <div className="card">
                <h1>All Char To Uppercase</h1>
                <input type="text" placeholder="Enter any text " onChange={handleChange}/>
                <p>{text.toUpperCase()}</p>
            </div>
        </div>
    )
}
export default ToUpperCase
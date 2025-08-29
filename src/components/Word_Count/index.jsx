import { useState } from "react"
function WordCount(){
    const[text,setText]=useState('')
    const[count,setCount]=useState(0)
    const handleChange=(event)=>{
        setText(event.target.value)
        setCount(event.target.value.trim().split(' ').length)
    }
    
    return(
        <div className="background">
            <div className="card">
                <h1>Word Count</h1>
                <input type="text" placeholder="Enter text here" onChange={handleChange}/>
                <p>{text==''?'Enter any Text to Count words':`No. Of Words are ${count}`}</p>
            </div>
        </div>
        
        
    )
}
export default WordCount
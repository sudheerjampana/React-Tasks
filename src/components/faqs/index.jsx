import { useState } from "react";
import './index.css'
function Faq(){
    const[btn,setbtn]=useState(false)
    const[btn1,setbtn1]=useState(false)
    const[btn2,setbtn2]=useState(false)
    const[btn3,setbtn3]=useState(false)
    const[btn4,setbtn4]=useState(false)
    const handleBtn=()=>{
        setbtn(!btn)
    }
    const handleBtn1=()=>{
        setbtn1(!btn1)
    }
    const handleBtn2=()=>{
        setbtn2(!btn2)
    }
    const handleBtn3=()=>{
        setbtn3(!btn3)
    }
    const handleBtn4=()=>{
        setbtn4(!btn4)
    }
    return(
        <div className="container">
            <h1 className="heading">Faq App</h1>
            <div className="question">
                <h1>What is Python ?</h1>
                <button onClick={handleBtn}>{btn?'-':'+'}</button>
            </div>
            {btn && <div><hr /><p>Python is a high-level, interpreted, general-purpose programming language. It is known for its clear and readable syntax, which emphasizes code readability and reduces the cost of program maintenance.</p></div>}
            <div className="question">
                <h1>What is Python ?</h1>
                <button onClick={handleBtn1}>{btn1?'-':'+'}</button>
            </div>
            {btn1 && <div><hr /><p>Python is a high-level, interpreted, general-purpose programming language. It is known for its clear and readable syntax, which emphasizes code readability and reduces the cost of program maintenance.</p></div>}
            <div className="question">
                <h1>What is Python ?</h1>
                <button onClick={handleBtn2}>{btn2?'-':'+'}</button>
            </div>
            {btn2 && <div><hr /><p>Python is a high-level, interpreted, general-purpose programming language. It is known for its clear and readable syntax, which emphasizes code readability and reduces the cost of program maintenance.</p></div>}
            <div className="question">
                <h1>What is Python ?</h1>
                <button onClick={handleBtn3}>{btn3?'-':'+'}</button>
            </div>
            {btn3 && <div><hr /><p>Python is a high-level, interpreted, general-purpose programming language. It is known for its clear and readable syntax, which emphasizes code readability and reduces the cost of program maintenance.</p></div>}
            <div className="question">
                <h1>What is Python ?</h1>
                <button onClick={handleBtn4}>{btn4?'-':'+'}</button>
            </div>
            {btn4 && <div><hr /><p>Python is a high-level, interpreted, general-purpose programming language. It is known for its clear and readable syntax, which emphasizes code readability and reduces the cost of program maintenance.</p></div>}
        </div>
    )
}
export default Faq
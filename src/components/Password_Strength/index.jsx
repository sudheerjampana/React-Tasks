import { useState } from "react";
// import './index.css'
function PasswordStrength(){
    const[password,setPassword]=useState('')
    const onPassword=(event)=>{
        setPassword(event.target.value)
    }
    return(
        <div className="background">
            <div className="card">
                <h1>Strength of Password</h1>
                <input type="text" placeholder="Enter Yourname"/>
                <input type='password' placeholder="enter password" onChange={onPassword}/> 
                {password.length>=8 && <p className="strong">Strong</p>}
                {(password.length>=4 && password.length<8) && <p className="medium">Medium</p>}
                {(password.length>0 && password.length<4) && <p className="weak">Weak</p>}     
            </div>
        </div>
    )
}
export default PasswordStrength
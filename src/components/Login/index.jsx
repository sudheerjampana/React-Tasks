import { useState } from "react";

function Login(){
    const[username,setUsername]=useState('')
    const[password,setPassword]=useState('')
    const[isShow,setIsShow]=useState(false)
    const[isLogin,setIsLogin]=useState(false)

    const onUsername = (event)=>{
        setUsername(event.target.value)
    }
    const onPassword = (event)=>{
        setPassword(event.target.value)
    }
    const onCheck = (event)=>{
        setIsShow(event.target.checked)
    }
    const handleLogin=()=>{
        setIsLogin(!isLogin)
    }

    return(
        <div>
            <input type="text" placeholder="Enter Yourname" onChange={onUsername}/>
            <input type={isShow?'text':'password'} placeholder="enter password" onChange={onPassword}/>
            <input type="checkbox" name="" id="" onChange={onCheck}/>
            <button onClick={handleLogin}>Login</button>
            {isLogin && <p>Hello {username}</p>}
        </div>
        
    )
}
export default Login
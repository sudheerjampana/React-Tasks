import { useState } from "react";
function MirrorChar(){
    const[username,setUsername]=useState('')
    const onUsername = (event)=>{
        setUsername(event.target.value)
    }
    return(
        <div className="background">
            <div className="card">
                <h1>Mirror Characters</h1>
                <input type="text" placeholder="Enter Yourname" onChange={onUsername}/>
                {username && <p>{username}</p>}
            </div>
        </div>
    )
}
export default MirrorChar
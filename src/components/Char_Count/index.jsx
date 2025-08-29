import { useState } from "react";
import './index.css'
function CharCount(){
    const[text,setText]=useState('')
    const[isShow,setIsShow]=useState(false)
    const[clsnm,setClsNm]=useState(false)
    let i=isShow
    const onText=(event)=>{
        setText(event.target.value)
        setIsShow(i=true)
    }
    const handleBtn=()=>{
        setClsNm(!clsnm)
    }
    return(
        <div className={clsnm?"backgroundred":"background"}>
            <div className={clsnm?"redcard":"card"}>
                {!i && <p>Welcome! Type and Know the Char Count</p>}
                <h1>Charcter Count</h1>
                <input type="text" placeholder="Enter Text Here" onChange={onText} />
                {i && <p>Character Count is: {text.length}</p>}
            </div>
            <button onClick={handleBtn} className={clsnm?"redbtn":"btn"}>{clsnm?"Green":"Red"}</button>
        </div>
    )
}




export default CharCount

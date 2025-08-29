import Counter from "./components/Counter"
import Faq from "./components/faqs"
import Login from "./components/Login"
import CharCount from "./components/Char_Count"
import PasswordStrength from "./components/Password_Strength"
import WordCount from "./components/Word_Count"
import Greeting from "./components/Greeting"
import MirrorChar from "./components/Mirror_Char"
import ToUpperCase from "./components/ToUpperCase"
import Search from "./components/task"
import All from "./components/all"
import { useState } from "react"
function App() {
  const[isCC,setIsCC]=useState(false)
  const[isMC,setIsMC]=useState(false)
  const[isTUC,setIsTUC]=useState(false)
  const[isGreet,setIsGreet]=useState(false)
  const[isWC,setIsWC]=useState(false)
  const[isPS,setIsPS]=useState(false)
  const[isSP,setIsSP]=useState(false)
  const[logclick,setlogClick]=useState(true)
  const handleCC=()=>{
    setIsCC(!isCC)
  }
  const handleMC=()=>{
    setIsMC(!isMC)
  }
  const handleTUC=()=>{
    setIsTUC(!isTUC)
  }
  const handleGreet=()=>{
    setIsGreet(!isGreet)
  }
  const handleWC=()=>{
    setIsWC(!isWC)
  }
  const handlePS=()=>{
    setIsPS(!isPS)
  }
  const handleSP=()=>{
    setIsSP(!isSP)
  }
  const handleLogo=()=>{
    setlogClick(!logclick)
  }
  let isDisplay=true
  if(isCC || isMC || isTUC || isGreet || isWC || isPS || isSP===true){
    isDisplay=false
  }
  console.log(isDisplay)
  return (
    // <div>
    //   {/* <Counter/> */}
    //   {/* <Faq/> */}
    //   {/* <Login/> */}
    //   <CharCount/>
    //   <MirrorChar/>
    //   <ToUpperCase/>
    //   <Greeting/>
    //   <WordCount/>
    //   <PasswordStrength/>
    //   <Search/>
    // </div>
    <div>
      <div className="nav">
        <a href=""><h1>Small Tasks on Usestate</h1></a>
        <div className="nav-content">
          <li title="CharCount" onClick={handleCC}>CC</li>
          <li title="Mirror Char" onClick={handleMC}>MC</li>
          <li title="To Upper Case" onClick={handleTUC}>TUC</li>
          <li title="Greeting" onClick={handleGreet}>Greet</li>
          <li title="Word Count" onClick={handleWC}>WC</li>
          <li title="Password Strength" onClick={handlePS}>PS</li>
          <li title="Search Products" onClick={handleSP}>Search</li>
        </div>
      </div>
      <div>
        {(isDisplay) && <All/>}
        {isCC && <CharCount/>}
        {isMC && <MirrorChar/>}
        {isTUC && <ToUpperCase/>}
        {isGreet && <Greeting/>}
        {isWC && <WordCount/>}
        {isPS && <PasswordStrength/>}
        {isSP && <Search/>}
      </div>

    </div>
    
  )
}

export default App

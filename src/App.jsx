import { useState } from "react";
import "./styles.css"
export default function App() {
  const [text, setText]= useState("")

  const alphabets=Array.from({ length: 26 }, (_, i) =>
    String.fromCharCode(65 + i)
  );
  const backspace=()=>{
    setText(prev=>prev.slice(0,-1))
  }
  const addKey=(alphabet)=>{
    setText(prev=>prev+alphabet)
  }
  return (
    <div className="outerdiv">
     <h1>Alphabet Buttons</h1>
     <p>Click letters (or use your keyboard) to build text.</p>
     <input type="text" value={text} placeholder="Your text will appear here..." className="output" 
         onChange={e=>setText(e.target.value)}
     />
     <br />
     <div className="backspace-wrapper">
        <button className="backspace" onClick={backspace}>Backspace</button>
     </div>
     
     <div className="alphabets">
       {alphabets.map(alphabet=><button className="key" key={alphabet} onClick={()=>addKey(alphabet)}>{alphabet}</button>)}
     </div>
    </div>
  )
}



import { useState } from "react";

let l = ['apple', 'asus', 'samsung', 'sony'];

function Search() {
  const [text, setText] = useState('');
  const [res, setRes] = useState([]);

  const handleChange = (event) => {
    const value = event.target.value.toLowerCase();
    setText(value);
    const filtered = l.filter(item => item.toLowerCase().includes(value));
    setRes(filtered);
  };

  return (
    <div className="background">
        <div className="card">
            <h1>Search Mobile Brands`</h1>
            <input type="search" value={text} onChange={handleChange} placeholder="Search..."/>
            <ul>
                {res.map((item, index) => (
                    text.length>0 && <li key={index}>{item}</li>
                ))}
                {(text.length>0 && res.length==0)?'No Products Available...':''}
            </ul>
        </div>
    </div>
  );
}

export default Search;


// import { useState } from "react";

// let l=['apple','asus','samsung','sony']

// function Search(){
//     const[text,setText]=useState('')
//     const[res,setRes]=useState('')
//     let c=res;
//     const handlechange=(event)=>{
//         setText(event.target.value)
//         let l=['apple','asus','samsung','sony']
//         for(let i=0;i<l.length;i++){
//             if (l[i].includes(text)){
//                 c=l[i]
//                 setRes(c)
//             }
            
            
//         }
//     }
//     return(
//         <div>
//             <input type="search" onChange={handlechange}/>
//             <p>{c}</p>
//         </div>
//     )   
// }
// export default Search
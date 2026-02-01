import React from 'react'
import {Rnd} from 'react-rnd'


const MacWindow = ({children ,windowName,windows,setWindows}) => {
    // CHILDREN AS PROP PASSED HERE ABOVE
    // when u want to insert HTML or a dynamic React component
  return (
    <Rnd default={{width:"40vw",height:"40vh",x:300,y:200}}>
        <div className="window">
            <div className="winNav">
                <div className="dots">
                    <div onClick={()=>setWindows({...state,windowName:false})} className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>
                <div className="title"><p>Akshat Sharma</p></div>
            </div>
            <div className="winMain">
                {/* then u place it anywhere u want:
                for a custom HTML or dynamic
                REACT COMPONENT to appear */}
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow
// for floating windows we first npm i react-rnd <------package
//then we wrap our component around it


// children prop kya hai? it is an ARRAY
// children ek special prop hai.
// React khud deta hai.
// Tum banate nahi ho.



// children kahan se aata hai?
// Jab tum likhte ho:
// <Box>
//   Hello
// </Box>
// React samajhta hai:
// children = Hello
// Jo cheez component ke beech likhi hoti hai,
// woh children ban jaati hai.



// children aur normal props mein farq
// Normal prop
// <Box color="red" />
// Tum naam decide karte ho
// Tum value bhejte ho
// Data hota hai
// children prop
// <Box>Hello</Box>
// Naam React decide karta hai
// Beech ka content bhejta hai



// children ka use kab hota hai?
// Jab component ke andar ka content badalne wala ho
// Example:
// <MacWindow>
//   <h1>Hello</h1>
// </MacWindow>



// Kal:
// <MacWindow>
//   <Editor />
// </MacWindow>
// Window same.
// Andar ka samaan alag.



// children kaise use karte hain?
// Component ke andar:
// const Box = ({ children }) => {
//   return <div>{children}</div>
// }
// Bas itna.
// Agar {children} nahi likha → kuch dikhega nahi.



// children kya-kya ho sakta hai?
// Text
// HTML / JSX
// Component
// Multiple cheezein
// Kuch bhi jo screen pe aa sake



// children self-closing mein hota hai?
// <Box />
// ❌ children nahi hota
// <Box></Box>
// ❌ phir bhi nahi
// <Box>Hi</Box>
// ✅ children hota hai
// Ek line yaad rakhne wali
// Props batate hain “kaisa”
// children batata hai “andar kya”



// School-level example
// Socho box hai:
// <Box>
//   🍎
// </Box>
// 🍎 = children
// Box = container
// Jahan {children} likha → 🍎 wahin girta
// Bas.
// Isse zyada simple React mein nahi hota.

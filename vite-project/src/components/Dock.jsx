import React from 'react'

const Dock = ({windows,setWindows}) => {
  return (
    <footer className='dock'>
        <div 
        onClick={()=>{setWindows(state=>({...state,github:true}))}}
        className='icon github'><img src="./public/icons/github.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindows(state=>({...state,note:true}))}}
        className='icon note'><img src="./public/icons/note.svg" alt="" /></div>
        <div 
        onClick={()=>{setWindows(state=>({...state,resume:true}))}}
        className='icon pdf'><img src="./public/icons/pdf.svg" alt="" /></div>
        <div className='icon calender'><img src="./public/icons/calender.svg" alt="" /></div>
        <div
        onClick={()=>{setWindows(state=>({...state,spotify:true}))} }
        className='icon spotify'><img src="./public/icons/spotify.svg" alt="" /></div>
        <div className='icon mail'><img src="./public/icons/mail.svg" alt="" /></div>
        <div className='icon link'><img src="./public/icons/link.svg" alt="" /></div>
        <div
        onClick={setWindows(state=>({...state,cli:true}))}
        className='icon cli'><img src="./public/icons/cli.svg" alt="" /></div>
    </footer>
  )
}

export default Dock

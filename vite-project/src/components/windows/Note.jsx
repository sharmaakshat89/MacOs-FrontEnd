import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import note from '../../../public/note.txt'
import MacWindow from './MacWindow'
import SyntaxHighlighter from 'react-syntax-highlighter'
import {atelierDuneDark} from 'react-syntax-highlighter/dist/esm/styles/hljs'

const Note = () => {
  const[markdown,setMarkdown]=useState(null)

  useEffect(()=>{
    fetch('/note.txt')
    .then(res=>res.text())
    .then(text=>setMarkdown(text))
  },[])

  return (
   <MacWindow>
    <div className="note-window">
        {markdown?<SyntaxHighlighter language='typescript' style={atelierDuneDark}>{markdown}</SyntaxHighlighter>:<p>..location...</p>}
    </div>

   </MacWindow>
  )
}

export default Note


//multiple macwindow components: 
//wrap any component that u want to be draggable inside macwindow
// that way that component will be draggable
// this gives us multiple macwindow components
//that all have separate content as we have use
//children props in the winMain folder, Where all these components come 
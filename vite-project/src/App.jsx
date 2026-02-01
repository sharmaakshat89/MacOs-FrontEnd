import React, { useState } from 'react'
import Dock from './components/Dock'
import Nav from './components/Nav'
import MacWindow from './components/windows/MacWindow'
import Github from './components/github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'

const App = () => {
  const [windows,setWindows] = useState({
    github:false, note:false, resume:false, spotify:false, cli:false
  }) 


  return (
   <main> 
      <Nav/>
      <Dock windows={windows} setWindows={setWindows} />
      {windows.github && <Github windowName="github" windows={windows} setWindows={setWindows} />}
      {windows.note && <Note windowName="note" windows={windows} setWindows={setWindows} />}
      {windows.resume && <Resume windowName="resume" windows={windows} setWindows={setWindows} />}
      {windows.spotify && <Spotify windowName="spotify" windows={windows} setWindows={setWindows} />}
      {windows.cli && <Cli windowName="cli" windows={windows} setWindows={setWindows} />}
   </main>
  )
}

export default App

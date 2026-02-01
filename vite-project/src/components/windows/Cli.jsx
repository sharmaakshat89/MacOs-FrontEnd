import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'

const Cli = () => {
  return (
    <MacWindow>
        <div className="cli-window">
            <Terminal commands={{}}
        welcomeMessage={'Welcome to the React terminal!'}
        promptLabel={'akshat:~$'} />

        </div>
    </MacWindow>
  )
}

export default Cli

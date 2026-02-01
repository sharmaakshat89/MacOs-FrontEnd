import React from 'react'
import DateTime from './DateTime'

const Nav = () => {
  return (
    <div>
      <nav>
        <div className="left">
            <div className="navbar-icon">
                <img src="./public/icons/apple.svg" alt="" />
                <div className="nav-items">
                    <p>Akshat Sharma</p>
                </div>
                <div className="nav-items">
                    <p>File</p>
                </div>
                <div className="nav-items">
                    <p>Window</p>
                </div>
                <div className="nav-items">
                    <p>Terminal</p>
                </div>
            </div>
        </div>
        <div className="right">
            <div className="nav-icon">
                <img src="./public/icons/wifi.svg" alt="" />
                <div className="nav-items">
                    <DateTime/>
                </div>
            </div>
        </div>
      </nav>
    </div>
  )
}

export default Nav

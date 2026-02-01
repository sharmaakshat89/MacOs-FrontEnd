import { Rnd } from "react-rnd"

// zustand store se closeWindow function la rahe hain
import useWindowsStore from "../../store/useWindowsStore"

const MacWindow = ({ children, windowName }) => {

  // store se sirf ek kaam ka function nikala
  const closeWindow = useWindowsStore((state) => state.closeWindow)

  return (
    <Rnd default={{ width: "40vw", height: "40vh", x: 300, y: 200 }}>
      <div className="window">

        <div className="winNav">
          <div className="dots">

            {/* red dot = close */}
            <div
              className="dot red"
              onClick={() => {

                // yahan windowName = "github" (ya note, ya resume)
                // hum store ko bol rahe hain:
                // "is naam wali window band kar do"

                closeWindow(windowName)
              }}
            ></div>

            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>

          <div className="title">
            <p>Akshat Sharma</p>
          </div>
        </div>

        <div className="winMain">
          {/* children ka matlab:
              jo bhi Github / Note ke andar likha hoga
              wo yahan aa jaayega */}
          {children}
        </div>

      </div>
    </Rnd>
  )
}

export default MacWindow

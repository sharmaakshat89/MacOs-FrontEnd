// zustand ka create function import kar rahe hain
// ye hume ek global state banane deta hai
import { create } from "zustand"

// useWindowsStore = ek custom hook
// iske through koi bhi component state access kar sakta hai
const useWindowsStore = create((set) => ({

  // yahan hum apna actual data rakh rahe hain
  // same structure jo pehle App.jsx me tha
  windows: {
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  },

  // window open karne ka function
  openWindow: (name) =>
    set((state) => ({
      windows: {
        ...state.windows, // baaki sab windows jaise ke waise rakho

        // 🔴 IMPORTANT PART 🔴
        // [name] ka matlab:
        // name ki VALUE ko key bana do
        // agar name = "github"
        // to ye ban jaata hai:
        // github: true

        [name]: true
      }
    })),

  // window close karne ka function
  closeWindow: (name) =>
    set((state) => ({
      windows: {
        ...state.windows,

        // same logic yahan bhi
        // dynamic key use ho rahi hai
        [name]: false
      }
    }))
}))

export default useWindowsStore

import Nav from "./components/Nav"
import Dock from "./components/Dock"
import Github from "./components/github"
import Note from "./components/windows/Note"
import Resume from "./components/windows/Resume"
import Spotify from "./components/windows/Spotify"
import Cli from "./components/windows/Cli"

// zustand store import
import useWindowsStore from "./store/useWindowsStore"

const App = () => {

  // store se sirf windows object le rahe hain
  // App ab owner nahi hai, sirf reader hai
  const windows = useWindowsStore((state) => state.windows)

  return (
    <main>
      <Nav />
      <Dock />

      {/* yahan sirf check ho raha hai */}
      {windows.github && <Github />}
      {windows.note && <Note />}
      {windows.resume && <Resume />}
      {windows.spotify && <Spotify />}
      {windows.cli && <Cli />}
    </main>
  )
}

export default App

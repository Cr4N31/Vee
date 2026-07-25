import { useRef } from "react"
import VeeBirthday from "./components/VeeBirthday"

function App() {
  const audioRef = useRef(null)

  const playAudio = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.volume = 0.6
      audioRef.current.play().catch(() => {})
    }
  }

  return (
    <div onClick={playAudio}>
      <audio ref={audioRef} src="/audio.mp3" loop />
      <VeeBirthday />
    </div>
  )
}

export default App
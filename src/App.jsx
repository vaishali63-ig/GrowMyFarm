import { Route, Routes } from "react-router"
import Puzzle from "./components/puzzle"

function App() {
  return(
    <div className="w-[100%] h-[100vh]">
      <Routes>
        <Route path="/" element={<Puzzle/>} />
      </Routes>
    </div>
  )
}

export default App

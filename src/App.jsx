import { Route, Routes } from "react-router"
import Puzzle from "./components/puzzle"

function App() {
  return(
    <div className="text-green-500">
      <Routes>
        <Route path="/" element={<Puzzle/>} />
      </Routes>
    </div>
  )
}

export default App

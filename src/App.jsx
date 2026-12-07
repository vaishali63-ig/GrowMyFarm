import { Route, Routes } from "react-router"
import Puzzle from "./components/puzzle"
import Home from "./pages/home"
import Guide from "./pages/guide"

function App() {
  return(
    <div className="w-[100%] h-[100vh]">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/play" element={<Puzzle/>}/>
        <Route path="/guide" element={<Guide/>}/>
      </Routes>
    </div>
  )
}

export default App

import { NavLink } from "react-router";
import bg from "../assets/PuzzleImages/home.jpg"
import { Levels } from "../common/staticData";
const Guide = ()=>{
    return(
        <div className="w-[100%] h-[100%] flex flex-col " style={{backgroundImage:`URL(${bg})`}} >
            <div className="w-[100%] p-2 flex justify-start items-center text-lg font-semibold ">
                 <NavLink className=" text-blue-500" to={"/"}>
                   HOME
                 </NavLink>
                 <p>{">>"} Guide</p>
            </div>
            <div className="w-[100%] h-[80%] flex justify-center">

                <div className="mt-10 h-[70%] rounded border border-zinc-200 shadow-lg p-8 w-[70%] bg-white text-orange-400 font-semibold text-center text-justify">
                     {`Whelcome to GROW YOUR FARM - A puzzle game
                     It is a Simple puzzle game having ${Levels.length} Levels to grow your farm from planting to the Completely Grown. As Levels increases the hardness of puzzles increases in image complexity and number of shuffled images.`}
                     <p className="text-black">
                        HOW TO PLAY - 
                     </p>
                     <ul className="text-black">
                        <li>- Hit the play icon</li>
                        <li>- It will Start with level - 1 AND empty dart plots in background</li>
                        <li>- To Plant Solve the puzzle</li>
                        <li>- Use the aero keys to move images or the a,w,s,d keys to move images to solve the puzzle</li>
                        <li>- Once all images will be on their correct cordinates popup will be shown to move next or end the game</li>
                        <li>- You can end game anytime by pressing ESC</li>
                        <li>- Move next - solve puzzle - grow farm</li>
                     </ul>
                     <NavLink to={"/play?level=1"} className="text-blue-500 text-underlined">Play Now</NavLink>
                </div>

            </div>
        </div>
    )
}

export default Guide;
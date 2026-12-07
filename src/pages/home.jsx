import { NavLink } from "react-router";
import image from "../assets/PuzzleImages/home.jpg"
import { HomeOptions } from "../common/staticData";

const Home = ()=>{
    return(
        <div className="w-[100%] h-[100%] bg-[length:100%_100%] bg-no-repeat flex flex-col justify-center items-center gap-4" style={{backgroundImage:`URL(${image})`}}>
            {
                HomeOptions.map((o,i)=>{
                    return <NavLink to={`${o.path}?level=1`} className="p-2 w-[80%] lg:w-[25%] text-2xl font-bold tansaction-transform ease-in-out duration-300 hover:scale-102 text-[#FFD54F] bg-white rounded-xl text-center shadow border border-[#FFF8E7]">
                        {o.title}
                    </NavLink>
                })
            }
            
        </div>
    )
}

export default Home;
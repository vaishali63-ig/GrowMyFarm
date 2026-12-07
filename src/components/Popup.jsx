const PopUp = ({b1="Cancel",b2="Ok",f1=()=>{},f2=()=>{},h1="Hi",h2="hello how are you"})=>{
    return(
        <div className="fixed w-[100%] h-[100vh] bg-black/50 flex justify-center items-center">

            <div className="flex flex-col p-4 items-center justify-between text-center bg-white rounded-lg shadow-lg w-[22rem] h-[16rem] border border zinc 400 ">

                <p className="text-xl font-semibold mt-4 text-orange-500">{h1}</p>
                <p>{h2}</p>
                <div className="flex justify-between px-4 w-[100%]">
                    <button onClick={()=>f1()} className="p-2  text-center text-lg border border-orange-500 rounded-lg text-orange shadow-lg cursor-pointer">{b1}</button>
                    <button onClick={()=>f2()} className="p-2  text-center text-lg border border-zinc-200 bg-orange-500 text-white font-semibold cursor-pointer rounded-lg shadow-lg">{b2}</button>
                </div>

            </div>
            
        </div>
    )
}
export  default PopUp;
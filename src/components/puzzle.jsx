import { useEffect, useState } from "react";
import image from "../assets/PuzzleImages/image.jfif"
import { splitImage } from "../common/helpers"
const Puzzle = ()=>{

    const [rows,setRows] = useState(3);
    const [cols,setCols] = useState(4);

    const [imgStyle,setStyle] = useState(`w-[${100/cols}%] h-[100%]`)
    const [divStyle,setDivStyle] = useState(`w-[100%] h-[${100/rows}%]`)

    const [images,setImages] = useState([])
    const moveUp = ()=>{
        // const idx = images.find((img)=>img.image == "")
        // const isLastRowElement = idx >= (images.length -1)
    }
    useEffect(()=>{
        const getImages = async ()=>{
            const imgs = await splitImage(image,cols,rows)
           const finalImages = imgs.map((i,idx)=>{
                if(idx == imgs.length - 1){
                    return {
                        ...i,
                        image:""
                    }
                }
                return i
            });
            const grid = []
            for (let r = 0;r<rows;r++){
                const ImageRow = []
                for(let c = 0;c<cols;c++){
                    const imageAtPos = finalImages.find((img)=>img.row == r && img.col == c);
                    ImageRow.push(imageAtPos);
                }
                grid.push(ImageRow)
            }
            setImages(grid)
        }

        getImages();
    },[rows,cols,imgStyle])

    return(
        <div className="w-[100%] h-[100%] flex justify-center items-center">
            <input type="text" className="hidden" />
            <div className="w-[40rem] h-[40rem] flex flex-col">
            {
                images.map((imgRow)=>{
                    return (
                        <div className={`flex ${divStyle}`} style={{width:"100%",height:`${100/rows}%`}}>
                            {
                                imgRow.map((img,i)=>{
                                    return(
                                        <img key={i} className={`border ${imgStyle}`} src={img.image} style={{height:"100%",width:`${100/cols}%`}} />
                                    )
                                })
                            }
                        </div>
                    )
                })
            }
            </div>
        </div>
    )
}
export default Puzzle
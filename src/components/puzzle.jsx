import { useEffect, useState } from "react";
import image from "../assets/PuzzleImages/image.jfif"
import { splitImage } from "../common/helpers"
const Puzzle = ()=>{
    const [images,setImages] = useState([])
    useEffect(()=>{
        const getImages = async ()=>{
            const imgs = await splitImage(image,3,3)
            setImages(imgs)
        }
        getImages();
    },[])
    return(
        <div className="flex flex-col">
            <img src={image} alt="" />
            {images.map((img)=>{
                return <img className="border rounded-lg w-[10rem]" src={img.image} alt="" />
            })}
        </div>
    )
}
export default Puzzle
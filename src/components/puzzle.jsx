import { useEffect, useReducer, useRef, useState } from "react";
import image from "../assets/PuzzleImages/image.jfif"
import whiteImage from "../assets/PuzzleImages/whitImage.jpg"
import { splitImage } from "../common/helpers"
const Puzzle = ()=>{

    const [rows,setRows] = useState(3);
    const [cols,setCols] = useState(3);

    const handleGamePlay = (e)=>{
        e.preventDefault();
        switch(e.key){
            case "ArrowDown":
            case "s":
                moveDown();
                break;
            case "ArrowUp":
            case "w":
                moveUp();
                break;
            case "ArrowLeft":
            case "a":
                moveLeft();
                break;
            case "ArrowRight":
            case "d":
                moveRight();
                break;
        }
    }

    const [images,setImages] = useState([])
    const moveUp = ()=>{
      const newGrid = [...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.row==newGrid.length-1) return
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow+1][currCol].image,id:newGrid[currRow+1][currCol].id}
      newGrid[currRow+1][currCol] = {...newGrid[currRow+1][currCol],image:temp.image,id:temp.id}
      setImages(newGrid)
    }
    const moveDown = ()=>{
      const newGrid = [...images]
      const voidImage = findVoidImage(newGrid);
      if(voidImage.row == 0) return;
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol]
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow-1][currCol].image,id:newGrid[currRow-1][currCol].id};
      newGrid[currRow-1][currCol] = {...newGrid[currRow-1][currCol],image:temp.image,id:temp.id};
      setImages(newGrid)
    }
    const moveLeft = ()=>{
      const newGrid = [...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.col==newGrid[0].length-1) return
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow][currCol+1].image,id:newGrid[currRow][currCol+1].id}
      newGrid[currRow][currCol+1] = {...newGrid[currRow][currCol+1],image:temp.image,id:temp.id}
      setImages(newGrid)
    }
    const moveRight = ()=>{
      const newGrid = [...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.col==0) return
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow][currCol-1].image,id:newGrid[currRow][currCol-1].id}
      newGrid[currRow][currCol-1] = {...newGrid[currRow][currCol-1],image:temp.image,id:temp.id}
      setImages(newGrid)
    }

    const findVoidImage = (newGrid)=>{
        console.log(newGrid)
        for (let imageArray of newGrid){
            for(let img of imageArray){
                if (img.image == ""){
                    return img
                }
            }
        }
    }

    const suffelImages = (imagesArr)=>{
      const imagesArray = imagesArr.map((img)=>({...img}));
      const newImagesArray = imagesArr.map((img)=>({...img}));
      for(let i = 0;i<newImagesArray.length-1;i++){
         const randomImageIndex = Math.floor(Math.random()*(imagesArray.length-1))
         const randomImage = imagesArray[randomImageIndex];
         newImagesArray[i].image = randomImage.image;
         newImagesArray[i].id = randomImage.id;
         imagesArray.splice(randomImageIndex,1);
      }
      return newImagesArray;
    }

    const checkAnswer = (current)=>{
       for(let i = 0;i<current.length;i++){
        for (let j = 0;j<current[0].length;j++){
            if(current?.[i][j]?.id!=`${i}-${j}`){
                return false;
            }
        }
       }
       return true;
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
            const suffeledImages = suffelImages(finalImages);
            const grid = []
            for (let r = 0;r<rows;r++){
                const ImageRow = []
                for(let c = 0;c<cols;c++){
                    const imageAtPos = suffeledImages.find((img)=>img.row == r && img.col == c);
                    ImageRow.push(imageAtPos);
                }
                grid.push(ImageRow)
            }
            setImages(grid)
        }
        getImages();
    },[rows,cols])

    useEffect(()=>{
     window.addEventListener("keydown",handleGamePlay)
     const result =  checkAnswer(images);
     if(result) alert("you win")
     return ()=>{
        window.removeEventListener("keydown",handleGamePlay)
     }  
    },[images])

    return(
        <div className="w-[100%] h-[100%] flex justify-center items-center">
            <div className="w-[40rem] h-[40rem] flex flex-col">
            {
                images.map((imgRow,idx)=>{
                    return (
                        <div key={idx} className={`flex`} style={{width:"100%",height:`${100/rows}%`}}>
                            {
                                imgRow.map((img,i)=>{
                                    return(
                                        <div key={i} className={`bg-[length:100%_100%] bg-no-repeat bg-center`} style={{height:"100%",width:`${100/cols}%`,backgroundImage:`URL(${img.image})`}}>
                                            {`${img.id}`}
                                            {/* <img key={i} className={`border`} src={img.image||whiteImage} style={{height:"100%",width:"100%"}} /> */}
                                        </div>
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
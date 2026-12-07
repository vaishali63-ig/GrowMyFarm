import { useEffect, useReducer, useRef, useState } from "react";
import image from "../assets/PuzzleImages/image.jfif"
import whiteImage from "../assets/PuzzleImages/whitImage.jpg"
import { splitImage } from "../common/helpers"
import { useNavigate, useSearchParams } from "react-router";
import { Levels } from "../common/staticData";
import PopUp from "./Popup";
const Puzzle = ()=>{

    const [query] = useSearchParams();
    const levelData = Levels.filter((l)=>l.id==query.get("level"))?.[0];


    const [rows,setRows] = useState(levelData?.Rows||3);
    const [cols,setCols] = useState(levelData?.Cols||3);

    const [showPopUp,setShowPopup] = useState(false);
    const [popUpData,setPopUpData] = useState({
        h1:"",
        h2:"",
        b1:"",
        b2:"",
        f1:()=>{},
        f2:()=>{}
    })

    const navigate = useNavigate();

    const handleEscape = ()=>{
        const level = Number(query.get("level"))
        setPopUpData({
            h1: "Are You Sure!",
            h2: "You Want to end the game",
            b1: "Cancel",
            b2: "Go to home",
            f1: ()=>{setShowPopup(false)},
            f2: ()=>{navigate(`/`)}
        })
        setShowPopup(true);
    }

    const handleGamePlay = (e)=>{
        e.preventDefault();
        if(e.key=="Escape"){
            handleEscape();
        } else{
          performMove(e.key);
        }
    }

    const performMove = (key,inputGrid=null)=>{
            switch(key){
            case "ArrowDown":
            case "s":
               return moveDown(inputGrid);
            case "ArrowUp":
            case "w":
               return moveUp(inputGrid);
            case "ArrowLeft":
            case "a":
               return moveLeft(inputGrid);
            case "ArrowRight":
            case "d":
               return moveRight(inputGrid);
        }
    }

    const [images,setImages] = useState([])
    const moveUp = (inputGrid)=>{
      const newGrid = inputGrid?[...inputGrid]:[...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.row==newGrid.length-1) return inputGrid
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow+1][currCol].image,id:newGrid[currRow+1][currCol].id}
      newGrid[currRow+1][currCol] = {...newGrid[currRow+1][currCol],image:temp.image,id:temp.id}
      setImages(newGrid)
      return newGrid;
    }
    const moveDown = (inputGrid)=>{
      const newGrid = inputGrid?[...inputGrid]:[...images]
      const voidImage = findVoidImage(newGrid);
      if(voidImage.row == 0) return inputGrid;
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol]
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow-1][currCol].image,id:newGrid[currRow-1][currCol].id};
      newGrid[currRow-1][currCol] = {...newGrid[currRow-1][currCol],image:temp.image,id:temp.id};
      setImages(newGrid)
      return newGrid;
    }
    const moveLeft = (inputGrid)=>{
      const newGrid = inputGrid?[...inputGrid]:[...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.col==newGrid[0].length-1) return inputGrid;
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow][currCol+1].image,id:newGrid[currRow][currCol+1].id}
      newGrid[currRow][currCol+1] = {...newGrid[currRow][currCol+1],image:temp.image,id:temp.id}
      setImages(newGrid)
      return newGrid;
    }
    const moveRight = (inputGrid)=>{
      const newGrid = inputGrid?[...inputGrid]:[...images]
      const voidImage = findVoidImage(newGrid)
      if(voidImage.col==0) return inputGrid
      const currCol = voidImage.col;
      const currRow = voidImage.row;
      const temp = newGrid[currRow][currCol];
      newGrid[currRow][currCol] = {...newGrid[currRow][currCol],image:newGrid[currRow][currCol-1].image,id:newGrid[currRow][currCol-1].id}
      newGrid[currRow][currCol-1] = {...newGrid[currRow][currCol-1],image:temp.image,id:temp.id}
      setImages(newGrid)
      return newGrid
    }

    const findVoidImage = (newGrid)=>{
        for (let imageArray of newGrid){
            for(let img of imageArray){
                if (img.image == ""){
                    return img
                }
            }
        }
    }

    const suffelImages = (imagesArr)=>{
      let newImagesArray = imagesArr.map((iarr)=>([...iarr.map((img)=>({...img}))]))||[];
      const moves = ["w","a","s","d"];
      for (let i=0;i<100*cols*rows;i++){
      const tempImagesArray = newImagesArray.map((iarr)=>([...iarr.map((img)=>({...img}))]));
      newImagesArray = performMove(moves[Math.floor(Math.random()*4)],tempImagesArray)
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
            const imgs = await splitImage(levelData.Image||image,cols,rows)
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
            const suffeledImages = suffelImages(grid);
            setImages(suffeledImages)
        }
        getImages();
    },[rows,cols])

    useEffect(()=>{
     window.addEventListener("keydown",handleGamePlay)
     const result =  checkAnswer(images);
     if(result && images.length!=0){
        const level = Number(query.get("level"))
        setPopUpData({
            h1:"Congratulations!",
            h2: level==Levels.length?"Farm is grawn successfully": `Farm is growing you have completed Level ${level} of ${Levels.length} Levels`,
            b1: level==Levels.length? "Play Again":"Go To Home",
            b2: level==Levels.length? "Go To Home": "Solve Next",
            f1: level==Levels.length? ()=>{navigate(`/play?level=1`);navigate(0)}:()=>{navigate(`/`)},
            f2: level==Levels.length? ()=>{navigate(`/`)}:()=>{navigate(`/`);navigate(`/play?level=${level+1}`); navigate(0)}
        })
        setShowPopup(true);
     }
     return ()=>{
        window.removeEventListener("keydown",handleGamePlay)
     }  
    },[images])

    return(
        <div className="w-[100%] h-[100%] flex justify-center items-center" style={{backgroundImage:`URL(${levelData?.bg||""})`}}>
           {showPopUp&&<PopUp h1={popUpData.h1} h2={popUpData.h2} b1={popUpData.b1} b2={popUpData.b2} f1={popUpData.f1} f2={popUpData.f2}/>}
           {images&&(<div className="w-[35rem] h-[35rem] flex flex-col border-2 shadow-lg">
            {
                images.map((imgRow,idx)=>{
                    return (
                        <div key={idx} className={`flex`} style={{width:"100%",height:`${100/rows}%`}}>
                            {
                                imgRow.map((img,i)=>{
                                    return(
                                        <div key={i} className={`bg-[length:100%_100%] bg-no-repeat bg-center`} style={{height:"100%",width:`${100/cols}%`,backgroundImage:`URL(${img.image||whiteImage})`,}}>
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
            </div>)}
        </div>
    )
}
export default Puzzle
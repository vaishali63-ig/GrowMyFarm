import image from "../assets/PuzzleImages/image.jfif"

export const splitImage = async (imge = image,cols = 2,rows = 2)=>{

    const splitedImages = []

    const img = new Image();
    img.src = imge;

    await img.decode();

    const splitWidth = img.width/cols
    const splitHight = img.height/rows

    for(let row = 0; row<rows;row++){
        for(let col = 0; col<cols;col++){

                const canvas =  document.createElement("canvas")
                const ctx =  canvas.getContext("2d")

                canvas.height = splitHight
                canvas.width = splitWidth

                ctx.drawImage(
                    img,
                    col*splitWidth,
                    row*splitHight,
                    splitWidth,
                    splitHight,
                    0,
                    0,
                    splitWidth,
                    splitHight
                )
                splitedImages.push(
                    {
                        id:`${row}-${col}`,
                        row,
                        col,
                        image: canvas.toDataURL()
                    }
                )
        }
    }
    console.log(splitedImages)
    return splitedImages
}
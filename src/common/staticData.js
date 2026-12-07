import bg1 from "../assets/PuzzleImages/bg-1.jpg"
import bg2 from "../assets/PuzzleImages/bg-2.jpg"
import bg3 from "../assets/PuzzleImages/bg-3.jpg"
import bg4 from "../assets/PuzzleImages/bg-4.jpg"
import bg5 from "../assets/PuzzleImages/bg-5.jpg"
import l1 from "../assets/PuzzleImages/level-1.jpg"
import l2 from "../assets/PuzzleImages/level-2.jpg"
import l3 from "../assets/PuzzleImages/level-3.jpg"
import l4 from "../assets/PuzzleImages/level-4.jpg"
import l5 from "../assets/PuzzleImages/level-5.jpg"

export const HomeOptions = [
    {
        id:"play",
        title:"PLAY",
        path:"/play"
    },
    {
        id:"how-to-play",
        title: "HOW TO PLAY",
        path: "/guide"
    }
]

export const Levels = [
    {
        id:"1",
        title:"LEVEL 1",
        Image:l1,
        Rows:3,
        Cols:3,
        bg:bg1
    },
    {
        id:"2",
        title:"LEVEL 2",
        Image:l2,
        Rows:4,
        Cols:4,
        bg:bg2
    },
        {
        id:"3",
        title:"LEVEL 3",
        Image:l3,
        Rows:5,
        Cols:5,
        bg:bg3
    },
    {
        id:"4",
        title:"LEVEL 4",
        Image:l4,
        Rows:6,
        Cols:6,
        bg:bg4
    },
     {
        id:"5",
        title:"LEVEL 5",
        Image:l5,
        Rows:7,
        Cols:7,
        bg:bg5
    },
]
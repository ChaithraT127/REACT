import { useEffect, useState } from 'react';
import './lights.css';

const duration = {
    red: 4000,
    yellow: 1000,
    green: 3000
}
const Lights = () =>{
    const [activeLight, setActiveLight] = useState("red");

    useEffect(()=>{
        const timer = setTimeout(() => {
            if(activeLight === 'red') setActiveLight("yellow");
            else if(activeLight === 'yellow') setActiveLight("green");
            else if(activeLight === 'green') setActiveLight("red");
        }, duration[activeLight]);

        return ()=>clearTimeout(timer);
    },[activeLight])

    const getColorClass = (color)=>{
        if(activeLight === color){
            if(color === "red") return "red";
            if(color === "yellow") return "yellow";
            if(color === "green") return "green";
        }
        return "bisque";
    }
    return(
        <div className='container'>
            <div className='lights' style={{backgroundColor:getColorClass("red")}}></div>
            <div className='lights' style={{backgroundColor:getColorClass("yellow")}}></div>
            <div className='lights' style={{backgroundColor:getColorClass("green")}}></div>
        </div>
    )
}
export default Lights;
import { useEffect, useState } from "react";

const DURATIONS = {
  green: 3000,
  yellow: 1000,
  red: 4000,
};

export default function TrafficLight() {
  const [activeLight, setActiveLight] = useState("red");

  useEffect(() => {
    let timer;

    function nextLight() {
      if (activeLight === "green") setActiveLight("yellow");
      else if (activeLight === "yellow") setActiveLight("red");
      else if (activeLight === "red") setActiveLight("green");
    }

    timer = setTimeout(nextLight, DURATIONS[activeLight]);

    return () => clearTimeout(timer);
  }, [activeLight]);

  const getColorClass = (light) => {
    if (activeLight === light) {
      if (light === "green") return "bg-green-500";
      if (light === "yellow") return "bg-yellow-400";
      if (light === "red") return "bg-red-500";
    }
    return "bg-gray-500";
  };

  return (
    <div className="flex flex-col justify-center items-center">
    <p className="text-2xl font-bold p-4">TRAFFIC LIGHTS</p>
    <div className="w-[120px] bg-gray-800 p-4 rounded-xl flex flex-col items-center gap-4">
      <div className={`w-[60px] h-[60px] rounded-full ${getColorClass("red")}`}></div>
      <div className={`w-[60px] h-[60px] rounded-full ${getColorClass("yellow")}`}></div>
      <div className={`w-[60px] h-[60px] rounded-full ${getColorClass("green")}`}></div>
    </div>
    </div>
  );
}

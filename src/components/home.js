import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const buttons = [
    { name: "Traffic Lights", path: "/traffic-lights" },
    { name: "Accordion", path: "/accordion" },
    { name: "Redux", path: "/redux" },
    { name: "Button 4", path: "/button4" },
    { name: "Button 5", path: "/button5" },
    { name: "Button 6", path: "/button6" },
    { name: "Button 7", path: "/button7" },
    { name: "Button 8", path: "/button8" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 mt-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => navigate(btn.path)}
            className="bg-gray-500 hover:bg-gray-700 text-white font-semibold my-2 py-3 px-4 rounded-lg shadow-md transition duration-200 flex items-center justify-center"
          >
            {btn.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;

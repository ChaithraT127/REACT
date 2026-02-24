import { useState } from "react";
import { useSelector } from "react-redux";


const AccordionItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 px-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition"
      >
        <span>{title}</span>
        <span
            className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
            }`}
            >
            ▼
        </span>

      </button>

      {isOpen && (
        <div className="px-4 pb-4 text-gray-600">
          {children}
        </div>
      )}
    </div>
  );
};

const Accordion = () => {
const loggedInUser = useSelector((state) => {
    console.log(state,"STATE")
    return state.loggedInUser.name});

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-md rounded-lg overflow-hidden">
      <AccordionItem title="What is React?">
        <p>
          React is a JavaScript library for building user interfaces.
        </p>
      </AccordionItem>

      <AccordionItem title="What is Tailwind CSS?">
        <p>
          Tailwind CSS is a utility-first CSS framework for rapidly building custom designs.
        </p>
      </AccordionItem>

      <AccordionItem title="What is AWS?">
        <p>
          AWS is a cloud computing platform offering infrastructure and services on demand.
        </p>
      </AccordionItem>
      <AccordionItem title="Logged In User">
        <p>
            {loggedInUser}
        </p>
      </AccordionItem>
    </div>
  );
};

export default Accordion;

import './App.css';
import TrafficLight from "./components/traffic-light";
import { Routes, Route } from "react-router-dom";
import Home from './components/home';
import Header from './components/header';
import Accordion from './components/accordion';
import ListOfItems from './components/Redux/listOfItems';
import SelectedUsers from './components/Redux/selectedUsers';

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/traffic-lights" element={<TrafficLight />} />
        <Route path="/accordion" element={<Accordion />} />
        <Route path="/redux" element={<ListOfItems/>} />
        <Route path="/selected-users" element={<SelectedUsers />} />
      </Routes>
    </div>
  );
}

export default App;

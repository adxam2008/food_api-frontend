import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Booking from "./components/Booking"; // 🔥 Yangi qo‘shildi

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/booking" element={<Booking />} /> {/* 🔥 Qo‘shildi */}
    </Routes>
  );
}

export default App;

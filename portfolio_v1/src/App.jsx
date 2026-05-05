import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./Pages/Home/home.page.jsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  let scrollDirection = "down";
  let lastScrollY = 0;
  lenis.on("scroll", ({ scroll }) => {
    scrollDirection = scroll > lastScrollY ? "down" : "up";
    lastScrollY = scroll;
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
} from "./components";
import Services from "./components/sections/Services";
import { useLenis } from "./hooks/useLenis";
import { config } from "./constants/config";

function Portfolio() {
  useLenis();

  return (
    <div className="relative bg-primary overflow-x-hidden">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Works />
        <About />
        <Experience />
        <Tech />
        <Contact />
      </main>
    </div>
  );
}

const App = () => {
  useEffect(() => { document.title = config.html.title; }, []);
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Portfolio />
      </MotionConfig>
    </BrowserRouter>
  );
};

export default App;

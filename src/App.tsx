import { useCallback, useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { About, Contact, Experience, Hero, Navbar, Tech, Works } from "./components";
import Services from "./components/sections/Services";
import EntryScene from "./components/layout/EntryScene";
import { Chapters, goToChapter } from "./components/sections/Hero";
import { useLenis } from "./hooks/useLenis";
import { config } from "./constants/config";

function Portfolio({ chapter, onExplore }: { chapter: string; onExplore: () => void }) {
  useLenis();
  useEffect(() => {
    if (chapter === "hero") { window.scrollTo(0, 0); return; }
    const frame = requestAnimationFrame(() => goToChapter(chapter));
    return () => cancelAnimationFrame(frame);
  }, [chapter]);
  return (
    <div className="cinema-site relative bg-primary overflow-x-hidden">
      <Navbar onExplore={onExplore} />
      <main id="main-content">
        <Hero /><Chapters /><About /><Works /><Tech /><Experience /><Services />
        <div className="cinema-finale">
          <h2>LET'S BUILD<br /><span>WHAT'S NEXT.</span></h2>
          <p>Have an idea, a product that needs fixing, or a release to validate?</p>
          <button type="button" onClick={() => goToChapter("contact")} className="cinema-primary">Start a conversation ↗</button>
        </div>
        <Contact />
      </main>
    </div>
  );
}

const readEntry = () => {
  try { return sessionStorage.getItem("craftfolio-warm-cinema-entry") === "yes"; } catch { return false; }
};
const App = () => {
  const [entered, setEntered] = useState(readEntry);
  const [chapter, setChapter] = useState("hero");
  useEffect(() => { document.title = config.html.title; }, []);
  const chooseChapter = useCallback((id: string) => {
    try { sessionStorage.setItem("craftfolio-warm-cinema-entry", "yes"); } catch { /* optional preference */ }
    setChapter(id);
    setEntered(true);
  }, []);
  const showEntry = useCallback(() => { window.scrollTo(0,0); setEntered(false); }, []);
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        {entered ? <Portfolio chapter={chapter} onExplore={showEntry} /> : <EntryScene onChoose={chooseChapter} />}
      </MotionConfig>
    </BrowserRouter>
  );
};
export default App;

import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import useLenis from "@/hooks/useLenis";
import useReveal from "@/hooks/useReveal";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import Services from "@/components/landing/Services";
import About from "@/components/landing/About";
import Contact from "@/components/landing/Contact";

const Landing = () => {
  useLenis();
  useReveal();

  return (
    <div className="App grain" data-testid="landing-root">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Contact />
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

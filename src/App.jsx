import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Team from "./Team";
import Founder from "./Founder";
import Testimonials from "./Testimonials";
import Contact from "./Contact";
import Footer from "./Footer";
import ProjectDetail from "./ProjectDetail";
import LeafDecoration from "./LeafDecoration";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Team />
      <Founder />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <div className="relative z-0 bg-white">
        <LeafDecoration />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={
            <>
              <Navbar />
              <ProjectDetail />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

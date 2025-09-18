import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AboutSection from "./About/About";
import ContactSection from "./Contact/Contact";
import WhyChooseMe from "./Experience/Choose";
import PortfolioHero from "./Hero/Hero";
import Header, { Footer } from "./Layout";
import ProjectsSection from "./Projects/Projects";
import SkillsSection from "./Skills/Skiils";

function App() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Router>
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <main>
                <PortfolioHero />
                <SkillsSection />
                <ProjectsSection />
                <WhyChooseMe />
                <ContactSection />
              </main>
            }
          />
          {/* Agar tum chaaho toh alag routes bhi bana sakte ho */}
          <Route path="/about" element={<AboutSection />} />
          <Route path="/skills" element={<SkillsSection />} />
          <Route path="/projects" element={<ProjectsSection />} />
          <Route path="/contact" element={<ContactSection />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;

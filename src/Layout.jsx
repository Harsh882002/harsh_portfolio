import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { DiGithub } from "react-icons/di";
import { LiaLinkedin } from "react-icons/lia";
import { BsTwitterX } from "react-icons/bs";

 
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const fullText = "Harsh";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index > fullText.length) {
        index = 0; // Reset loop
        setDisplayedText("");
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About Me", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 backdrop-blur-lg shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between h-16">
        {/* ✨ Animated Typing Effect Brand */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent tracking-[0.2em] drop-shadow-[0_0_25px_rgba(255,255,255,0.9)]"
        >
          {displayedText}
          <span className="animate-pulse text-pink-400">|</span>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-white text-lg font-medium hover:text-cyan-400 transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="block h-0.5 max-w-0 group-hover:max-w-full transition-all duration-300 bg-cyan-400"></span>
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[rgba(0,0,0,0.95)] backdrop-blur-lg py-5">
          <nav className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  scrollToSection(link.id);
                  setIsOpen(false);
                }}
                className="text-white text-xl font-semibold hover:text-cyan-400 transition-colors duration-300"
              >
                {link.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}



 
export function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 text-white py-10 mt-10 shadow-[0_-2px_20px_rgba(79,70,229,0.5)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side - Name */}
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 drop-shadow-[0_0_20px_rgba(79,70,229,0.8)]">
          © {new Date().getFullYear()} Harsh
        </h2>

        {/* Middle - Navigation */}
        <nav className="flex space-x-6">
          <a href="#home" className="hover:text-indigo-400 transition-colors duration-300">Home</a>
          <a href="#about" className="hover:text-indigo-400 transition-colors duration-300">About</a>
          <a href="#skills" className="hover:text-indigo-400 transition-colors duration-300">Skills</a>
          <a href="#projects" className="hover:text-indigo-400 transition-colors duration-300">Projects</a>
          <a href="#contact" className="hover:text-indigo-400 transition-colors duration-300">Contact</a>
        </nav>

        {/* Right Side - Socials */}
        <div className="flex space-x-5">
          <a
            href="mailto:harshpatle491@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-transform transform hover:scale-125"
          >
            <Mail size={22} />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-transform transform hover:scale-125"
          >
            <DiGithub size={22} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-transform transform hover:scale-125"
          >
            <LiaLinkedin size={22} />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-400 transition-transform transform hover:scale-125"
          >
            <BsTwitterX size={22} />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-6 text-center text-sm text-gray-400">
        Made with ❤️ by Harsh | All Rights Reserved
      </div>
    </footer>
  );
}

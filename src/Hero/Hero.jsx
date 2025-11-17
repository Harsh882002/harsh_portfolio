import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { FaMedium } from "react-icons/fa"; // <-- Added Medium icon

export default function PortfolioHero() {
  const [darkMode, setDarkMode] = useState(true);

  const gridRows = 20;
  const gridCols = 20;

  const fullText =
    "I’m Harsh Patle, a Full Stack Developer and Cybersecurity enthusiast specializing in MERN stack, FastAPI, and cloud solutions. I build secure, scalable web applications and apply OWASP best practices to prevent vulnerabilities like SQL Injection and XSS. Passionate about clean code and innovative solutions.";

  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 3); // <-- Faster typing speed
    return () => clearInterval(interval);
  }, []);

  const grid = Array.from({ length: gridRows * gridCols }, (_, i) => {
    return { id: i, row: Math.floor(i / gridCols), col: i % gridCols };
  });

  return (
    <div className={darkMode ? "dark" : ""}>
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-purple-500 via-blue-200 to-green-200 px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-16 overflow-hidden font-sans"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-rows-20 grid-cols-20 gap-0 pointer-events-none">
          {grid.map((cell) => (
            <motion.div
              key={cell.id}
              initial={{ opacity: 0.05 }}
              animate={{ opacity: [0.05, 0.15, 0.05] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                delay: (cell.row + cell.col) * 0.05,
                ease: "easeInOut",
              }}
              className="border border-black/15 w-full h-full"
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-center max-w-5xl w-full gap-8">

          {/* Text Section */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center md:text-left"
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-2 sm:mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500">
              HARSH PATLE
            </h1>

            <p className="text-sm sm:text-md md:text-lg text-gray-800 mb-3 font-medium">
              Full Stack Developer || Cybersecurity Enthusiast || Problem Solver
            </p>

            <p className="max-w-xs sm:max-w-md text-black mb-4 leading-relaxed font-sans text-sm sm:text-base">
              {displayedText}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                |
              </motion.span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="mailto:harshpatle491@gmail.com?subject=Hiring Inquiry&body=Hi Harsh, I would like to discuss a job opportunity with you."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 sm:px-5 sm:py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg shadow-md transition-transform hover:scale-105"
              >
                Hire Me
              </a>

              <a
                href="https://drive.google.com/file/d/1N_8IhKigQ_AgjAi2OP5SGVRwl_iOU_SU/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 sm:px-5 sm:py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg shadow-md transition-transform hover:scale-105"
              >
                See Resume
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-5 mt-4 justify-center md:justify-start text-black">
              <a href="https://github.com/Harsh882002" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 hover:scale-110 transition-transform">
                <Github size={24} />
              </a>

              <a href="https://www.linkedin.com/in/harsh-patle-0ab840222/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:scale-110 transition-transform">
                <Linkedin size={24} />
              </a>

              <a href="https://medium.com/@harshpatle491" target="_blank" rel="noopener noreferrer" className="hover:text-green-700 hover:scale-110 transition-transform">
                <FaMedium size={24} />
              </a>

              <a href="https://twitter.com/your_handle" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 hover:scale-110 transition-transform">
                <Twitter size={24} />
              </a>

              <a href="mailto:harshpatle491@gmail.com" className="hover:text-yellow-500 hover:scale-110 transition-transform">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ x: 40, y: -10, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-48 sm:w-64 md:w-72 h-48 sm:h-64 md:h-72 bg-white p-1 rounded-full shadow-xl overflow-hidden"
          >
            <img
              src="/image.png"
              alt="Harsh Patle"
              className="w-full h-full object-cover rounded-full border-4 border-white"
            />
          </motion.div>

        </div>
      </section>
    </div>
  );
}

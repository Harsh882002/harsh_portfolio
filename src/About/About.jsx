import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Mail } from "lucide-react";

export default function AboutSection() {
  const [darkMode, setDarkMode] = useState(true);

  const gridRows = 20;
  const gridCols = 20;

  const grid = Array.from({ length: gridRows * gridCols }, (_, i) => {
    const row = Math.floor(i / gridCols);
    const col = i % gridCols;
    return { id: i, row, col };
  });

  const fullText =
    "🚀 I'm Harsh Hemraj Patle, a Full Stack Developer at Zazpi Tech Pvt. Ltd., passionate about building powerful digital experiences using HTML, CSS, JavaScript, ReactJS, ExpressJS, and SQL. 🔐 I specialize in Cybersecurity & Penetration Testing applying OWASP best practices to secure applications against SQL Injection and XSS attacks. 💡 I mentor aspiring developers and love transforming complex problems into elegant solutions. ⚡ Let’s collaborate and innovate together!";

  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 15);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={darkMode ? "dark" : ""}>
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-pink-200 via-blue-200 to-green-200 px-8 py-20 overflow-hidden font-sans">

        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-rows-20 grid-cols-20 gap-0">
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

        {/* Dark Mode Toggle */}
        <button
          className="absolute top-6 right-6 bg-white dark:bg-gray-800 text-black dark:text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>

        {/* Section Title */}
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold text-black mb-12 text-center"
        >
          About Me
        </motion.h2>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-3xl text-center px-6"
        >
          <p className="text-lg text-black font-mono leading-relaxed mb-8">
            {displayedText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            >
              |
            </motion.span>
          </p>

          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg text-lg font-medium transition-transform hover:scale-105"
          >
            <Mail size={20} className="mr-3" /> Get In Touch
          </a>
        </motion.div>

      </section>
    </div>
  );
}

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactSection() {
  const gridRows = 20;
  const gridCols = 20;
  const [grid, setGrid] = useState([]);

  useEffect(() => {
    const cells = Array.from({ length: gridRows * gridCols }, (_, i) => {
      const row = Math.floor(i / gridCols);
      const col = i % gridCols;
      return { id: i, row, col };
    });
    setGrid(cells);
  }, []);

  const contactMethods = [
    {
      id: "email",
      icon: <Mail size={32} />,
      iconColor: "text-indigo-900",
      title: "Email",
      contact: "harshpatle491@gmail.com",
      link: "mailto:harshpatle491@gmail.com"
    },
    {
      id: "linkedin",
      icon: <FaLinkedin size={32} />,
      iconColor: "text-blue-900",
      title: "LinkedIn",
      contact: "Please Click me",
      link: "https://www.linkedin.com/in/harsh-patle-0ab840222/"
    },
    {
      id: "github",
      icon: <FaGithub size={32} />,
      iconColor: "text-black ",
      title: "GitHub",
      contact: "Please Click me",
      link: "https://github.com/Harsh882002"
    }
  ];

  return (
    <section id="contact" className="relative min-h-screen px-4 sm:px-8 py-12 sm:py-16 font-sans bg-gradient-to-tr from-purple-500 via-blue-200 to-green-200 overflow-hidden">

      {/* Animated Grid Background */}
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

      <div className="relative max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-black mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="text-lg text-black/80 mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Ready to collaborate on secure, robust applications? Let's connect and discuss how I can contribute to your team.
        </motion.p>

        {/* Grid Layout for Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.id}
              href={method.link}
              target={method.link.startsWith("http") ? "_blank" : "_self"}
              rel={method.link.startsWith("http") ? "noopener noreferrer" : undefined}
              className="bg-white/90 text-black backdrop-blur-sm rounded-xl p-8 shadow-2xl border border-gray-500 flex flex-col items-center hover:scale-105 transition-transform cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <motion.div
                className={`${method.iconColor} mb-4`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {method.icon}
              </motion.div>
              <h3 className="text-black text-xl font-semibold mb-2">{method.title}</h3>
              <p className="text-black/80 break-all">{method.contact}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaTasks, FaServer, FaUsers, FaRocket, FaShieldAlt, FaLightbulb } from "react-icons/fa";

export default function WhyChooseMe() {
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

  const reasons = [
    {
      icon: <FaShieldAlt size={48} className="text-blue-500 mx-auto" />,
      title: "1.5 Years Professional Experience",
      description:
        "Proven track record in full-stack development with real-world project experience.",
    },
    {
      icon: <FaServer size={48} className="text-green-500 mx-auto" />,
      title: "Practical Security Knowledge",
      description:
        "Hands-on experience with OWASP, Burp Suite, Kali Linux, and vulnerability assessment.",
    },
    {
      icon: <FaLightbulb size={48} className="text-purple-500 mx-auto" />,
      title: "Self-Driven & Proactive",
      description:
        "Constantly learning new technologies and staying updated with latest security trends.",
    },
    {
      icon: <FaShieldAlt size={48} className="text-blue-500 mx-auto" />,
      title: "Passionate About Security",
      description:
        "Dedicated to combining development expertise with security best practices.",
    },
    {
      icon: <FaTasks size={48} className="text-indigo-500 mx-auto" />,
      title: "Performance Optimization Focus",
      description:
        "Expertise in improving frontend and backend performance for faster, scalable applications.",
    },
    {
      icon: <FaRocket size={48} className="text-pink-500 mx-auto" />,
      title: "CI/CD Automation Experience",
      description:
        "Hands-on with setting up automated build, test, and deployment pipelines using GitHub Actions, Jenkins, etc.",
    },
  ];

  return (
    <section id="about" className="relative min-h-screen bg-gradient-to-tr from-purple-500 via-blue-200 to-green-200 px-4 sm:px-8 py-12 sm:py-16 overflow-hidden font-sans">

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

      <div className="relative max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-black mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why Choose Me?
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-15">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="rounded-xl shadow-lg p-5 bg-white/50 backdrop-blur-sm border border-gray-300 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
            >
              <div className="mb-4">
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-purple-900">{reason.title}</h3>
              <p className="text-black">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

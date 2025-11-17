import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code, Shield, GraduationCap, Network } from "lucide-react";
import {
  FaGithub,
  FaFilePdf,
  FaTrophy,
  FaBlog,
  FaPaintBrush,
  FaServer,
  FaCogs,
  FaBug,
  FaFileAlt,
  FaLightbulb,
  FaList,
  FaKey,
  FaSearch,
  FaDesktop,
  FaMicrochip,
  FaClipboardList,
  FaLink
} from "react-icons/fa";

export default function ProjectsSection() {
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

  const projects = [
    {
      id: "chat-application",
      icon: <Code size={32} />,
      iconColor: "text-indigo-500",
      title: "Chat Application in MERN STACK",
      description:
        "A MERN chat app uses React frontend, Node.js + Express backend with Socket.IO and MongoDB for real-time messaging and auth.",
      features: [
        { icon: <FaPaintBrush />, text: "Frontend: React.js, Redux" },
        { icon: <FaServer />, text: "Backend: Node.js, Express.js" },
        { icon: <FaServer />, text: "Database: MongoDB" },
        { icon: <FaCogs />, text: "User Auth, Data Management, REST API" }
      ],
      link: [
        { icon: <FaGithub />, text: "GitHub", url: "https://github.com/Harsh882002/Chat-Application" },
        { icon: <FaLink />, text: "Live Demo", url: "https://chatkare.onrender.com" }
      ]
    },
    {
      id: "vulnerability-assessment",
      icon: <Shield size={32} />,
      iconColor: "text-red-500",
      title: "Web App Vulnerability Assessment",
      description:
        "Comprehensive assessment of DVWA for SQLi, XSS, CSRF vulnerabilities with detailed remediation report.",
      features: [
        { icon: <FaBug />, text: "SQL Injection, XSS, CSRF Found" },
        { icon: <FaFileAlt />, text: "Proof-of-Concept Reports" },
        { icon: <FaLightbulb />, text: "Security Recommendations" }
      ],
      link: {
        icon: <FaFilePdf />,
        text: "View Report",
        url: "https://drive.google.com/file/d/1PUtDIbujgIS9W24PQa6flI7Wi2lTo9NS/view?usp=drive_link"
      }
    },

    {
      id: "Quiz App",
      icon: <Code size={32} />,
      iconColor: "text-indigo-500",
      title: "KitsQuiz App",
      description:
        "A Quiz app uses React frontend, Node.js + Express backend with Socket.IO and Mysql for real-time Quiz and auth.",
      features: [
        { icon: <FaPaintBrush />, text: "Frontend: React.js, Redux" },
        { icon: <FaServer />, text: "Backend: Node.js, Express.js" },
        { icon: <FaServer />, text: "Database: Mysql, Redis" },
        { icon: <FaCogs />, text: "User Auth, Data Management, REST API" }
      ],
      link: [
        { icon: <FaGithub />, text: "GitHub", url: "https://github.com/Harsh882002/kitsquiz" },
        { icon: <FaLink />, text: "Live Demo", url: "https://kitsquiz.onrender.com" }
      ]
    },
    {
      id: "tryhackme",
      icon: <GraduationCap size={32} />,
      iconColor: "text-green-500",
      title: "TryHackMe Web App Pentesting",
      description:
        "Practical hands-on labs on web application pen-testing & security assessment techniques.",
      features: [
        { icon: <FaList />, text: "OWASP Top 10 Focus" },
        { icon: <FaKey />, text: "Auth Bypass Techniques" },
        { icon: <FaSearch />, text: "Burp Suite Scanning" }
      ],
      link: { icon: <FaTrophy />, text: "TryHackMe Profile", url: "https://tryhackme.com/p/techie88" }
    },
    {
      id: "review App",
      icon: <Code size={32} />,
      iconColor: "text-indigo-500",
      title: "KitsReview",
      description:
        "A Quiz app uses React frontend, Firebase as a backend and FireStore for real-time reviews and auth.",
      features: [
        { icon: <FaPaintBrush />, text: "Frontend: React.js, Redux" },
        { icon: <FaServer />, text: "Backend: Firebase" },
        { icon: <FaServer />, text: "Database: FireStore" },
        { icon: <FaCogs />, text: "User Auth, Data Management, REST API" }
      ],
      link: [
        { icon: <FaGithub />, text: "GitHub", url: "http://github.com/Harsh882002/kitsreviews" },
        { icon: <FaLink />, text: "Live Demo", url: "https://kitsreview-9fdad.web.app" }
      ]
    },
    {
      id: "vapt-lab",
      icon: <Network size={32} />,
      iconColor: "text-purple-500",
      title: "Personal VAPT Lab",
      description:
        "Built a lab using Metasploitable + Kali Linux to practice vulnerability assessment & penetration testing.",
      features: [
        { icon: <FaDesktop />, text: "Lab: Metasploitable + Kali Linux" },
        { icon: <FaMicrochip />, text: "Network & App Vulnerability Scans" },
        { icon: <FaClipboardList />, text: "Detailed PoC Reports" }
      ],
      link: { icon: <FaBlog />, text: "Blog Post", url: "https://medium.com/@harshpatle491" }
    },
    {
      id: "SVMS",
      icon: <Code size={32} />,
      iconColor: "text-indigo-500",
      title: "SVMS Washim",
      description:
        "A app uses React frontend, FastApi as a backend and DynamoDB as Database for real-time data and auth.",
      features: [
        { icon: <FaPaintBrush />, text: "Frontend: React.js, Redux" },
        { icon: <FaServer />, text: "Backend: FastApi" },
        { icon: <FaServer />, text: "Database: DynamoDB" },
        { icon: <FaCogs />, text: "User Auth, Data Management, REST API" }
      ],
      link: [
        { icon: <FaGithub />, text: "GitHub", url: "http://github.com/Harsh882002/kitsreviews" },
        { icon: <FaLink />, text: "Ongoing Project" }
      ]
    },
    {
      id: "medium-writups",
      icon: <GraduationCap size={32} />,
      iconColor: "text-green-500",
      title: "Medium Cybersecurity Writeups",
      description:
        "Detailed cybersecurity articles, walkthroughs, and penetration testing writeups published on Medium.",
      features: [
        { icon: <FaList />, text: "Web App Security Concepts" },
        { icon: <FaKey />, text: "Practical Pentesting Walkthroughs" },
        { icon: <FaSearch />, text: "Real-World Vulnerability Analysis" }
      ],
      link: [
        { icon: <FaBlog />, text: "View Medium Profile", url: "https://medium.com/@harshpatle491" }
      ]
    },

  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen bg-gradient-to-tr from-purple-500 via-blue-200 to-green-200 px-4 sm:px-8 py-12 sm:py-16 overflow-hidden font-sans"
    >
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
              ease: "easeInOut"
            }}
            className="border border-black/15 w-full h-full"
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-black"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Projects & Achievements
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -5, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
              className="rounded-xl shadow-xl p-8 border border-gray-500 bg-white/40 backdrop-blur-sm cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className={`${project.iconColor} mr-4`}>{project.icon}</div>
                <h3 className="text-purple-900 text-xl font-semibold">{project.title}</h3>
              </div>

              {/* Description */}
              <motion.p
                className="text-black mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
              >
                {project.description}
              </motion.p>

              {/* Features */}
              <motion.ul
                className="space-y-2 mb-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
              >
                {project.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="flex items-center text-black"
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                  >
                    <span className="mr-2 text-indigo-500">{feature.icon}</span>
                    {feature.text}
                  </motion.li>
                ))}
              </motion.ul>

              {/* Links */}
              <motion.div
                className="flex space-x-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
              >
                {Array.isArray(project.link) ? (
                  project.link.map((linkItem, j) => (
                    <motion.a
                      key={j}
                      href={linkItem.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-black hover:text-indigo-800 font-medium"
                      variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                    >
                      <span className="mr-2">{linkItem.icon}</span>
                      {linkItem.text}
                    </motion.a>
                  ))
                ) : (
                  <motion.a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                    variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  >
                    <span className="mr-2">{project.link.icon}</span>
                    {project.link.text}
                  </motion.a>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

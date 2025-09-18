import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code, Shield, Bug, GitBranch, List, Terminal, Cloud } from "lucide-react";

export default function SkillsSection() {
  const gridRows = 20;
  const gridCols = 20;

  const grid = Array.from({ length: gridRows * gridCols }, (_, i) => {
    const row = Math.floor(i / gridCols);
    const col = i % gridCols;
    return { id: i, row, col };
  });

  const developmentSkills = {
    languages: ["JavaScript", "Python", "HTML", "CSS"],
    frameworks: ["Express.js", "FastApi"],
    libraries: ["React.js", "React Redux"],
    databases: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "AWS DynamoDB"],
    versionControl: ["Git", "GitHub"]
  };

  const securitySkills = {
    tools: ["Kali Linux", "Burp Suite", "OWASP ZAP", "Metasploit", "Nmap", "Wireshark", "SQLMap", "John the Ripper", "Hydra", "Nessus"],
    specializations: [
      { icon: <Bug size={20} className="text-accent mr-2" />, text: "Vulnerability Assessment (Web + Network)" },
      { icon: <GitBranch size={20} className="text-accent mr-2" />, text: "Penetration Testing" },
      { icon: <List size={20} className="text-accent mr-2" />, text: "OWASP Top 10 Knowledge" },
      { icon: <Terminal size={20} className="text-accent mr-2" />, text: "Monitoring & Detection" },
      { icon: <Terminal size={20} className="text-accent mr-2" />, text: "Incident Response" },
      { icon: <Cloud size={20} className="text-accent mr-2" />, text: "Cloud Basics: AWS (EC2, S3)" }
    ]
  };

  return (
    <section
      id="skills"
      className="relative py-20 bg-gradient-to-tr from-purple-500 via-blue-200 to-green-200 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans"
    >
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

      {/* Content Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl text-black md:text-4xl font-bold mb-4" data-testid="skills-title">
            Skills
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto" data-testid="skills-description">
            A comprehensive skill set spanning full-stack development and cybersecurity
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Development Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-black bg-white/20 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-300"
            data-testid="card-development-skills"
          >
            <div className="flex items-center mb-6">
              <Code className="text-3xl text-primary mr-4" size={32} />
              <h3 className="text-2xl font-bold">Development Skills</h3>
            </div>

            <div className="space-y-6">
              {Object.entries(developmentSkills).map(([category, items]) => (
                <div key={category}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold capitalize">{category}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.1 }}
                        className="bg-blue-500 text-white font-bold px-3 py-1 rounded-full text-sm"
                        data-testid={`skill-${category}-${skill.toLowerCase().replace(/\s/g, '-').replace('.', '')}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cybersecurity Skills Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="bg-white/20 text-black backdrop-blur-sm rounded-xl p-8 shadow-lg border border-gray-300"
            data-testid="card-cybersecurity-skills"
          >
            <div className="flex items-center mb-6">
              <Shield className="text-3xl text-accent mr-4" size={32} />
              <h3 className="text-2xl font-bold">Cybersecurity Skills</h3>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Security Tools</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {securitySkills.tools.map((tool) => (
                    <motion.span
                      key={tool}
                      whileHover={{ scale: 1.1 }}
                      className="bg-red-50 px-3 py-1 rounded-full text-sm dark:bg-red-900/20 dark:text-red-900"
                      data-testid={`skill-security-tool-${tool.toLowerCase().replace(/\s/g, '-')}`}
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Specializations</span>
                </div>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.2
                      }
                    }
                  }}
                >
                  {securitySkills.specializations.map((spec, index) => (
                    <motion.div
                      key={index}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0 }
                      }}
                      className="flex items-center"
                      data-testid={`skill-specialization-${index}`}
                    >
                      {spec.icon}
                      <span>{spec.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

import {
  FaReact,
  FaNodeJs,
  FaJsSquare,
  FaJava,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";
import { SiTailwindcss, SiPhp, SiMysql } from "react-icons/si";
import { FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Skills() {
  const webSkills = [
    { name: "React", icon: <FaReact className="text-[#61DBFB]" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-[#68A063]" /> },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-[#38B2AC]" />,
    },
    { name: "JavaScript", icon: <FaJsSquare className="text-[#F7DF1E]" /> },
    { name: "PHP", icon: <SiPhp className="text-[#777BB3]" /> },
    { name: "Java", icon: <FaJava className="text-[#f89820]" /> },
    { name: "MySQL", icon: <SiMysql className="text-[#00618A]" /> },
    { name: "Git", icon: <FaGitAlt className="text-[#F1502F]" /> },
    { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
  ];

  const dataSkills = [
    { name: "Python", icon: <FaPython className="text-[#3776AB]" /> },
    { name: "Pandas", icon: <FaBrain className="text-[#150458]" />, desc: "Análisis y manipulación de datos" },
    { name: "NumPy", icon: <FaBrain className="text-[#013243]" />, desc: "Cálculo numérico y matrices" },
    { name: "Scikit-learn", icon: <FaBrain className="text-[#F7931E]" />, desc: "Modelos de machine learning" },
    { name: "Keras", icon: <FaBrain className="text-[#D00000]" />, desc: "Framework de deep learning" },
    { name: "TensorFlow", icon: <FaBrain className="text-[#FF6F00]" />, desc: "Framework de IA avanzada" },
  
  ];

 const SkillItem = ({ skill }) => {
    const [show, setShow] = useState(false);
    return (
      <motion.div
        className="relative flex flex-col items-center gap-2 text-text-muted hover:text-primary transition-colors cursor-pointer"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
      >
        <div className="text-5xl">{skill.icon}</div>
        <span className="text-sm">{skill.name}</span>

        {/* Tooltip animado */}
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: -20 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute bottom-full mb-2 px-3 py-1 rounded bg-black text-white text-xs whitespace-nowrap shadow-lg z-50"
          >
            {skill.desc}
          </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-surface text-text">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Habilidades Técnicas
        </motion.h2>

        {/* Desarrollo Web */}
        <motion.div className="mb-16">
          <h3 className="text-xl font-semibold text-secondary mb-6 text-center">Desarrollo Web</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-items-center">
            {webSkills.map((skill, index) => (
              <SkillItem key={index} skill={{ ...skill, desc: skill.name }} />
            ))}
          </div>
        </motion.div>

        {/* IA & Big Data */}
        <motion.div>
          <h3 className="text-xl font-semibold text-secondary mb-6 text-center">IA & Big Data</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-items-center">
            {dataSkills.map((skill, index) => (
              <SkillItem key={index} skill={skill} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

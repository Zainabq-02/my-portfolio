import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React", "Python", "C++", "Figma",
    "MS Word", "MS PowerPoint", "MS Excel", "WordPress",
    "Arduino IDE", "VS Code", "Cisco Packet Tracer"
  ];

  return (
    <section className="skills" id="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

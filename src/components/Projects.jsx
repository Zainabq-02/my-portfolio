import React from "react";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Responsive Portfolio Website",
      description: "A personal portfolio showcasing my work and skills.",
    },
    {
      title: "E-commerce Product Page",
      description: "Interactive product page built with React and styled-components.",
    },
    {
      title: "Smart ATM Wireframe Prototype",
      description: "User-friendly ATM interface designed in Figma.",
    },
    {
      title: "LocalStorage Note App",
      description: "A note-taking app built with HTML, CSS, and JavaScript that stores notes locally in the browser.",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

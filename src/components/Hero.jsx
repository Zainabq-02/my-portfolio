import React from "react";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Hi, I’m Zainab </h1>
        <p>A passionate Software Engineering student and Frontend Developer.</p>
        <a href="#projects" className="btn">View My Work</a>
      </motion.div>
    </section>
  );
}

export default Hero;



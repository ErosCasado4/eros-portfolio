import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
      <motion.footer
        className="p-8 bg-surface text-text text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p>
          Conéctate conmigo:
          <a
            href="https://www.linkedin.com/in/eros-casado-lozano/"
            className="text-primary hover:text-primary-light ml-2"
          >
            LinkedIn
          </a>{" "}
          |
          <a
            href="https://github.com/ErosCasado4"
            className="text-primary hover:text-primary-light ml-2"
          >
            GitHub
          </a>
        </p>
      </motion.footer>
  )}
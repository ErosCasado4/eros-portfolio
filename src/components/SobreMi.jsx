import { motion } from "framer-motion";

export default function SobreMi() {
  return (
      <motion.section
        className="p-12 flex flex-col items-center text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-heading text-4xl mb-6">Sobre mí</h2>
        <p className="max-w-2xl text-text-muted text-lg">
          Soy un desarrollador fullstack con experiencia en React, PHP, Python y Java. También poseo conocimientos prácticos en
          Machine Learning, Redes Neuronales y Big Data. Mi idea es sencilla; me gusta crear aplicaciones modernas y limpias, con
          buen diseño y usabilidad. Me apasiona aprender nuevas tecnologías y
          mejorar mis habilidades constantemente.
        </p>
      </motion.section>
  )
}
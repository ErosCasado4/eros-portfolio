import { motion } from "framer-motion";
import Eros from "../assets/eros-casado.jpg";

export default function Header() {
  return (
    <motion.header
      className="bg-gradient-hero text-bg p-12 flex flex-col md:flex-row md:justify-between items-center md:items-start gap-8"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
        <div className="flex-1 text-center md:text-left">
      <motion.h1 
      className="font-heading text-6xl mb-4"
      initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
        Hola, soy Eros Casado Lozano
        </motion.h1>
      <motion.p className="text-text-muted text-lg max-w-xl mb-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}>
        Soy desarrollador web fullstack con conocimientos en IA y Big Data, actualmente creando proyectos modernos y
        minimalistas.
      </motion.p>
      <motion.a
        href="https://mail.google.com/mail/?view=cm&to=eroscasadolozano@gmail.com"
        target="_blank"
        className="bg-primary text-bg px-6 py-3 rounded-lg font-semibold shadow-lg inline-block"
        whileHover={{
          scale: 1.05,
          backgroundColor: "#fbbf24",
          boxShadow: "0 10px 20px rgba(245,158,11,0.5)",
        }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
      >
        Contactar
      </motion.a>
      </div>

       <motion.div
        className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <img
          src={Eros}
          alt="Foto de Eros Casado"
          className="w-48 h-48 rounded-full border-4 border-primary shadow-lg object-cover"
        />
      </motion.div>
    </motion.header>
  );
}

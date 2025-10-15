import { Helmet } from "react-helmet";
import Header from "./components/Header";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="font-sans bg-bg text-text scroll-smooth">
      {/* Header / Inicio */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <Helmet>
          <title>Eros Casado Lozano - Portfolio Web</title>
          <meta
            name="description"
            content="Bienvenido al portfolio de Eros Casado, desarrollador web fullstack e interesado en IA & Big Data. Proyectos, habilidades y contacto."
          />
          <meta property="og:title" content="Eros Casado Lozano - Portfolio Web" />
          <meta property="og:description" content="Bienvenido al portfolio de Eros Casado, desarrollador web fullstack e interesado en IA & Big Data." />
          <meta property="og:image" content="/og-image.JPG" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://tu-portfolio.com" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Eros Casado Lozano - Portfolio Web" />
          <meta name="twitter:description" content="Bienvenido al portfolio de Eros Casado, desarrollador web fullstack e interesado en IA & Big Data." />
          <meta name="twitter:image" content="/og-image.png" />
        </Helmet>
        <Header />
      </motion.div>

      {/* Skills */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <Helmet>
          <title>Eros Casado - Habilidades y Tecnologías</title>
          <meta
            name="description"
            content="Descubre las habilidades técnicas de Eros Casado: frontend, backend, IA & Big Data y tecnologías utilizadas en sus proyectos."
          />
          <meta property="og:title" content="Eros Casado - Skills" />
          <meta property="og:description" content="Descubre las habilidades técnicas de Eros Casado: frontend, backend, IA & Big Data." />
          <meta property="og:image" content="/og-image.JPG" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://tu-portfolio.com#skills" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Eros Casado - Skills" />
          <meta name="twitter:description" content="Descubre las habilidades técnicas de Eros Casado: frontend, backend, IA & Big Data." />
          <meta name="twitter:image" content="/og-image.JPG" />
        </Helmet>
        <Skills />
      </motion.div>

      {/* Projects */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <Helmet>
          <title>Eros Casado - Proyectos Destacados</title>
          <meta
            name="description"
            content="Explora los proyectos de Eros Casado, desde desarrollo web fullstack hasta trabajos relacionados con IA & Big Data."
          />
          <meta property="og:title" content="Eros Casado - Proyectos" />
          <meta property="og:description" content="Explora los proyectos de Eros Casado, desde desarrollo web fullstack hasta trabajos de IA & Big Data." />
          <meta property="og:image" content="/og-image.JPG" />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://tu-portfolio.com#projects" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Eros Casado - Proyectos" />
          <meta name="twitter:description" content="Explora los proyectos de Eros Casado, desde desarrollo web fullstack hasta trabajos de IA & Big Data." />
          <meta name="twitter:image" content="/og-image.JPG" />
        </Helmet>
        <Projects />
      </motion.div>

      {/* Footer */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <Footer />
      </motion.div>
    </div>
  );
}

export default App;
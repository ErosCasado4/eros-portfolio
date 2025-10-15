import { motion } from "framer-motion";

const projects = [
  { name: "Proyecto 1", desc: "En construcción" },
  { name: "Proyecto 2", desc: "En construcción" },
  { name: "Proyecto 3", desc: "En construcción" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-bg text-text">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-primary"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Proyectos
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-surface p-6 rounded-xl shadow-lg flex flex-col items-center justify-center relative overflow-hidden border border-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 15px 25px rgba(245,158,11,0.3)",
              }}
            >
              <span className="absolute top-4 right-4 bg-primary text-bg px-2 py-1 text-xs font-semibold rounded-full">
                {project.desc}
              </span>
              <h3 className="text-xl font-semibold mb-2 text-center">{project.name}</h3>
              <p className="text-text-muted text-center text-sm">
                Detalles del proyecto próximamente.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
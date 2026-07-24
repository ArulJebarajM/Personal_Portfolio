import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white py-28"
    >
      {/* Background Blur */}
      <div className="absolute left-0 top-24 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl"></div>

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            My Projects
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Featured Work
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Here are some of the projects I've built to strengthen my
            full-stack development skills. Each project reflects my
            focus on clean code, responsive design, and practical
            problem-solving.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="mt-20 grid gap-10 lg:grid-cols-2">

          {projects.map((project, index) => (
  <motion.article
    key={project.id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.6,
      delay: index * 0.15,
    }}
    viewport={{ once: true }}
    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
  >

    {/* Project Image */}
    <div className="relative overflow-hidden">

      <img
        src={project.image}
        alt={project.title}
        className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/10 to-transparent opacity-90"></div>

      {/* Category */}
      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-800 backdrop-blur">
        {project.category}
      </span>

      {/* Status */}
      <span
        className={`absolute right-5 top-5 rounded-full px-4 py-2 text-xs font-semibold backdrop-blur
        ${
          project.status === "Live"
            ? "bg-emerald-500/90 text-white"
            : "bg-blue-600/90 text-white"
        }`}
      >
        {project.status}
      </span>

    </div>

    {/* Card Content */}
    <div div className="p-8">

      {/* Title */}
      <h3 className="text-2xl font-bold text-slate-900">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-7 text-slate-600">
        {project.description}
      </p>

      {/* Technology Tags */}
      <div className="mt-6 flex flex-wrap gap-2">

        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-600 hover:text-white"
          >
            {tech}
          </span>
        ))}

      </div>

      {/* Divider */}
      <div className="my-8 h-px bg-slate-200"></div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-3">

        {project.features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-blue-600"></div>

            <span className="text-sm text-slate-600">
              {feature}
            </span>
          </div>
        ))}

      </div>

            {/* Footer */}
      <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">

        {/* Label */}
        <div>
          <p className="text-sm font-medium text-slate-500">
            Featured Project
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          {/* GitHub */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub Repository`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            <FaGithub className="text-lg" />
            GitHub
          </a>

          {/* Live Demo */}
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} Live Demo`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-all duration-300 hover:bg-blue-700"
          >
            Live Demo
            <FaExternalLinkAlt className="text-sm" />
          </a>

        </div>

      </div>
      </div>
      
  </motion.article>
))}

        </div>

      </div>
    </section>
  );
};

export default Projects;
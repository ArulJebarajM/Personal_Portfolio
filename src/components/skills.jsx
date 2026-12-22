 import { motion } from "framer-motion";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaBookOpen,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <FaCode />,
    color: "blue",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: <FaServer />,
    color: "green",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "bcrypt",
    ],
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    color: "emerald",
    skills: [
      "MongoDB",
      "Mongoose",
      "MongoDB Atlas",
      "CRUD Operations",
    ],
  },
  {
    title: "Tools",
    icon: <FaTools />,
    color: "purple",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "npm",
    ],
  },
  {
    title: "Currently Learning",
    icon: <FaBookOpen />,
    color: "orange",
    skills: [
      "TypeScript",
      "Next.js",
      "Docker",
      "AWS",
    ],
  },
];

const colorClasses = {
  blue: {
    cardBg: "bg-gradient-to-br from-blue-50 to-white",
    bg: "bg-blue-100",
    text: "text-blue-600",
    border: "hover:border-blue-500",
    tag: "hover:bg-blue-600 hover:text-white",
  },

  green: {
    cardBg: "bg-gradient-to-br from-green-50 to-white",
    bg: "bg-green-100",
    text: "text-green-600",
    border: "hover:border-green-500",
    tag: "hover:bg-green-600 hover:text-white",
  },

  emerald: {
    cardBg: "bg-gradient-to-br from-emerald-50 to-white",
    bg: "bg-emerald-100",
    text: "text-emerald-600",
    border: "hover:border-emerald-500",
    tag: "hover:bg-emerald-600 hover:text-white",
  },

  purple: {
    cardBg: "bg-gradient-to-br from-purple-50 to-white",
    bg: "bg-purple-100",
    text: "text-purple-600",
    border: "hover:border-purple-500",
    tag: "hover:bg-purple-600 hover:text-white",
  },

  orange: {
    cardBg: "bg-gradient-to-br from-orange-50 to-white",
    bg: "bg-orange-100",
    text: "text-orange-600",
    border: "hover:border-orange-500",
    tag: "hover:bg-orange-600 hover:text-white",
  },
};

const Skills = () => {
  return (
    <section
      id="skills"
     className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-slate-50 py-28"

    >
      {/* Background Blur */}
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl"></div>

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
            My Skills
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Technologies I Use
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            I enjoy building scalable, responsive, and modern web
            applications using the MERN Stack along with tools that
            improve productivity and code quality.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <  div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {skillCategories.map((category, index) => {
  const theme = colorClasses[category.color];

  return (
    <motion.div
      key={category.title}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
     className={`group rounded-3xl border border-slate-200 ${theme.cardBg} p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-xl hover:shadow-slate-300/40 ${theme.border}`}
    >
      {/* Icon */}
      <div
  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${theme.bg} shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}
    >
        <span className={`text-3xl ${theme.text}`}>
          {category.icon}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {category.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Technologies that I use to build scalable,
        maintainable, and production-ready web
        applications.
      </p>

      {/* Divider */}
      <div className="my-6 h-px bg-slate-200"></div>

      {/* Skill Tags */}
      <div className="flex flex-wrap gap-3">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={`rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 ${theme.tag}`}
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">

        <span className="text-sm text-slate-500">
          {category.skills.length} Technologies
        </span>

        <span
          className={`text-sm font-semibold ${theme.text}`}
        >
          Explore →
        </span>

      </div>

    </motion.div>
  );
})} 

        </div>

      </div>
    </section> 
        
  );
};

export default Skills;
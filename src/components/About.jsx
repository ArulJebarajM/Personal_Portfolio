import { motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-slate-50 py-28"
    >
      {/* Decorative Background */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase text-blue-600">
            About Me
          </span>
          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Crafting Modern Web Experiences
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Passionate about building scalable, responsive, and user-friendly web applications with the MERN Stack.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm">
              👋 Hello, I'm Arul Jebaraj
            </span>

            <h3 className="mt-8 text-4xl font-bold leading-tight text-slate-900">
              MERN Stack Developer
              <span className="block text-blue-600">Turning Ideas Into Reality.</span>
            </h3>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              I'm a Computer Science Engineering student passionate about designing and developing modern web applications that solve real-world problems.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              I specialize in <span className="font-semibold text-blue-600">MongoDB, Express.js, React.js, and Node.js</span>, while continuously improving my JavaScript, problem-solving, and backend development skills.
            </p>

            {/* Highlights */}
            <div className="mt-10 space-y-4">
              {[
                "Responsive & Mobile-First UI",
                "REST API Development",
                "Clean & Reusable Code",
                "Continuous Learning & Growth",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-600">✓</div>
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-12 flex flex-wrap gap-5">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
              >
                <FaDownload /> Download Resume
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-3 rounded-xl border-2 border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
              >
                View Projects <FaArrowRight />
              </a>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { value: "10+", label: "Projects Completed" },
                { value: "15+", label: "Technologies" },
                { value: "200+", label: "DSA Problems" },
                { value: "100%", label: "Passion for Learning" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-2 hover:shadow-xl transition">
                  <h3 className="text-4xl font-bold text-blue-600">{stat.value}</h3>
                  <p className="mt-2 text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

           

            {/* Core Strengths */}
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Core Strengths</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "React.js", "Node.js", "Express.js", "MongoDB", "JavaScript",
                  "Tailwind CSS", "Git", "GitHub", "REST API", "Responsive Design",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-600 hover:text-white transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

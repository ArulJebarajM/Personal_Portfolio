import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const navigation = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Skills",
    href: "#skills",
  },
  {
    name: "Projects",
    href: "#projects",
  },
  {
    name: "Education",
    href: "#education",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-900 text-white">

      {/* Background Glow */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <h2 className="text-4xl font-bold">
            Arul Jebaraj
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            MERN Stack Developer passionate about building modern,
            responsive, and scalable web applications with clean UI
            and efficient backend architecture.
          </p>
                    {/* Navigation */}
          <nav className="mt-12">
            <ul className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition duration-300 hover:text-blue-400"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <div className="mt-12 flex justify-center gap-5">

            <a
              href="https://github.com/ArulJebarajM"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-xl transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-slate-900"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/arul-jebaraj-m-94514b414"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:arul40083@gmail.com"
              aria-label="Email"
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-xl transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:bg-red-500 hover:text-white"
            >
              <FaEnvelope />
            </a>

          </div>

          {/* Divider */}
          <div className="my-14 h-px bg-slate-800"></div>
                    {/* Bottom Footer */}
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            {/* Copyright */}
            <p className="text-center text-sm text-slate-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-slate-300">
                Arul Jebaraj
              </span>
              . All Rights Reserved.
            </p>

            {/* Back To Top */}
            <motion.a
              href="#home"
              whileHover={{
                y: -4,
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="group inline-flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-300 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
            >
              <span>Back to Top</span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 transition-all duration-300 group-hover:bg-white group-hover:text-blue-600">
                <FaArrowUp />
              </span>
            </motion.a>

          </div>

        </motion.div>

      </div>

    </footer>
  );
};

export default Footer;
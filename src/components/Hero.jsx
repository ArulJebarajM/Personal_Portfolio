import { motion } from "framer-motion";
import profile from "../assets/profile.png";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-br from-slate-50 via-blue-50 to-cyan-50 min-h-screen flex items-center"
    >
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-400/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"></div>

      <div className="absolute top-1/3 right-1/4 w-56 h-56 rounded-full bg-purple-300/20 blur-3xl"></div>

      <div className="max-w-9xl mx-auto px-8 lg:px-12 w-full">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-center">

          {/* Left Content */}
          <motion.div className="max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="flex items-center gap-2 mt-4 text-slate-600">

           <span className="w-2 h-2 rounded-full bg-green-500"></span>

          <span>
          Available for Internship • Tamil Nadu, India
         </span>

         </div >

            
                <p className="text-blue-600 uppercase tracking-wider font-semibold">
              Hello, I'm
            </p>

            <h1 className="mt-2 text-5xl md:text-7xl font-extrabold text-slate-900">
              Arul Jebaraj
            </h1>

            <h2 className="mt-5 text-2xl md:text-4xl font-bold bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              MERN Stack Developer
            </h2>

            <p className="mt-6 text-lg leading-9 text-slate-600">
              Passionate MERN Stack Developer focused on building modern,
              scalable, and responsive web applications using React,
              Node.js, Express.js, and MongoDB. I enjoy creating
              intuitive user interfaces and efficient backend systems.
            </p>
            

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10 ">

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                Download Resume

                <FaArrowRight />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 rounded-xl border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                Let's Connect
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex gap-7 mt-10">

              <a
                href="https://github.com/ArulJebarajM"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
               className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-xl text-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1" 
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/arul-jebaraj-m-94514b414"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-xl text-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:arul40083@gmail.com"
                aria-label="Email"
               className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-xl text-slate-700 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1"
               >
                <FaEnvelope />
              </a>

            </div>

           

          </motion.div>

         
          {/* Right Content */}
<motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="relative flex flex-col items-center lg:items-end"
>

  {/* Background Glow */}
  <div className="absolute w-105 h-105 rounded-full bg-blue-500/10 blur-3xl"></div>

  {/* Open to Work Badge */}
  <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 0.8 }}
    className="absolute top-12 left-8 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-100 px-6 py-4 z-20"
  >
    <p className="text-xl">🚀</p>
    <p className="text-sm font-medium text-slate-700">
      Open to Work
    </p>
  </motion.div>

  {/* Profile Image */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative z-10 mt-10 lg:-translate-x-6"
  >
    <img
      src={profile}
      alt="Arul Jebaraj"
      className="w-80 h-80 object-cover object-top rounded-full border-[5px] border-white shadow-[0_25px_60px_rgba(37,99,235,0.18)]"
    />
  </motion.div>

  {/* Stats Under Image */}
  <div className="flex justify-center gap-12 mt-10 w-full">

    <div className="text-center">
      <h3 className="text-4xl font-bold text-slate-900">
        10+
      </h3>
      <p className="text-slate-500">
        Projects
      </p>
    </div>

    <div className="text-center">
      <h3 className="text-4xl font-bold text-slate-900">
        15+
      </h3>
      <p className="text-slate-500">
        Technologies
      </p>
    </div>

    <div className="text-center">
      <h3 className="text-4xl font-bold text-slate-900">
        Open
      </h3>
      <p className="text-slate-500">
        Internship
      </p>
    </div>

  </div>

</motion.div>
        </div>

      </div>

    </section>
  );
};

export default Hero;
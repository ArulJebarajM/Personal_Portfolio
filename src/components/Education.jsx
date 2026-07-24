import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaUniversity,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { education } from "../data/education";

const Education = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-slate-50 py-28"
    >
      {/* Background Blur */}
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-200/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Education
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Academic Journey
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            My academic journey has provided a strong foundation in
            computer science while encouraging me to build practical,
            real-world software development skills.
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-20 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] p-8 lg:p-12">

  {/* Left Section */}
  <div>

    {/* Top */}
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

      {/* Icon */}
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100">
        <FaGraduationCap className="text-4xl text-blue-600" />
      </div>

      <div className="flex-1">

        <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
          {education.status}
        </span>

        <h3 className="mt-4 text-3xl font-bold text-slate-900">
          {education.degree}
        </h3>

        <p className="mt-2 text-xl font-medium text-blue-600">
          {education.branch}
        </p>

      </div>

    </div>

    {/* Description */}
    <p className="mt-8 leading-8 text-slate-600">
 My undergraduate studies have built a strong foundation in computer science principles, software engineering, and full-stack web development through coursework and hands-on projects.
</p>



    {/* Information */}
    <div className="mt-10 grid gap-5 sm:grid-cols-2">

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3">
            <FaUniversity className="text-blue-600" />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              College
            </p>

            <h4 className="mt-1 font-semibold text-slate-900">
              {education.college}
            </h4>

          </div>

        </div>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3">
            <FaCalendarAlt className="text-blue-600" />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              Duration
            </p>

            <h4 className="mt-1 font-semibold text-slate-900">
              {education.duration}
            </h4>

          </div>

        </div>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3">
            <FaUniversity className="text-blue-600" />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              University
            </p>

            <h4 className="mt-1 font-semibold text-slate-900">
              {education.university}
            </h4>

          </div>

        </div>

      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-100 p-3">
            <FaMapMarkerAlt className="text-blue-600" />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              Location
            </p>

            <h4 className="mt-1 font-semibold text-slate-900">
              {education.location}
            </h4>

          </div>

        </div>

      </div>
      
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

        <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3">
            <FaGraduationCap className="text-blue-600" />
          </div>

          <div>

            <p className="text-sm text-slate-500">
                cgpa
              
            </p>

            <h4 className="mt-1 font-semibold text-slate-900">
              {education.cgpa}
            </h4>

          </div>

        </div>

      </div>

    </div>

  </div>

  {/* Right Section */}
  <div>

    <div className="rounded-3xl bg-linear-to-br from-slate-900 to-slate-800 p-8 text-white">

      <h3 className="text-2xl font-bold">
        Relevant Coursework
      </h3>

      <p className="mt-3 text-slate-300">
        Core computer science subjects that strengthened my understanding
        of software development and problem solving.
      </p>

      <div className="mt-8 space-y-4">

        {education.coursework.map((course) => (
          <div
            key={course}
            className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur"
          >

            <div className="h-3 w-3 rounded-full bg-blue-400"></div>

            <span className="text-slate-100">
              {course}
            </span>

          </div>
        ))}

      </div>

      

    </div>

  </div>

</div>

        </motion.div>

      </div>
    </section>
  );
};

export default Education;
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { contactInfo } from "../data/contact";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaPaperPlane } from "react-icons/fa";
import toast from "react-hot-toast";


const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
   const sendEmail = async (e) => {
  e.preventDefault();
  const email = formRef.current.user_email.value;
  const subject = formRef.current.subject.value;
  const message = formRef.current.message.value;

  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address.");
    return;
  }

  
  if (!subject.trim()) {
    toast.error("Subject cannot be empty.");
    return;
  }

  
  if (!message.trim()) {
    toast.error("Message cannot be empty.");
    return;
  }

  setLoading(true);

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
      {
        user_name: formRef.current.user_name.value,
        user_email: formRef.current.user_email.value,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    toast.success("Message sent successfully!");
    formRef.current.reset();
  } catch (error) {
    console.error(error);
    toast.error("Failed to send message.");
  } finally {
    setLoading(false);
  }
};
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-slate-100 py-28"
    >
      {/* Background Blur */}
      <div className="absolute -left-24 top-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Contact
          </span>

          <h2 className="mt-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Let's Work Together
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Have an internship opportunity, project idea, or just want to say
            hello? I'd love to hear from you. Feel free to connect using the
            contact information below or send me a message.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">

          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >

            {/* Badge */}
            <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              {contactInfo.availability}
            </span>

            <h3 className="mt-6 text-3xl font-bold text-slate-900">
              Get In Touch
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              {contactInfo.description}
            </p>

            {/* Contact Details */}

            {/* Contact Information */}
<div className="mt-10 space-y-5">

  {/* Email */}
  <a
    href={`mailto:${contactInfo.email}`}
    className="group flex items-center gap-5 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-blue-500 hover:bg-blue-50"
  >
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 transition group-hover:bg-blue-600">
      <FaEnvelope className="text-xl text-blue-600 group-hover:text-white" />
    </div>

    <div>
      <p className="text-sm text-slate-500">Email</p>
      <h4 className="font-semibold text-slate-900">
        {contactInfo.email}
      </h4>
    </div>
  </a>

  {/* Phone */}
  <a
    href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
    className="group flex items-center gap-5 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-green-500 hover:bg-green-50"
  >
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 transition group-hover:bg-green-600">
      <FaPhoneAlt className="text-xl text-green-600 group-hover:text-white" />
    </div>

    <div>
      <p className="text-sm text-slate-500">Phone</p>
      <h4 className="font-semibold text-slate-900">
        {contactInfo.phone}
      </h4>
    </div>
  </a>

  {/* Location */}
  <div className="group flex items-center gap-5 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-red-500 hover:bg-red-50">

    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 transition group-hover:bg-red-600">
      <FaMapMarkerAlt className="text-xl text-red-600 group-hover:text-white" />
    </div>

    <div>
      <p className="text-sm text-slate-500">
        Location
      </p>

      <h4 className="font-semibold text-slate-900">
        {contactInfo.location}
      </h4>
    </div>

  </div>

</div>

{/* Social Links */}

<div className="mt-10">

  <h4 className="text-lg font-semibold text-slate-900">
    Connect With Me
  </h4>

  <div className="mt-5 flex gap-4">

    <a
      href={contactInfo.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-2xl text-slate-700 transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
    >
      <FaGithub />
    </a>

    <a
      href={contactInfo.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-2xl text-blue-600 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
    >
      <FaLinkedin />
    </a>

  </div>

</div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
>

  <h3 className="text-3xl font-bold text-slate-900">
    Send a Message
  </h3>

  <p className="mt-4 text-slate-600">
    Fill out the form below and I'll get back to you as soon as possible.
  </p>

  <form
  ref={formRef}
  onSubmit={sendEmail}
  className="mt-8 space-y-6"
>

    <div className="grid gap-6 md:grid-cols-2">

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Full Name
        </label>

        <input
         autoComplete="name"
          type="text"
          required
          name="user_name"
          placeholder="Enter your name"
          className="w-full rounded-2xl border border-slate-300 px-5 py-4 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email Address
        </label>

        <input
        autoComplete="email"
          type="email"
          required
          name="user_email"
          placeholder="Enter your email"
          className="w-full rounded-2xl border border-slate-300 px-5 py-4 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>

    </div>

    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        Subject
      </label>

      <input
        type="text"
        required
         name="subject"
        placeholder="Enter subject"
        className="w-full rounded-2xl border border-slate-300 px-5 py-4 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />

    </div>

    <div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        Message
      </label>

      <textarea
        name="message"
        required
        rows="6"
        placeholder="Write your message..."
        className="w-full resize-none rounded-2xl border border-slate-300 px-5 py-4 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />

    </div>

    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">

  {/* Send Button */}
  <button
    type="submit"
    disabled={loading}
   className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
>
    <FaPaperPlane className="mr-2" />
    {loading ? "Sending..." : "Send Message"}
</button>

  <p className="text-sm text-slate-500">
    I'll usually respond within <span className="font-semibold text-slate-700">24 hours</span>.
  </p>

</div>

  </form>

</motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
// App.jsx
import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaArrowUp,
  FaJava,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiPython,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiLeetcode,
  SiHackerrank,
  SiFramer,
} from "react-icons/si";

import { motion } from "framer-motion";

const skills = [
  {
    title: "Java",
    icon: <FaJava />,
    level: "90%",
  },
  {
    title: "Python",
    icon: <SiPython />,
    level: "80%",
  },
  {
    title: "JavaScript",
    icon: <SiJavascript />,
    level: "88%",
  },
  {
    title: "React.js",
    icon: <FaReact />,
    level: "92%",
  },
  {
    title: "Tailwind CSS",
    icon: <SiTailwindcss />,
    level: "90%",
  },
  {
    title: "Node.js",
    icon: <FaNodeJs />,
    level: "82%",
  },
  {
    title: "Express.js",
    icon: <SiExpress />,
    level: "80%",
  },
  {
    title: "MongoDB",
    icon: <SiMongodb />,
    level: "84%",
  },
  {
    title: "MySQL",
    icon: <SiMysql />,
    level: "85%",
  },
  {
    title: "Git & GitHub",
    icon: <FaGitAlt />,
    level: "88%",
  },
];

const projects = [
  {
    title: "Internship & Project Management Portal",
    desc: "Centralized portal for managing internships and academic projects with approvals and tracking system.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "#",
    live: "#",
  },
  {
    title: "AI-Powered Stock Analytics Dashboard",
    desc: "Modern stock analytics dashboard with anomaly detection, interactive charts, and responsive UI.",
    tech: ["React", "Tailwind", "Framer Motion", "Recharts"],
    github: "#",
    live: "#",
  },
  {
    title: "Green Market - Farm to Home",
    desc: "Farmer-to-consumer marketplace for crop listing, direct ordering, and reducing intermediaries.",
    tech: ["React", "MongoDB", "Express", "Node.js"],
    github: "#",
    live: "#",
  },
];

const certifications = [
  "Java Essentials – Infosys Springboard",
  "General Networking – Infosys Springboard",
  "AWS Security and Data Privacy – Infosys Springboard",
];

export default function App() {
  return (
    <div className="bg-[#050816] text-white overflow-x-hidden scroll-smooth">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-500 opacity-20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500 opacity-20 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Gowtham.dev
          </h1>

          <div className="hidden md:flex gap-8 text-sm">
            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>
            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-blue-400 mb-3 text-lg">
              Hello, I’m
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Pantangi Gowtham
              <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Siva Santhosh
              </span>
            </h1>

            <h2 className="mt-6 text-2xl text-gray-300 font-semibold">
              MERN Stack Developer | Problem Solver | CSE Student
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-8">
              Aspiring Software Engineer passionate about full-stack
              development, scalable web applications, and modern UI
              experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border border-blue-400 hover:bg-blue-500/20 transition"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Hero Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="w-[320px] h-[320px] rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1 animate-pulse">
              <div className="w-full h-full rounded-full bg-[#0f172a] flex items-center justify-center text-7xl font-bold">
                &lt;/&gt;
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-24 px-6 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-10">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-8">
              <p className="text-gray-300 leading-8">
                I am a passionate Computer Science Engineering student at
                Vel Tech University with a strong interest in full-stack
                development, DSA, scalable applications, and modern web
                technologies. I enjoy building responsive user interfaces,
                interactive dashboards, and solving complex coding problems.
              </p>
            </div>

            <div className="space-y-6">
              {[
                "Vel Tech University (2023–2027) – CGPA 8.0",
                "GBR Jr College – CGPA 7.19",
                "Sri Chaitanya High School – CGPA 10.0",
              ].map((edu, index) => (
                <div
                  key={index}
                  className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-5"
                >
                  {edu}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="py-24 px-6 bg-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-14">
            Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-400 transition"
              >
                <div className="text-4xl text-blue-400 mb-4">
                  {skill.icon}
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  {skill.title}
                </h3>

                <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                  />
                </div>

                <p className="mt-2 text-sm text-gray-400">
                  {skill.level}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-24 px-6 max-w-7xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-14">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-purple-500 transition"
            >
              <div className="h-52 bg-gradient-to-r from-blue-500 to-purple-600" />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-5 leading-7">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-sm bg-blue-500/20 text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex-1 text-center py-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    className="flex-1 text-center py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-14">
            Certifications
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-400 transition"
              >
                <h3 className="text-xl font-semibold">
                  {cert}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-14">
          Coding Profiles
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            {
              name: "GitHub",
              icon: <FaGithub />,
            },
            {
              name: "LinkedIn",
              icon: <FaLinkedin />,
            },
            {
              name: "LeetCode",
              icon: <SiLeetcode />,
            },
            {
              name: "HackerRank",
              icon: <SiHackerrank />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:border-purple-500 transition"
            >
              <div className="text-5xl text-blue-400">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 bg-white/5"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-14 text-center">
            Contact Me
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-blue-400 text-2xl" />
                <p>pantangigowtham@gmail.com</p>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-blue-400 text-2xl" />
                <p>+91 9110722764</p>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-blue-400 text-2xl" />
                <p>LinkedIn Profile</p>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-blue-400 text-2xl" />
                <p>GitHub Profile</p>
              </div>
            </div>

            <form className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

              <button className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-[1.02] transition">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-center relative">
        <p className="text-gray-400">
          Designed & Developed by Pantangi Gowtham
        </p>

        <a
          href="#"
          className="absolute right-10 top-1/2 -translate-y-1/2 p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
        >
          <FaArrowUp />
        </a>
      </footer>
    </div>
  );
}
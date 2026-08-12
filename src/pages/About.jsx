import { useState } from "react";
import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiRender,
} from "react-icons/si";
import { Database, Code2, Layers, GitBranch } from "lucide-react";
import profile from "../assets/profile.jpeg";

const PHOTO_SRC = profile;

const BIO =`Full-Stack Developer and B.Tech Information Science & Technology student passionate about building modern, scalable web applications. Skilled in React.js, JavaScript, Node.js, Express.js, MongoDB, MySQL, and Python. Experienced in developing full-stack projects, real-time applications, REST APIs, and AI-powered features. I enjoy solving problems, learning new technologies, and turning ideas into practical digital solutions.`
// Verified against react-icons@5.7.0 — real logos only
const SKILL_CATEGORIES = {
  "Programming Languages": [
    { name: "Python", Icon: SiPython, color: "text-blue-500" },
    { name: "JavaScript", Icon: SiJavascript, color: "text-yellow-500" },
    { name: "SQL", Icon: Database, color: "text-slate-600" },
  ],
  "Core Concepts": [
    { name: "Data Structures & Algorithms", Icon: GitBranch, color: "text-emerald-600" },
    { name: "Object-Oriented Programming", Icon: Layers, color: "text-emerald-600" },
  ],
  "Frontend Technologies": [
    { name: "HTML5", Icon: SiHtml5, color: "text-orange-600" },
    { name: "CSS3", Icon: SiCss, color: "text-blue-600" },
    { name: "React.js", Icon: SiReact, color: "text-cyan-500" },
  ],
  "Backend Technologies": [
    { name: "Node.js", Icon: SiNodedotjs, color: "text-green-600" },
    { name: "Express.js", Icon: SiExpress, color: "text-slate-700" },
  ],
  Databases: [
    { name: "MySQL", Icon: SiMysql, color: "text-blue-600" },
    { name: "MongoDB", Icon: SiMongodb, color: "text-green-600" },
  ],
  "Developer Tools": [
    { name: "Git", Icon: SiGit, color: "text-orange-600" },
    { name: "GitHub", Icon: SiGithub, color: "text-slate-800" },
    { name: "Postman", Icon: SiPostman, color: "text-orange-500" },
    { name: "VS Code", Icon: Code2, color: "text-blue-500" },
  ],
  "Deployment Platforms": [
    { name: "Vercel", Icon: SiVercel, color: "text-slate-900" },
    { name: "Netlify", Icon: SiNetlify, color: "text-teal-500" },
    { name: "Render", Icon: SiRender, color: "text-indigo-500" },
  ],
};

const CATEGORY_TABS = Object.keys(SKILL_CATEGORIES);

export default function About() {
  const [activeTab, setActiveTab] = useState(CATEGORY_TABS[0]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      {/* Bio section */}
      <section className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-12 items-start mb-28">
        <img
          src={PHOTO_SRC}
          alt="Portrait"
          className="w-full aspect-[4/5] object-cover rounded-2xl border border-slate-100 shadow-sm"
        />

        <div>
          <p className="text-emerald-600 font-mono text-sm mb-3">About Me</p>
          <h2 className="font-bold text-4xl sm:text-5xl leading-tight text-slate-900 mb-6">
            Building the <span className="text-emerald-600">Future</span>
          </h2>
          <p className="text-slate-500 leading-relaxed text-[15px]">{BIO}</p>
        </div>
      </section>

      {/* Technical Skills section */}
      <section className="text-center">
        <p className="text-emerald-600 font-mono text-sm mb-3">Technical Skills</p>
        <h3 className="text-slate-500 text-lg mb-10">
          Continuously evolving — here are the tools and technologies I build with.
        </h3>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-slate-900 text-white"
                  : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {SKILL_CATEGORIES[activeTab].map(({ name, Icon, color }) => (
            <div
              key={name}
              className="bg-white border border-slate-100 rounded-2xl py-8 px-4 flex flex-col items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <Icon size={34} className={color} />
              <span className="text-sm font-medium text-slate-800">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

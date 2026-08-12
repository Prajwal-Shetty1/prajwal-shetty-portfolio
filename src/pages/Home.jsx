import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Github, Linkedin } from "lucide-react";

// TODO: replace with your real info
const PROFILE = {
  name: "Prajwal S Shetty",
  roles: ["FullStack Developer", "Backend Enthusiast", "Problem Solver"],
  resumeUrl: "PrajwalShetty.pdf",
  githubUrl: "https://github.com/Prajwal-Shetty1",
  linkedinUrl: "https://www.linkedin.com/in/prajwal-sshetty/",
  stack: ["Python", "Node JS", "MySQL", "React", "Git", "AWS"],
};

function useTypewriter(words, speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

// Rough scatter positions for floating chips around the hero
const CHIP_POSITIONS = [
  "top-[8%] left-[2%]",
  "top-[30%] left-[1%]",
  "top-[68%] left-[6%]",
  "top-[10%] right-[2%]",
  "top-[34%] right-[1%]",
  "top-[70%] right-[5%]",
];

export default function Home() {
  const typed = useTypewriter(PROFILE.roles);

  return (
    <section className="relative max-w-4xl mx-auto px-6 pt-20 pb-24 text-center overflow-hidden">
      {/* Floating tech chips */}
      <div className="hidden md:block">
        {PROFILE.stack.map((tech, i) => (
          <span
            key={tech}
            className={`absolute ${CHIP_POSITIONS[i % CHIP_POSITIONS.length]} font-mono text-xs text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm animate-bounce`}
            style={{ animationDuration: "3.5s", animationDelay: `${i * 0.3}s` }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Availability badge */}
      <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Available for opportunities
      </div>

      <h1 className="font-bold text-4xl sm:text-6xl leading-tight text-slate-900">
        Hi, I'm{" "}
        <span className="text-emerald-600 drop-shadow-[0_0_18px_rgba(16,185,129,0.35)]">
          {PROFILE.name}
        </span>
      </h1>

      <p className="mt-5 font-mono text-lg sm:text-xl text-slate-500 h-8">
        {typed}
        <span className="inline-block w-[2px] h-5 bg-emerald-600 ml-1 align-middle animate-pulse" />
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors"
        >
          View Projects <ArrowRight size={16} />
        </Link>
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium px-5 py-3 rounded-xl hover:border-slate-300 transition-colors"
        >
          <FileText size={16} /> Resume
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium px-5 py-3 rounded-xl hover:border-slate-300 transition-colors"
        >
          <Github size={16} /> GitHub
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium px-5 py-3 rounded-xl hover:border-slate-300 transition-colors"
        >
          <Linkedin size={16} /> LinkedIn
        </a>
      </div>
    </section>
  );
}
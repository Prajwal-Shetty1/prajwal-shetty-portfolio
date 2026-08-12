import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Github, Linkedin, FileText, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Certifications", to: "/certifications" },
  { label: "Contact", to: "/contact" },
];

// TODO: replace with your real info
const PROFILE = {
  name: "Prajwal S Shetty",
  role: "FullStack Developer",
  resumeUrl: "/PrajwalShetty.pdf",
  githubUrl: "https://github.com/Prajwal-Shetty1",
  linkedinUrl: "https://www.linkedin.com/in/prajwal-sshetty/",
};

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive
        ? "text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full"
        : "text-slate-600 hover:text-slate-900 px-3 py-1.5"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-100">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
            {PROFILE.name.charAt(0)}
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-slate-900 text-sm">
              {PROFILE.name}
            </div>
            <div className="text-[10px] tracking-widest uppercase text-slate-400">
              {PROFILE.role}
            </div>
          </div>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === "/"}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Socials */}
        <div className="hidden md:flex items-center gap-4 text-slate-500">
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-slate-900">
            <Github size={19} />
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-slate-900">
            <Linkedin size={19} />
          </a>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" aria-label="Resume" className="hover:text-slate-900">
            <FileText size={19} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-slate-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-100 px-6 py-4 flex flex-col gap-1 bg-white">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={linkClass}
              end={link.to === "/"}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-5 pt-3 mt-2 border-t border-slate-100 text-slate-500">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer"><Github size={19} /></a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={19} /></a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer"><FileText size={19} /></a>
          </div>
        </div>
      )}
    </header>
  );
}
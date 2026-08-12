import { useState } from "react";
import { Github, ExternalLink, Image as ImageIcon, ChevronDown } from "lucide-react";
import ecommerceShot from "../assets/Ecommerce.png";
import chatflowShot from "../assets/chatflow-preview.png";

const PROJECTS = [
  {
    title: "E-Commerce Platform",
    subtitle: "Full-Stack MERN Application",
    media: ecommerceShot,
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary", "Gemini AI", "Stripe", "Razorpay"],
    highlights: [
      "Full-stack MERN platform with separate customer, admin, and backend apps for secure shopping and store management.",
      "JWT-based authentication, role-based authorization, and RESTful APIs for secure, efficient client-server communication.",
      "Product browsing, search, filtering, cart, size selection, and order management, with Cloudinary-powered image storage.",
      "Stripe, Razorpay, and Cash on Delivery for payments, plus a Gemini AI Fashion Assistant for real-time outfit recommendations.",
    ],
    liveDemo: [
      {
        label: "User Panel",
        url: "https://ecommerce-frontend-red-sigma.vercel.app/",
      },
      {
        label: "Admin Panel",
        url: "https://ecommerce-admin-lemon-three.vercel.app/add",
      },
    ],
    repos: [
      { label: "Frontend", url: "https://github.com/Prajwal-Shetty1/ecommerce-frontend" },
      { label: "Admin", url: "https://github.com/Prajwal-Shetty1/ecommerce-admin" },
      { label: "Backend", url: "https://github.com/Prajwal-Shetty1/ecommerce-backend" },
    ],
  },
  {
    title: "ChatFlow",
    subtitle: "Real-Time Communication Platform",
    media: chatflowShot,
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "Socket.IO", "WebRTC", "JWT", "Cloudinary"],
    highlights: [
      "Real-time platform supporting instant messaging, image/video sharing, and peer-to-peer audio/video calling.",
      "JWT authentication, secure sessions, and Socket.IO for real-time messaging and online/offline presence.",
      "WebRTC for low-latency audio/video calls, with call records automatically saved to chat history.",
      "Responsive UI with message timestamps and smart date grouping (Today, Yesterday, custom dates).",
    ],
    liveDemo: null, // no live demo yet
    repos: [
      { label: "Client", url: "https://github.com/Prajwal-Shetty1/chatflow-client" },
      { label: "Server", url: "https://github.com/Prajwal-Shetty1/chatflow-server" },
    ],
  },
];

function LiveDemoButton({ links }) {
  const [open, setOpen] = useState(false);

  // Single link — no dropdown needed
  if (links.length === 1) {
    return (
      <a
        href={links[0].url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium bg-slate-900 text-white px-3.5 py-2 rounded-lg hover:bg-slate-800 transition-colors"
      >
        <ExternalLink size={14} /> Live Demo
      </a>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-sm font-medium bg-slate-900 text-white px-3.5 py-2 rounded-lg hover:bg-slate-800 transition-colors"
      >
        <ExternalLink size={14} /> Live Demo
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          {/* Click-outside catcher */}
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-2 z-20 bg-white border border-slate-100 rounded-lg shadow-lg overflow-hidden min-w-[160px]">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-slate-600 px-3.5 py-2.5 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                <ExternalLink size={13} /> {link.label}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Media({ src, title }) {
  if (src) {
    return (
      <img
        src={src}
        alt={title}
        className="w-full h-52 object-cover rounded-t-2xl"
      />
    );
  }

  return (
    <div className="w-full h-52 rounded-t-2xl bg-gradient-to-br from-emerald-50 via-white to-slate-50 border-b border-slate-100 flex flex-col items-center justify-center gap-2 text-slate-300">
      <ImageIcon size={32} strokeWidth={1.5} />
      <span className="text-xs font-mono">screenshot coming soon</span>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="text-emerald-600 font-mono text-sm mb-3 text-center">Projects</p>
      <h2 className="font-bold text-4xl sm:text-5xl text-slate-900 text-center mb-4">
        Things I've Built
      </h2>
      <p className="text-slate-500 text-center max-w-xl mx-auto mb-16">
        A couple of full-stack builds that pushed me to work across the whole
        stack — auth, real-time systems, payments, and AI integration.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-visible flex flex-col"
          >
            <Media src={project.media} title={project.title} />

            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-semibold text-xl text-slate-900">{project.title}</h3>
              <p className="text-sm text-slate-400 mb-4">{project.subtitle}</p>

              <ul className="space-y-2 mb-5">
                {project.highlights.map((point, i) => (
                  <li key={i} className="text-sm text-slate-600 leading-relaxed flex gap-2">
                    <span className="text-emerald-500 mt-1.5 w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
                {project.liveDemo && project.liveDemo.length > 0 && (
                  <LiveDemoButton links={project.liveDemo} />
                )}
                {project.repos.map((repo) => (
                  <a
                    key={repo.label}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-600 border border-slate-200 px-3.5 py-2 rounded-lg hover:border-slate-300 hover:text-slate-900 transition-colors"
                  >
                    <Github size={14} /> {repo.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
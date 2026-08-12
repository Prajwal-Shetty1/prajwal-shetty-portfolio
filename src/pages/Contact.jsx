import { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

// Keep this in sync with Navbar.jsx / Footer.jsx
const PROFILE = {
  email: "prajwalshetty7975@gmail.com",
  githubUrl: "https://github.com/Prajwal-Shetty1",
  linkedinUrl: "https://www.linkedin.com/in/prajwal-sshetty/",
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  };
const handleSubmit = (e) => {
  e.preventDefault();

  const subject = encodeURIComponent(
    `Portfolio contact from ${form.name || "someone"}`
  );

  const body = encodeURIComponent(
    `${form.message}\n\n— ${form.name} (${form.email})`
  );

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${subject}&body=${body}`;

  window.open(gmailUrl, "_blank");

  // Reset the contact form
  setForm({
    name: "",
    email: "",
    message: "",
  });
};

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="text-emerald-600 font-mono text-sm mb-3 text-center">
        Contact
      </p>

      <h2 className="font-bold text-4xl sm:text-5xl text-slate-900 text-center mb-4">
        Let's Talk
      </h2>

      <p className="text-slate-500 text-center max-w-xl mx-auto mb-14">
        Open to opportunities, collaborations, or just a good conversation
        about code. Reach out however's easiest.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-10">

        {/* Direct info */}
        <div className="space-y-4">

          {/* Email */}
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:border-emerald-200 hover:shadow-sm transition-all group"
          >
            <span className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Mail size={18} />
            </span>

            <div className="min-w-0">
              <div className="text-xs text-slate-400">
                Email
              </div>

              <div className="text-sm text-slate-800 truncate group-hover:text-emerald-600">
                {PROFILE.email}
              </div>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:border-emerald-200 hover:shadow-sm transition-all group"
          >
            <span className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Github size={18} />
            </span>

            <div className="min-w-0">
              <div className="text-xs text-slate-400">
                GitHub
              </div>

              <div className="text-sm text-slate-800 group-hover:text-emerald-600">
                @Prajwal-Shetty1
              </div>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl p-4 hover:border-emerald-200 hover:shadow-sm transition-all group"
          >
            <span className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Linkedin size={18} />
            </span>

            <div className="min-w-0">
              <div className="text-xs text-slate-400">
                LinkedIn
              </div>

              <div className="text-sm text-slate-800 group-hover:text-emerald-600">
                Prajwal S Shetty
              </div>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4"
        >

          {/* Name */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full text-sm border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400"
              placeholder="Your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full text-sm border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400"
              placeholder="you@email.com"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1.5">
              Message
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full text-sm border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-emerald-400 resize-none"
              placeholder="What's on your mind?"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 text-white text-sm font-semibold py-3 rounded-lg hover:bg-slate-800 transition-colors"
          >
            Send Message
            <Send size={15} />
          </button>

        </form>
      </div>
    </div>
  );
}
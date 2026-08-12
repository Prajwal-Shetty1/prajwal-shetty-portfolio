import { Calendar, Award } from "lucide-react";

// TODO: adjust dates/order if needed, add more entries as you go
const EXPERIENCE = [
   {
    title: "Web Development Training",
    org: "Internz Learn",
    issued: "Jul 2025",
    credentialId: "IL100843",
    description:
      "Completed a Web Development Training program focused on HTML, CSS, JavaScript, React.js, Node.js, responsive web design, Git, frontend, backend, and database development.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Git","Node.js" , "Github"],
  },
  {
    title: "Front-End Developer Internship",
    org: "StaxTech",
    issued: "Jul 2025",
    credentialId: "STAXP956",
    description:
      "Completed a 1-month Front-End Developer Internship, building responsive web applications using React.js, HTML, CSS, and JavaScript. Built a Weather App with REST APIs and a To-Do List App with localStorage, strengthening frontend development and problem-solving skills.",
    skills: ["React.js", "HTML", "CSS", "JavaScript", "REST APIs"],
  },
  {
    title: "Web Development Internship",
    org: "CodSoft",
    issued: "Jul 2025",
    credentialId: "b4278a8",
    description:
      "Completed a 4-week Web Development Internship. Designed and developed three projects: a Portfolio Website, a Responsive Landing Page, and a Calculator.",
    skills: ["HTML", "CSS", "JavaScript"],
  },
 
];

export default function Experience() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="text-emerald-600 font-mono text-sm mb-3 text-center">Experience</p>
      <h2 className="font-bold text-4xl sm:text-5xl text-slate-900 text-center mb-4">
        Where I've Trained
      </h2>
      <p className="text-slate-500 text-center max-w-xl mx-auto mb-16">
        Hands-on training and internships that took me from fundamentals to
        building real, working applications.
      </p>

      <div className="relative border-l border-slate-200 pl-8 space-y-12">
        {EXPERIENCE.map((item) => (
          <div key={item.title + item.org} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[2.35rem] top-1.5 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-emerald-50" />

            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                <h3 className="font-semibold text-lg text-slate-900">{item.title}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Calendar size={13} /> {item.issued}
                </span>
              </div>

              <p className="text-sm text-emerald-600 font-medium mb-3">{item.org}</p>

              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-3 border-t border-slate-100">
                <Award size={13} /> Credential ID: {item.credentialId}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useState } from "react";
import { ExternalLink, Image as ImageIcon, X } from "lucide-react";
import pythonCert from "../assets/python.png";

// TODO: import your real certificate image once ready, e.g.
//   import scalerCert from "../assets/certs/scaler-python.png";
//   then set thumbnail: scalerCert below
const CERTIFICATIONS = [
  {
    title: "Python Course for Beginners – Certificate of Excellence",
    issuer: "Scaler Topics",
    issued: "Apr 2025",
    credentialId: null,
    description:
      "Successfully completed the Python Course for Beginners: Mastering the Essentials offered by Scaler Topics. The course covered Python fundamentals, data structures, and core programming concepts.",
    skills: ["Python", "Data Structures"],
    thumbnail: pythonCert,
    credentialUrl: null,
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    issued: "May 2026",
    credentialId: "603615781B18",
    description: null,
    skills: ["Python"],
    thumbnail: null,
    credentialUrl: "https://www.hackerrank.com/certificates/603615781b18", // TODO: confirm this is the correct link
  },
  {
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    issued: "Mar 2026",
    credentialId: "5CF48BD2263A",
    description: null,
    skills: ["JavaScript"],
    thumbnail: null,
    credentialUrl: "https://www.hackerrank.com/certificates/5cf48bd2263a", // TODO: confirm this is the correct link
  },
];

function CertThumbnail({ src, onClick }) {
  if (src) {
    return (
      <button
        onClick={onClick}
        className="w-28 h-20 rounded-lg border border-slate-200 shrink-0 overflow-hidden group relative"
        aria-label="View full certificate"
      >
        <img
          src={src}
          alt="Certificate"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors" />
      </button>
    );
  }
  return (
    <div className="w-28 h-20 rounded-lg border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-slate-300 shrink-0">
      <ImageIcon size={20} strokeWidth={1.5} />
    </div>
  );
}

function CertLightbox({ src, onClose }) {
  if (!src) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-6 right-6 text-white/80 hover:text-white"
      >
        <X size={28} />
      </button>
      <img
        src={src}
        alt="Certificate full view"
        className="max-w-full max-h-full rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

export default function Certifications() {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <p className="text-emerald-600 font-mono text-sm mb-3 text-center">Certifications</p>
      <h2 className="font-bold text-4xl sm:text-5xl text-slate-900 text-center mb-4">
        Verified Learning
      </h2>
      <p className="text-slate-500 text-center max-w-xl mx-auto mb-16">
        Credentials that back up the skills I bring to the table.
      </p>

      <div className="space-y-6">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title + cert.issuer}
            className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
              <h3 className="font-semibold text-lg text-slate-900">{cert.title}</h3>
              <span className="text-xs text-slate-400 font-mono">{cert.issued}</span>
            </div>
            <p className="text-sm text-emerald-600 font-medium mb-1">{cert.issuer}</p>
            {cert.credentialId && (
              <p className="text-xs text-slate-400 mb-4">Credential ID: {cert.credentialId}</p>
            )}

            {(cert.description || cert.thumbnail) && (
              <div className="flex gap-4 items-start mt-4">
                <CertThumbnail
                  src={cert.thumbnail}
                  onClick={() => setLightboxSrc(cert.thumbnail)}
                />
                <div className="flex-1 min-w-0">
                  {cert.description && (
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      {cert.description}
                    </p>
                  )}
                  {cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {!cert.description && !cert.thumbnail && cert.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-slate-500 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-slate-600 border border-slate-200 px-3.5 py-2 rounded-full hover:border-slate-300 hover:text-slate-900 transition-colors mt-4"
              >
                Show credential <ExternalLink size={13} />
              </a>
            )}
          </div>
        ))}
      </div>

      <CertLightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </div>
  );
}
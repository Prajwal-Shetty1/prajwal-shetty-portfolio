import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center sm:flex-row sm:justify-between sm:text-left sm:gap-3">

        {/* Copyright */}
        <p className="text-sm text-slate-500 order-3 sm:order-1">
          © 2026{" "}
          <span className="font-medium text-slate-700">
            Prajwal S Shetty
          </span>
        </p>

        {/* Email */}
        <a
          href="mailto:prajwalshetty7975@gmail.com"
          className="flex items-center gap-2 text-sm text-slate-500 transition hover:text-emerald-600 order-2 break-all sm:break-normal"
        >
          <Mail size={17} className="shrink-0" />
          prajwalshetty7975@gmail.com
        </a>

        {/* Social Links */}
        <div className="flex items-center gap-4 order-1 sm:order-3">
          <a
            href="https://github.com/Prajwal-Shetty1"
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 transition hover:text-emerald-600"
          >
            <Github size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/prajwal-sshetty/"
            target="_blank"
            rel="noreferrer"
            className="text-slate-500 transition hover:text-emerald-600"
          >
            <Linkedin size={19} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
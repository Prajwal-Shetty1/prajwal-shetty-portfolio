import React from "react";

import {
  SiSpring,
  SiMysql,
  SiReact,
  SiGit,
  SiTailwindcss,
  SiDocker,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
  SiHtml5,
  SiCss,
  SiFirebase,
  SiPostgresql,
  SiFigma,
} from "react-icons/si";

import { DiJava } from "react-icons/di";
import { Cloud } from "lucide-react";


// Floating technology icons
const ICONS = [
  {
    Icon: DiJava,
    pos: "top-[8%] left-[8%]",
    size: 42,
    color: "text-orange-400/10",
    delay: "0s",
    dur: "8s",
  },

  {
    Icon: SiReact,
    pos: "top-[25%] right-[5%]",
    size: 48,
    color: "text-cyan-400/10",
    delay: "1s",
    dur: "10s",
  },

  {
    Icon: SiJavascript,
    pos: "top-[12%] left-[30%]",
    size: 40,
    color: "text-yellow-400/10",
    delay: "0.5s",
    dur: "7s",
  },

  {
    Icon: SiTypescript,
    pos: "top-[42%] left-[4%]",
    size: 42,
    color: "text-blue-500/10",
    delay: "1.5s",
    dur: "9s",
  },

  {
    Icon: SiPython,
    pos: "bottom-[18%] right-[7%]",
    size: 46,
    color: "text-blue-400/10",
    delay: "0.8s",
    dur: "8s",
  },

  {
    Icon: SiNodedotjs,
    pos: "top-[8%] right-[28%]",
    size: 42,
    color: "text-green-500/10",
    delay: "1.2s",
    dur: "9s",
  },

  {
    Icon: SiSpring,
    pos: "top-[18%] right-[12%]",
    size: 44,
    color: "text-emerald-500/10",
    delay: "1.7s",
    dur: "10s",
  },

  {
    Icon: SiMysql,
    pos: "top-[48%] left-[3%]",
    size: 42,
    color: "text-blue-500/10",
    delay: "0.7s",
    dur: "8s",
  },

  {
    Icon: SiMongodb,
    pos: "bottom-[12%] left-[20%]",
    size: 44,
    color: "text-green-500/10",
    delay: "1.1s",
    dur: "9s",
  },

  {
    Icon: SiPostgresql,
    pos: "bottom-[8%] right-[30%]",
    size: 42,
    color: "text-blue-500/10",
    delay: "0.3s",
    dur: "8s",
  },

  {
    Icon: SiGit,
    pos: "bottom-[25%] right-[15%]",
    size: 42,
    color: "text-orange-500/10",
    delay: "1.4s",
    dur: "7s",
  },

  {
    Icon: SiGithub,
    pos: "top-[35%] right-[18%]",
    size: 42,
    color: "text-slate-500/10",
    delay: "0.6s",
    dur: "10s",
  },

  {
    Icon: SiDocker,
    pos: "top-[12%] left-[50%]",
    size: 40,
    color: "text-blue-500/10",
    delay: "1.3s",
    dur: "8s",
  },

  {
    Icon: SiTailwindcss,
    pos: "bottom-[18%] left-[42%]",
    size: 40,
    color: "text-sky-400/10",
    delay: "0.9s",
    dur: "9s",
  },

  {
    Icon: SiHtml5,
    pos: "top-[58%] right-[8%]",
    size: 40,
    color: "text-orange-500/10",
    delay: "1.6s",
    dur: "7s",
  },

  {
    Icon: SiCss,
    pos: "bottom-[38%] right-[4%]",
    size: 40,
    color: "text-blue-500/10",
    delay: "0.2s",
    dur: "8s",
  },

  {
    Icon: SiFirebase,
    pos: "bottom-[7%] left-[7%]",
    size: 42,
    color: "text-yellow-500/10",
    delay: "1s",
    dur: "9s",
  },

  {
    Icon: Cloud,
    pos: "top-[62%] left-[28%]",
    size: 44,
    color: "text-orange-400/10",
    delay: "0.5s",
    dur: "10s",
  },

  {
    Icon: SiFigma,
    pos: "bottom-[30%] left-[30%]",
    size: 38,
    color: "text-pink-400/10",
    delay: "1.8s",
    dur: "8s",
  },
];


const Background = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      {/* Soft emerald glow */}
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-100/30 blur-[120px]" />

      {/* Soft blue glow */}
      <div className="absolute top-[35%] -left-40 h-[450px] w-[450px] rounded-full bg-blue-100/20 blur-[120px]" />

      {/* Bottom glow */}
      <div className="absolute -bottom-40 right-[20%] h-[450px] w-[450px] rounded-full bg-emerald-50/30 blur-[120px]" />

      {/* Very subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating technology logos */}
      {ICONS.map(({ Icon, pos, size, color, delay, dur }, index) => (
        <span
          key={index}
          className={`absolute ${pos} ${color} float-icon`}
          style={{
            animationDelay: delay,
            animationDuration: dur,
          }}
        >
          <Icon size={size} />
        </span>
      ))}

      {/* Floating animation */}
      <style>{`
        @keyframes floatIcon {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }

          50% {
            transform: translateY(-12px) rotate(3deg);
          }
        }

        .float-icon {
          animation-name: floatIcon;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .float-icon {
            animation: none;
          }
        }
      `}</style>

    </div>
  );
};


export default Background;
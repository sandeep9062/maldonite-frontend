"use client";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiPostgresql,
  SiAmazon,
  SiVercel,
  SiDocker,
  SiOpenai,
  SiFigma,
  SiPython,
} from "react-icons/si";

// Monochrome on purpose: the strip signals capability without competing
// with the page's gold-accent accents.
const stack = [
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiReact, name: "React" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiPython, name: "Python" },
  { icon: SiOpenai, name: "OpenAI" },
  { icon: SiAmazon, name: "AWS" },
  { icon: SiVercel, name: "Vercel" },
  { icon: SiDocker, name: "Docker" },
  { icon: SiFigma, name: "Figma" },
];

export default function TechStrip() {
  const loop = [...stack, ...stack];
  return (
    <section
      aria-label="Technologies we use"
      className="border-y border-line bg-white py-8 dark:border-white/10 dark:bg-ink-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center gap-6">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted dark:text-white/70 md:w-44">
          Built with a modern stack
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <ul className="flex w-max animate-[techstrip_40s_linear_infinite] items-center gap-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
            {loop.map(({ icon: Icon, name }, i) => (
              <li
                key={`${name}-${i}`}
                aria-hidden={i >= stack.length}
                className="flex items-center gap-2.5 text-ink-muted transition-colors hover:text-ink dark:text-white/60 dark:hover:text-white"
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style jsx>{`
        @keyframes techstrip {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}

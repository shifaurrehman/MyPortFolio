import React from "react";
import { FiSmartphone, FiMonitor, FiServer, FiDatabase, FiMapPin } from "react-icons/fi";
import { experience } from "../../constants";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";

const disciplineIcons = {
  "Mobile Application Development": FiSmartphone,
  "Frontend Development": FiMonitor,
  "Backend Development": FiServer,
  "Database & Integration": FiDatabase,
};

const Experience = () => {
  return (
    <section id="experience" className="border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title="Where I've Worked"
            lede="One continuous role, growing in scope — from mobile development to features that span the full application stack."
          />
        </Reveal>

        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            {/* Role header */}
            <header className="border-b border-white/10 p-6 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">
                    {experience.role} · {experience.company}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-gray-400">
                    <FiMapPin aria-hidden="true" className="text-[#a855f7]" />
                    {experience.location}
                  </p>
                </div>
                <p className="rounded-full border border-[#8245ec]/40 bg-[#8245ec]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#c4a5f5]">
                  {experience.date}
                </p>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                {experience.summary.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </header>

            {/* Disciplines */}
            <div className="grid gap-x-10 gap-y-10 p-6 sm:p-10 lg:grid-cols-2">
              {experience.disciplines.map((discipline) => {
                const Icon = disciplineIcons[discipline.title] || FiServer;
                return (
                  <div key={discipline.title}>
                    <h4 className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-white">
                      <Icon aria-hidden="true" className="text-lg text-[#a855f7]" />
                      {discipline.title}
                    </h4>
                    <ul className="space-y-2.5">
                      {discipline.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-relaxed text-gray-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[#8245ec]"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Stack */}
            <footer className="border-t border-white/10 p-6 sm:p-10">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                Technology Stack
              </h4>
              <ul className="flex flex-wrap gap-2">
                {experience.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-gray-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </footer>
          </article>
        </Reveal>
      </div>
    </section>
  );
};

export default Experience;

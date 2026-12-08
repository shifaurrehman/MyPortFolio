import React from "react";
import {
  FiSmartphone,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiTool,
} from "react-icons/fi";
import { skillGroups } from "../../constants";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";

const groupIcons = {
  "Mobile Application Development": FiSmartphone,
  "Frontend Development": FiMonitor,
  "Backend Development": FiServer,
  "Database Engineering": FiDatabase,
  "Tools & Platforms": FiTool,
};

const Skills = () => {
  return (
    <section id="skills" className="border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            title="Technical Skills"
            lede="Grouped by engineering discipline — the tools I use to carry a feature from the mobile screen to the database."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[group.title] || FiTool;
            const isWide = group.title === "Tools & Platforms";
            return (
              <Reveal
                key={group.title}
                delay={(index % 2) * 80}
                className={isWide ? "lg:col-span-2" : ""}
              >
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                  <h3 className="mb-5 flex items-center gap-2.5 text-base font-semibold text-white">
                    <Icon aria-hidden="true" className="text-lg text-[#a855f7]" />
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-gray-300 transition-colors duration-300 hover:border-[#8245ec]/50 hover:text-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

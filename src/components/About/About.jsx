import React from "react";
import { FiSmartphone, FiMonitor, FiServer, FiDatabase } from "react-icons/fi";
import { about, profile } from "../../constants";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";

const focusAreaIcons = {
  "Mobile Development": FiSmartphone,
  "Frontend Development": FiMonitor,
  "Backend Development": FiServer,
  "Database Engineering": FiDatabase,
};

const About = () => {
  return (
    <section
      id="about"
      className="border-t border-white/5 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About"
            title="Engineering Across the Stack"
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Introduction */}
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-gray-400 sm:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <p className="text-gray-500">
                — {profile.name}, {profile.title}, {profile.location}.
              </p>
            </div>
          </Reveal>

          {/* Focus areas */}
          <div className="grid gap-4 sm:grid-cols-2">
            {about.focusAreas.map((area, index) => {
              const Icon = focusAreaIcons[area.title] || FiServer;
              return (
                <Reveal key={area.title} delay={index * 80}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-300 hover:border-[#8245ec]/40">
                    <Icon
                      aria-hidden="true"
                      className="mb-3 text-xl text-[#a855f7]"
                    />
                    <h3 className="mb-2 text-base font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-400">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

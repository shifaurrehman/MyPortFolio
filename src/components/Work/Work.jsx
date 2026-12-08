import React from "react";
import { FiGithub, FiLayers, FiAlertCircle } from "react-icons/fi";
import { featuredProject, sideProjects } from "../../constants";
import SectionHeader from "../SectionHeader/SectionHeader";
import Reveal from "../Reveal/Reveal";

/**
 * Abstract representation of the application layers the featured project is
 * built on. Intentionally illustrative — it is not a product screenshot.
 */
const LayerDiagram = () => (
  <div className="rounded-2xl border border-white/10 bg-[#0a081d]/80 p-6">
    <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
      <FiLayers aria-hidden="true" className="text-[#a855f7]" />
      Application Layers
    </p>
    <div className="relative space-y-3">
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-[1.4rem] top-4 w-px bg-gradient-to-b from-[#8245ec]/60 via-[#8245ec]/30 to-transparent"
      />
      {featuredProject.diagram.map((layer, index) => (
        <div key={layer.label} className="relative flex items-center gap-4">
          <span
            aria-hidden="true"
            className="relative z-10 h-3 w-3 shrink-0 rounded-full border-2 border-[#8245ec] bg-[#050414]"
            style={{ marginLeft: index === 0 ? 0 : undefined }}
          />
          <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="text-sm font-semibold text-white">{layer.label}</span>
            <span className="text-xs text-gray-500">{layer.detail}</span>
          </div>
        </div>
      ))}
    </div>
    <p className="mt-5 text-xs italic text-gray-600">
      Illustrative system overview — not a product screenshot.
    </p>
  </div>
);

const Work = () => {
  return (
    <section id="projects" className="border-t border-white/5 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Projects"
            title="Selected Work"
            lede="Production software I contribute to professionally, and personal products I design and build end to end."
          />
        </Reveal>

        {/* Featured project — Smart Workforce */}
        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-[#8245ec]/25 bg-white/[0.03]">
            <header className="border-b border-white/10 p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#8245ec]/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#c4a5f5]">
                  {featuredProject.badge}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  {featuredProject.category}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                {featuredProject.name}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-gray-400">
                {featuredProject.role}
              </p>
            </header>

            <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              {/* Overview + problem */}
              <div>
                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                  {featuredProject.overview}
                </p>

                <h4 className="mb-3 mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                  <FiAlertCircle aria-hidden="true" className="text-[#a855f7]" />
                  The Problem It Solves
                </h4>
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                  {featuredProject.problem}
                </p>
              </div>

              {/* Illustrative layer diagram */}
              <LayerDiagram />
            </div>

            {/* Contributions by layer */}
            <div className="grid gap-x-10 gap-y-8 border-t border-white/10 p-6 sm:p-10 lg:grid-cols-2">
              {featuredProject.layers.map((layer) => (
                <div key={layer.title}>
                  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#a855f7]">
                    {layer.title}
                  </h4>
                  <ul className="space-y-2">
                    {layer.points.map((point) => (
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
              ))}
            </div>

            {/* Stack */}
            <footer className="border-t border-white/10 p-6 sm:p-10">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                Technology Stack
              </h4>
              <ul className="flex flex-wrap gap-2">
                {featuredProject.stack.map((tech) => (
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

        {/* Personal projects */}
        <div className="mt-8 space-y-6">
          {sideProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 80}>
              <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 sm:p-10">
                <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
                  {/* Identity + description */}
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold tracking-wide text-gray-400">
                        {project.badge}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-gray-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-gray-200 transition-colors duration-300 hover:border-[#8245ec] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7]"
                      >
                        <FiGithub aria-hidden="true" />
                        View on GitHub
                      </a>
                    )}
                  </div>

                  {/* Status split */}
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#a855f7]">
                        Implemented
                      </h4>
                      <ul className="space-y-2">
                        {project.implemented.map((point) => (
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
                    <div className="rounded-2xl border border-dashed border-white/15 p-5">
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        In Progress
                      </h4>
                      <ul className="space-y-2">
                        {project.inProgress.map((point) => (
                          <li
                            key={point}
                            className="flex gap-3 text-sm leading-relaxed text-gray-500"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gray-600"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;

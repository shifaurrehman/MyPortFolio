import React from "react";
import { FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { hero, profile } from "../../constants";

const Hero = () => {
  const scrollTo = (target) => {
    const section = document.querySelector(target);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-24 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        {/* Introduction */}
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#a855f7]">
            {hero.eyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {hero.heading}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {hero.description}
          </p>

          {/* Calls to action */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo(hero.primaryCta.target)}
              className="rounded-full bg-[#8245ec] px-7 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#9a63f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7]"
            >
              {hero.primaryCta.label}
            </button>
            <button
              type="button"
              onClick={() => scrollTo(hero.secondaryCta.target)}
              className="rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-gray-200 transition-colors duration-300 hover:border-[#8245ec] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7]"
            >
              {hero.secondaryCta.label}
            </button>
            <a
              href={hero.cvCta.href}
              download
              className="rounded-full border border-[#8245ec]/50 px-7 py-3 text-sm font-semibold text-gray-200 transition-colors duration-300 hover:border-[#a855f7] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7]"
            >
              {hero.cvCta.label}
            </a>
          </div>

          {/* Location + socials */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
            <span className="inline-flex items-center gap-2">
              <FiMapPin aria-hidden="true" className="text-[#a855f7]" />
              {profile.location}
            </span>
            <span aria-hidden="true" className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shifa Ur Rehman on GitHub"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shifa Ur Rehman on LinkedIn"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Portrait */}
        <div className="mx-auto w-full max-w-sm lg:max-w-none lg:justify-self-end">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] border border-[#8245ec]/25"
            />
            <img
              src={profile.photo}
              alt="Portrait of Shifa Ur Rehman"
              width={480}
              height={560}
              loading="eager"
              className="aspect-[6/7] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

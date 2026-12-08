import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { navItems, profile } from "../../constants";

const Footer = () => {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-white/5 bg-black/20">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-8">
        <div className="flex flex-col items-center gap-7 text-center">
          <button
            type="button"
            onClick={() => handleScroll("home")}
            className="text-lg font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a855f7]"
          >
            <span className="text-[#8245ec]">&lt;</span>
            <span>Shifa</span>
            <span className="text-[#8245ec]"> /</span>
            <span> Ur Rehman</span>
            <span className="text-[#8245ec]"> /&gt;</span>
          </button>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-gray-400">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleScroll(item.id)}
                    className="transition-colors duration-300 hover:text-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a855f7]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shifa Ur Rehman on GitHub"
              className="text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
            >
              <FaGithub size={20} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shifa Ur Rehman on LinkedIn"
              className="text-gray-400 transition-all duration-300 hover:scale-110 hover:text-white"
            >
              <FaLinkedinIn size={20} aria-hidden="true" />
            </a>
          </div>

          <p className="text-xs text-gray-600">
            © 2026 {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

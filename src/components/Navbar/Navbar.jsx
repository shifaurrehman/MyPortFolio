import React, { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { navItems, profile } from "../../constants";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Frosted background once the page scrolls.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { label: "GitHub", href: profile.github, Icon: FaGithub },
    { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  ];

  return (
    <nav
      aria-label="Primary"
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/5 bg-[#050414]/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 sm:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleMenuItemClick("home")}
          className="text-base font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a855f7] sm:text-lg"
          aria-label="Back to top"
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span>Shifa</span>
          <span className="text-[#8245ec]"> /</span>
          <span> Ur Rehman</span>
          <span className="text-[#8245ec]"> /&gt;</span>
        </button>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-7 text-sm text-gray-400 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleMenuItemClick(item.id)}
                className={`transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a855f7] ${
                  activeSection === item.id
                    ? "font-medium text-white"
                    : "font-normal"
                }`}
                aria-current={activeSection === item.id ? "true" : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop socials */}
        <div className="hidden items-center gap-4 md:flex">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Shifa Ur Rehman on ${social.label}`}
              className="text-gray-400 transition-colors duration-300 hover:text-[#a855f7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a855f7]"
            >
              <social.Icon size={20} aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="text-2xl text-[#a855f7] md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-b border-white/5 bg-[#0a081d] md:hidden"
        >
          <ul className="flex flex-col gap-1 px-6 py-4 text-sm text-gray-300">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors duration-300 hover:bg-white/5 hover:text-white ${
                    activeSection === item.id ? "text-[#a855f7]" : ""
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="mt-2 flex gap-4 px-3 py-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Shifa Ur Rehman on ${social.label}`}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  <social.Icon size={20} aria-hidden="true" />
                </a>
              ))}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

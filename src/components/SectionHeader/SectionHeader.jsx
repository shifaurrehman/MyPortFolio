import React from "react";

const SectionHeader = ({ eyebrow, title, lede }) => {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#a855f7]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {lede && <p className="mt-4 leading-relaxed text-gray-400">{lede}</p>}
      <div
        aria-hidden="true"
        className="mx-auto mt-6 h-1 w-12 rounded-full bg-[#8245ec]"
      />
    </div>
  );
};

export default SectionHeader;

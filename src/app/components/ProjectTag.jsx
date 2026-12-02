import React from "react";

const ProjectTag = ({ name, onClick, isSelected }) => {
  const buttonStyles = isSelected
    ? "border-[var(--main-red)] bg-white/5 text-[var(--ice-white)] shadow-[0_0_20px_-8px_var(--main-red)]"
    : "border-slate-600 text-[var(--secondary-gray)] hover:border-white hover:text-white";

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onClick(name)}
      className={`${buttonStyles} cursor-pointer rounded-full border-2 px-5 py-2 text-base transition-all duration-300 sm:px-6 sm:py-3 sm:text-xl`}
    >
      {name}
    </button>
  );
};

export default ProjectTag;

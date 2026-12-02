"use client";
import React from "react";
import { motion } from "framer-motion";

const TabButton = ({ active, selectTab, children }) => {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={selectTab}
      className={`relative mr-6 pb-2 font-semibold transition-colors duration-300 ${
        active
          ? "text-[var(--ice-white)]"
          : "text-[var(--secondary-gray)] hover:text-white"
      }`}
    >
      {children}
      {active && (
        // a linha vermelha "desliza" de uma aba para outra
        <motion.span
          layoutId="tab-underline"
          className="absolute -bottom-px left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[var(--main-red)] to-[var(--hover-red)]"
        />
      )}
    </button>
  );
};

export default TabButton;

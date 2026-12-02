"use client";
import React from "react";
import { motion } from "framer-motion";
import NavLink from "./NavLink";

const MenuOverlay = ({ links, activeSection, onLinkClick }) => {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="overflow-hidden md:hidden"
    >
      <ul className="flex flex-col items-center gap-1 py-4">
        {links.map((link) => (
          <li key={link.path}>
            <NavLink
              href={link.path}
              title={link.title}
              active={activeSection === link.path}
              onClick={onLinkClick}
            />
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default MenuOverlay;

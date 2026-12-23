"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownTrayIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { asset } from '../../lib/asset';

const CV_OPTIONS = [
  {
    code: "BR",
    lang: "pt-BR",
    title: "Currículo",
    subtitle: "Em português",
    file: "/cv.pdf",
    downloadName: "Curriculo-Delciane-Pinheiro.pdf",
  },
  {
    code: "EN",
    lang: "en",
    title: "Resume",
    subtitle: "Em inglês",
    file: "/resume.pdf",
    downloadName: "Resume-Delciane-Pinheiro.pdf",
  },
];

const CvMenu = () => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  // Fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Fecha quando o foco sai do menu pelo teclado
  const handleBlur = (event) => {
    if (event.relatedTarget && !containerRef.current?.contains(event.relatedTarget)) {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} onBlur={handleBlur} className="relative w-full sm:w-auto">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="cv-menu"
        onClick={() => setOpen((current) => !current)}
        className={`${
          open ? "border-[var(--main-red)] bg-white/10" : "border-white/15 bg-white/5"
        } group inline-flex h-14 w-full items-center justify-between gap-4 whitespace-nowrap rounded-full border pl-7 pr-2 font-semibold text-[var(--ice-white)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--main-red)] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hover-red)] active:translate-y-0 sm:w-auto`}
      >
        Download CV
        <span
          className={`${
            open ? "bg-[var(--main-red)] text-white" : "bg-white/10 text-[var(--hover-red)]"
          } flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 group-hover:bg-[var(--main-red)] group-hover:text-white`}
        >
          <ChevronDownIcon
            className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="cv-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 top-full z-20 mt-3 w-full space-y-1 rounded-2xl border border-white/10 bg-[#181818] p-2 text-left shadow-2xl shadow-black/60 sm:w-64"
          >
            {CV_OPTIONS.map(({ code, lang, title, subtitle, file, downloadName }) => (
              <li key={code}>
                <a
                  href={asset(file)}
                  download={downloadName}
                  hrefLang={lang}
                  onClick={() => setOpen(false)}
                  className="group/item flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--hover-red)]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-[var(--hover-red)]"
                  >
                    {code}
                  </span>
                  <span className="flex-1">
                    <span lang={lang} className="block font-semibold text-[var(--ice-white)]">
                      {title}
                    </span>
                    <span className="block text-sm text-[var(--secondary-gray)]">{subtitle}</span>
                  </span>
                  <ArrowDownTrayIcon className="h-5 w-5 text-[var(--secondary-gray)] transition-colors duration-200 group-hover/item:text-[var(--hover-red)]" />
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CvMenu;

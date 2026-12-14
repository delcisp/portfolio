"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import NavLink from "./NavLink";
import MenuOverlay from "./MenuOverlay";
import { asset } from '../../lib/asset';

const NavLinks = [
  { title: "Sobre", path: "#about" },
  { title: "Projetos", path: "#projects" },
  { title: "Contato", path: "#contact" },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Fundo com blur quando a página rola
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca no menu a seção que está visível na tela
  useEffect(() => {
    const sections = NavLinks.map((link) =>
      document.querySelector(link.path)
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setNavbarOpen(false);
  const solidBackground = scrolled || navbarOpen;

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        solidBackground
          ? "border-white/10 bg-[#121212]/90 shadow-lg backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-2 sm:px-12">
        <Link href="/" className="flex items-center" aria-label="Página inicial">
          <Image
            src={asset('/images/logo-icon.svg')}
            alt="Logo Delciane Pinheiro"
            width={48}
            height={48}
            className="h-10 w-10 transition-transform duration-300 hover:scale-110 md:h-14 md:w-14"
            priority
          />
        </Link>

        <button
          type="button"
          onClick={() => setNavbarOpen((open) => !open)}
          aria-label={navbarOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={navbarOpen}
          aria-controls="mobile-menu"
          className="flex items-center rounded border border-slate-200 px-3 py-2 text-slate-200 transition-colors hover:border-[var(--main-red)] hover:text-white md:hidden"
        >
          {navbarOpen ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>

        <ul className="hidden md:flex md:items-center md:space-x-8">
          {NavLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                href={link.path}
                title={link.title}
                active={activeSection === link.path}
              />
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {navbarOpen && (
          <MenuOverlay
            links={NavLinks}
            activeSection={activeSection}
            onLinkClick={closeMenu}
          />
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

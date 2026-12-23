"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ArrowDownTrayIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { asset } from '../../lib/asset';

const HeroSection = () => {
  return (
    <section id="home" className="lg:py-16">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="col-span-7 place-self-center text-center sm:text-left"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-[var(--secondary-gray)]">
            <span className="h-2 w-2 rounded-full bg-[var(--main-red)]" />
            Olá, eu sou a Delciane Pinheiro
          </p>

          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-[var(--ice-white)] sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-[var(--main-red)] to-[var(--hover-red)] bg-clip-text text-transparent">
              Sou desenvolvedora
            </span>
            <br />
            {/* altura mínima evita que o layout "pule" enquanto o texto é digitado */}
            <span className="inline-block min-h-[1.2em]">
              <TypeAnimation
                sequence={[
                  "Web", 1500,
                  "Full Stack", 1500,
                  "PHP & Laravel", 1500,
                  "React & Next.js", 1500,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>

          <p className="mb-6 text-base text-[var(--secondary-gray)] sm:text-lg lg:text-xl">
            Aqui estão os projetos que desenvolvi ao longo dos anos trabalhando com
            tecnologia: desenvolvimento e gerenciamento de sistemas web, desktop e
            APIs.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="https://www.linkedin.com/in/delciane-pinheiro-0a819524b/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 w-full items-center justify-between gap-4 whitespace-nowrap rounded-full bg-[var(--main-red)] pl-7 pr-2 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_30px_-10px_var(--main-red)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_16px_36px_-10px_var(--main-red)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hover-red)] active:translate-y-0 sm:w-auto"
            >
              Me contrate
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--main-red)]">
                <ArrowRightIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>

            <a
              href={asset('/cv.pdf')}
              download="CV-Delciane-Pinheiro.pdf"
              className="group inline-flex h-14 w-full items-center justify-between gap-4 whitespace-nowrap rounded-full border border-white/15 bg-white/5 pl-7 pr-2 font-semibold text-[var(--ice-white)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--main-red)] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hover-red)] active:translate-y-0 sm:w-auto"
            >
              Download CV
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[var(--hover-red)] transition-colors duration-300 group-hover:bg-[var(--main-red)] group-hover:text-white">
                <ArrowDownTrayIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="col-span-5 mt-4 place-self-center lg:mt-0"
        >
          <div className="relative h-[250px] w-[250px] lg:h-[400px] lg:w-[400px]">
            {/* brilho vermelho atrás da foto */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--main-red)] to-transparent opacity-40 blur-3xl" />
            <div className="relative h-full w-full rounded-full bg-[#181818] ring-1 ring-white/10">
              <Image
                src={asset('/images/hero-image.png')}
                alt="Foto de Delciane Pinheiro"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                width={500}
                height={300}
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import TabButton from "./TabButton";
import { asset } from '../../lib/asset';
const STACKS = [
  { group: "Front-end", items: ["JavaScript", "React.js", "Next.js", "Bootstrap", "Tailwind CSS"] },
  { group: "Back-end", items: ["PHP", "Laravel", "Node.js", "Python"] },
  { group: "Banco de dados", items: ["MySQL", "PostgreSQL", "Firebase"] },
  { group: "CMS", items: ["WordPress"] },
];

const EDUCATION = [
  {
    course: "MBA em Gestão de Tecnologia da Informação",
    institution: "WYDEN",
    period: "mar/2025 – mar/2026",
  },
  {
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "FAMETRO",
    period: "fev/2022 – jul/2024",
  },
];

// Da mais recente para a mais antiga
const EXPERIENCES = [
  {
    role: "Desenvolvedora Full Stack / Gerente de Sistemas",
    company: "AADESAM",
    period: "2024 – Atual",
    items: [
      "Desenvolvimento, manutenção e evolução de sistemas web institucionais.",
      "Responsabilidade pelo acompanhamento e sustentação de 9 sistemas.",
      "Participação em todas as etapas do desenvolvimento, do levantamento de requisitos à implementação das soluções.",
      "Planejamento, organização e acompanhamento de demandas e projetos de TI.",
      "Orientação técnica e acompanhamento das atividades de 2 estagiários de desenvolvimento.",
    ],
  },
  {
    role: "Desenvolvedora Full Stack",
    company: "SEAD",
    period: "2023 – 2024",
    items: [
      "Desenvolvimento de aplicações web completas, atuando no Front-end e Back-end.",
      "Implementação de funcionalidades e regras de negócio com PHP, Laravel e JavaScript.",
      "Criação de interfaces responsivas com HTML, CSS, Bootstrap e Tailwind CSS.",
      "Desenvolvimento de novas soluções e manutenção de sistemas existentes.",
    ],
  },
  {
    role: "Estagiária de Desenvolvimento de Sistemas",
    company: "SEAD",
    period: "2023",
    items: [
      "Desenvolvimento e manutenção de interfaces web para sistemas institucionais.",
      "Atuação com Front-end e suporte técnico aos usuários.",
      "Contato com tecnologias, sistemas operacionais e conceitos de redes de computadores.",
    ],
  },
];

const StacksContent = () => (
  <div className="space-y-5">
    {STACKS.map(({ group, items }) => (
      <div key={group}>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--secondary-gray)]">
          {group}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-[#181818] px-4 py-1.5 text-sm text-[var(--ice-white)] transition-colors duration-300 hover:border-[var(--main-red)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const EducationContent = () => (
  <ul className="space-y-4">
    {EDUCATION.map(({ course, institution, period }) => (
      <li
        key={course}
        className="rounded-xl border border-white/5 bg-[#181818] p-4 transition-colors duration-300 hover:border-[var(--main-red)]"
      >
        <p className="font-semibold text-[var(--ice-white)]">{course}</p>
        <p className="text-sm text-[var(--secondary-gray)]">
          {institution} · {period}
        </p>
      </li>
    ))}
  </ul>
);

const ExperienceContent = () => (
  <ol className="relative ml-2 border-l border-white/10">
    {EXPERIENCES.map(({ role, company, period, items }) => (
      <li key={`${role}-${period}`} className="mb-8 ml-6 last:mb-0">
        <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--main-black)] bg-[var(--main-red)]" />
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--hover-red)]">
          {period}
        </p>
        <h3 className="font-semibold text-[var(--ice-white)]">
          {role} <span className="text-[var(--secondary-gray)]">· {company}</span>
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[var(--secondary-gray)] marker:text-[var(--main-red)]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </li>
    ))}
  </ol>
);

const TAB_DATA = [
  { id: "stacks", title: "Stacks", content: <StacksContent /> },
  { id: "educacao", title: "Educação", content: <EducationContent /> },
  { id: "experiencias", title: "Experiências", content: <ExperienceContent /> },
];

const AboutSection = () => {
  const [tab, setTab] = useState("stacks");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  const currentTab = TAB_DATA.find((t) => t.id === tab);

  return (
    <section id="about" className="text-[var(--ice-white)]">
      <div className="items-start gap-8 px-0 py-8 sm:py-16 md:grid md:grid-cols-2 xl:gap-16 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative md:sticky md:top-28"
        >
          <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[var(--main-red)] to-transparent opacity-20 blur-2xl" />
          <Image
            src={asset('/images/about-image.jpg')}
            alt="Delciane Pinheiro trabalhando"
            width={500}
            height={500}
            className="relative w-full rounded-2xl object-cover ring-1 ring-white/10"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 flex h-full flex-col md:mt-0"
        >
          <h2 className="mb-4 text-4xl font-bold text-[var(--text-white)]">
            Sobre mim
          </h2>
          <div className="space-y-4 text-base text-[var(--secondary-gray)] lg:text-lg">
            <p>
              Sou <span className="text-[var(--ice-white)]">Analista Desenvolvedora</span>,
              com experiência em desenvolvimento e manutenção de sistemas, levantamento de
              requisitos, análise de processos e gerenciamento de projetos de tecnologia.
              Atuo em todo o ciclo de desenvolvimento, desde a identificação das
              necessidades até a implementação e evolução das soluções, trabalhando com
              diferentes tecnologias e bancos de dados.
            </p>
            <p>
              Também tenho experiência na coordenação de atividades e gerenciamento de
              equipe, conciliando conhecimentos técnicos com organização, comunicação e
              visão de negócio. Sou uma profissional proativa, autodidata e comprometida
              com a busca por soluções que otimizem processos e gerem resultados.
            </p>
          </div>

          <div role="tablist" className="mt-8 flex flex-row border-b border-white/10">
            {TAB_DATA.map((t) => (
              <TabButton
                key={t.id}
                selectTab={() => handleTabChange(t.id)}
                active={tab === t.id}
              >
                {t.title}
              </TabButton>
            ))}
          </div>

          <div
            role="tabpanel"
            className={`mt-8 transition-opacity ${isPending ? "opacity-60" : "opacity-100"}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {currentTab.content}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";

/*
  - tag: categorias do filtro ("Todos" é automático, não precisa colocar)
  - techs: aparecem como etiquetas no card (opcional)
  - gitUrl / previewUrl: use null quando não houver — o botão some sozinho
*/
const projectsData = [
   {
    id: 1,
    title: "Nice Store",
    description: "Aplicação Full Stack de e-commerce desenvolvida com Laravel, com gerenciamento de produtos, criação de pedidos, cálculo automático de frete e integração com gateway de pagamento PIX.",
    image: "/images/projects/nice_store_project.png",
    tag: ["API", "Web"],
    techs: ["PHP", "Laravel"],
    gitUrl: "https://github.com/delcisp/nice-store",
    previewUrl: null,
  },
  
  {
    id: 2,
    title: "DiariaFácil",
    description:
      "Plataforma de contratação de serviços domésticos: o usuário encontra diaristas qualificadas, agenda serviços e realiza pagamentos de forma segura.",
    image: "/images/diariaFacil.png",
    tag: ["Web"],
    techs: ["PHP", "Laravel"],
    gitUrl: "https://github.com/delcisp/diariaFacil",
    previewUrl: null,
  },
  {
    id: 3,
    title: "Oka Studio",
    description:
      "Site institucional para o Oka Studio, estúdio de design e desenvolvimento web, com serviços, portfólio de projetos e seção de contato.",
    image: "/images/projects/new_oka_project.png",
    tag: ["Vibe Coding", "Web"],
    techs: ["Lovable"],
    gitUrl: "https://github.com/delcisp/oka-project",
    previewUrl: null, // TODO: coloque aqui o link do site publicado (com https://)
  },
  {
    id: 4,
    title: "Studio Daiana Pinheiro",
    description: "Site para o Studio Daiana Pinheiro.", // TODO: descrever melhor
    image: "",
    tag: ["Web"],
    techs: [],
    gitUrl: null,
    previewUrl: null,
  },
  {
    id: 5,
    title: "Amanda Pontes - Personal Trainer",
    description: "Site institucional para Amanda Pontes, personal trainer, com informações sobre serviços, planos de treino e contato.",
    image: "/images/projects/amanda_pontes_project.png",
    tag: ["Vibe Coding", "Web"],
    techs: ["Lovable"],
    gitUrl: "https://github.com/delcisp/nice-store",
    previewUrl: null,
  },

  {
    id: 6,
    title: "CRUD com React e Laravel",
    description:
      "Aplicação CRUD com front-end em React consumindo uma API construída em Laravel.",
    image: "",
    tag: ["Web"],
    techs: ["React", "Laravel"],
    gitUrl: "https://github.com/delcisp/crud-react-laravel",
    previewUrl: null,
  },
  {
    id: 7,
    title: "Delmodoro",
    description: "Timer no estilo Pomodoro para organizar ciclos de foco e pausa.",
    image: "",
    tag: ["Web"],
    techs: [],
    gitUrl: "https://github.com/delcisp/chronos-pomo",
    previewUrl: null,
  },
   {
    id: 8,
    title: "API de Delivery",
    description: "API de delivery com autenticação de usuários e operações CRUD.",
    image: "",
    tag: ["API"],
    techs: [],
    gitUrl: "https://github.com/delcisp/apidedelivery",
    previewUrl: null,
  },

  {
    id: 9,
    title: "Controle de entrada e saída - Reconhecimento Facial",
    description:
      "Sistema de controle de entrada e saída de pessoas com reconhecimento facial. Permite registrar entradas e saídas de forma rápida e segura, usando o rosto como autenticação.",
    image: "",
    tag: ["Desktop"],
    techs: ["Python"],
    gitUrl: "https://github.com/delcisp/backend_ponto",
    previewUrl: null,
  },
];

// Os filtros são gerados a partir dos próprios projetos
const TAGS = ["Todos", ...new Set(projectsData.flatMap((p) => p.tag))];
const DEFAULT_PROJECT_IMAGE = "/images/projects/default_project.png";
const ProjectsSection = () => {
  const [tag, setTag] = useState("Todos");

  const filteredProjects =
    tag === "Todos"
      ? projectsData
      : projectsData.filter((project) => project.tag.includes(tag));

  return (
    <section id="projects" className="py-8 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="mb-3 mt-4 text-4xl font-bold text-[var(--ice-white)]">
          Meus projetos
        </h2>
        <p className="mx-auto max-w-xl text-[var(--secondary-gray)]">
          Uma seleção de sistemas e sites que desenvolvi, do back-end à interface.
        </p>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-2 py-8 text-[var(--ice-white)]">
        {TAGS.map((name) => (
          <ProjectTag
            key={name}
            name={name}
            onClick={setTag}
            isSelected={tag === name}
          />
        ))}
      </div>

      <motion.ul layout className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.12 }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                imgUrl={project.image || "/images/projects/default_project.png"}
                gitUrl={project.gitUrl}
                previewUrl={project.previewUrl}
                techs={project.techs}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
};

export default ProjectsSection;

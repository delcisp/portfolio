"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { asset } from "../../lib/asset";

const projectsData = [
  {
    id: 10,
    title: "Deltask",
    description:
      "Gerenciador de tarefas com lista, Kanban, calendário e dashboard, e um assistente de IA que cria e organiza tarefas em português, pedindo confirmação antes de qualquer exclusão ou mudança em lote.",
    image: "/images/projects/deltask_project.png",
    tag: ["API", "Web"],
    techs: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Docker", "Gemini"],
    gitUrl: "https://github.com/delcisp/deltask",
    previewUrl: "https://deltask-9hub.onrender.com",
  },
  {
    id: 11,
    title: "DelMind",
    description:
      "Plataforma de gestão e análise de documentos com IA: envio de PDF, DOCX e TXT, organização em coleções e perguntas em linguagem natural com citação das páginas usadas. Arquitetura baseada em RAG, com OCR, embeddings e busca vetorial. A demo online mostra a interface com dados de exemplo.",
    image: "/images/projects/delmind_project.png",
    tag: ["Vibe Coding", "Web"],
    techs: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "pgvector", "Redis", "BullMQ", "Gemini", "Lovable"],
    gitUrl: "https://github.com/delcisp/delmind",
    previewUrl: "https://delmind.lovable.app/",
  },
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
    previewUrl: "https://oka-studio.lovable.app/"
  },
  {
    id: 4,
    title: "Studio Daiana Pinheiro",
    description: "Site institucional para o Studio Daiana Pinheiro, estúdio de estética.", 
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
    previewUrl: "https://amanda-pontes.app/",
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
                imgUrl={asset(project.image || "/images/projects/default_project.png")}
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

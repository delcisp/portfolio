import React from "react";
import Image from "next/image";
import {
  CodeBracketIcon,
  EyeIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import { asset } from '../../lib/asset';

const isExternal = (url) => /^https?:\/\//.test(url);

const linkProps = (url) =>
  isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};

const OverlayButton = ({ href, label, children }) => (
  <a
    href={href}
    aria-label={label}
    title={label}
    {...linkProps(href)}
    className="group/link flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--secondary-gray)] transition-all duration-300 hover:scale-110 hover:border-[var(--main-red)]"
  >
    <span className="h-8 w-8 text-[var(--secondary-gray)] transition-colors group-hover/link:text-white">
      {children}
    </span>
  </a>
);

const ProjectCard = ({ imgUrl, title, description, gitUrl, previewUrl, techs = [] }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/5 bg-[#181818] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--main-red)] hover:shadow-[0_0_30px_-12px_var(--main-red)]">
      <div className="relative h-52 overflow-hidden md:h-64">
        <Image
          src={imgUrl}
          alt={`Prévia do projeto ${title}`}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Overlay com ícones (desktop) */}
        {(gitUrl || previewUrl) && (
          <div className="absolute inset-0 hidden items-center justify-center gap-3 bg-[#181818]/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:flex">
            {gitUrl && (
              <OverlayButton href={gitUrl} label="Ver código no GitHub">
                <CodeBracketIcon />
              </OverlayButton>
            )}
            {previewUrl && (
              <OverlayButton href={previewUrl} label="Ver projeto online">
                <EyeIcon />
              </OverlayButton>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-4 py-5">
        <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
        <p className="text-[var(--secondary-gray)]">{description}</p>

        {techs.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {techs.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[var(--hover-red)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {/* Links em texto (celular, onde não existe hover) */}
        {(gitUrl || previewUrl) && (
          <div className="mt-auto flex gap-4 pt-4 text-sm md:hidden">
            {gitUrl && (
              <a href={gitUrl} {...linkProps(gitUrl)} className="flex items-center gap-1 text-[var(--ice-white)] hover:text-[var(--hover-red)]">
                <CodeBracketIcon className="h-4 w-4" /> Código
              </a>
            )}
            {previewUrl && (
              <a href={previewUrl} {...linkProps(previewUrl)} className="flex items-center gap-1 text-[var(--ice-white)] hover:text-[var(--hover-red)]">
                <ArrowTopRightOnSquareIcon className="h-4 w-4" /> Ver online
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;

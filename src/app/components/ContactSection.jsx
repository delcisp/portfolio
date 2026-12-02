"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { EnvelopeIcon, PaperAirplaneIcon } from "@heroicons/react/24/outline";

// TODO: troque pelos seus dados reais
const EMAIL = "seuemail@exemplo.com";
const GITHUB_URL = "https://github.com/delcisp";
const LINKEDIN_URL = "https://www.linkedin.com/in/delciane-pinheiro-0a819524b/";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const SOCIALS = [
  { label: "GitHub", href: GITHUB_URL, Icon: GithubIcon },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedinIcon },
  { label: "E-mail", href: `mailto:${EMAIL}`, Icon: EnvelopeIcon },
];

const inputClasses =
  "w-full rounded-lg border border-white/10 bg-[#181818] p-3 text-sm text-[var(--ice-white)] placeholder-[#6b7280] outline-none transition-colors focus:border-[var(--main-red)]";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Sem back-end: abre o app de e-mail da pessoa com tudo preenchido
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Contato pelo portfólio - ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative my-12 grid gap-8 py-16 md:my-16 md:grid-cols-2 md:gap-12">
      <div className="pointer-events-none absolute -left-10 top-1/3 h-72 w-72 rounded-full bg-[var(--main-red)] opacity-20 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <h2 className="mb-4 text-4xl font-bold text-[var(--ice-white)]">
          Vamos conversar?
        </h2>
        <p className="mb-6 max-w-md text-[var(--secondary-gray)]">
          Estou aberta a novas oportunidades e parcerias. Se você tem um projeto, uma
          vaga ou só quer trocar uma ideia, me mande uma mensagem — respondo o mais
          rápido possível.
        </p>
        <div className="flex gap-3">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#181818] text-[var(--secondary-gray)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--main-red)] hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 flex flex-col gap-4"
      >
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--ice-white)]">
            Seu nome
          </label>
          <input id="name" name="name" required value={form.name} onChange={handleChange} placeholder="Como posso te chamar?" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-medium text-[var(--ice-white)]">
            Assunto
          </label>
          <input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Vaga, projeto, parceria..." className={inputClasses} />
        </div>
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--ice-white)]">
            Mensagem
          </label>
          <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Escreva sua mensagem" className={`${inputClasses} resize-none`} />
        </div>
        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[var(--main-red)] via-[var(--hover-red)] to-[var(--main-red)] px-5 py-3 font-medium text-white transition-transform duration-300 hover:scale-[1.02]"
        >
          Enviar mensagem
          <PaperAirplaneIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </motion.form>
    </section>
  );
};

export default ContactSection;

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { asset } from '../../lib/asset';
const Footer = () => {
  return (
    <footer className="border-t border-white/10 text-[var(--secondary-gray)]">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-12">
        <Link href="#home" aria-label="Voltar ao topo">
          <Image src={asset('/images/logo-icon.svg')} alt="Logo" width={40} height={40} className="h-10 w-10" />
      
        </Link>
        <p className="text-center text-sm">
          © {new Date().getFullYear()} Delciane Pinheiro. Desenvolvido com Next.js e Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

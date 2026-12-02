import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Delciane Pinheiro | Desenvolvedora Full Stack",
  description:
    "Portfólio de Delciane Pinheiro, desenvolvedora full stack. Explore meus projetos, habilidades e experiências profissionais.",
  keywords: [
    "Delciane Pinheiro",
    "desenvolvedora full stack",
    "portfólio",
    "React",
    "Next.js",
    "PHP",
    "Laravel",
  ],
  authors: [{ name: "Delciane Pinheiro" }],
  openGraph: {
    title: "Delciane Pinheiro | Desenvolvedora Full Stack",
    description:
      "Projetos, habilidades e experiências de Delciane Pinheiro, desenvolvedora full stack.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} bg-[var(--main-black)] antialiased`}>
        {children}
      </body>
    </html>
  );
}

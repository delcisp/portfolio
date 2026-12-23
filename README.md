
README
 · MD
# Portfólio | Delciane Pinheiro
 
Portfólio pessoal de **Delciane Pinheiro**, desenvolvedora Full Stack. O site reúne apresentação, stacks, formação, experiência e uma seleção de projetos, com filtro por categoria e animações.
 
🔗 **Acesse:** [delcisp.github.io/portfolio](https://delcisp.github.io/portfolio/)
 
---
 
## Sobre o projeto
 
Single page desenvolvida com **Next.js (App Router)** e exportada como **site estático**, publicado no **GitHub Pages**. O deploy é automático: a cada `push` na branch `main`, o GitHub Actions gera o build e publica o site.
 
### Seções
 
- **Início:** apresentação com texto animado e botões para o LinkedIn e o download do currículo em português ou inglês.
- **Sobre mim:** abas de Stacks, Formação e Experiência.
- **Projetos:** galeria com filtro por categoria (Todos, API, Web, Vibe Coding e Desktop), com links para o código e para o site de cada projeto.
- **Contato:** formulário e links de contato.
 
## Tecnologias
 
| Área | Ferramentas |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) e [React 18](https://react.dev/) |
| Estilização | [Tailwind CSS](https://tailwindcss.com/) |
| Animações | [Framer Motion](https://www.framer.com/motion/) e [React Type Animation](https://www.npmjs.com/package/react-type-animation) |
| Ícones | [Heroicons](https://heroicons.com/) |
| Deploy | GitHub Actions e GitHub Pages |
 
## Como rodar localmente
 
**Pré-requisitos:** Node.js 20 (LTS) e npm.
 
```bash
# 1. Clone o repositório
git clone https://github.com/delcisp/portfolio.git
cd portfolio
 
# 2. Instale as dependências
npm install
 
# 3. Inicie o servidor de desenvolvimento
npm run dev
```
 
Abra [http://localhost:3000](http://localhost:3000) no navegador. Em desenvolvimento o site abre na raiz, mas o `basePath` (`/portfolio`) só vale para o build publicado, então se algo não carregar, confira o `next.config.js`.
 
### Scripts
 
| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o site estático na pasta `out/` |
| `npm run lint` | Executa o ESLint |
 
## Estrutura
 
```
portfolio/
├── .github/workflows/deploy.yml   # Deploy automático no GitHub Pages
├── public/
│   ├── images/                    # Imagens do site e dos projetos
│   ├── cv.pdf                     # Currículo em português
│   └── resume.pdf                 # Currículo em inglês
├── src/
│   ├── app/
│   │   ├── components/            # Navbar, Hero, About, Projects, Contact, Footer...
│   │   ├── layout.js              # Layout e metadados
│   │   ├── page.js                # Página principal
│   │   └── globals.css            # Estilos globais e variáveis de cor
│   └── lib/
│       └── asset.js               # Helper que adiciona o basePath aos caminhos
├── next.config.js
└── tailwind.config.js
```
 
## Deploy no GitHub Pages
 
O projeto usa exportação estática, configurada no `next.config.js`:
 
```js
const basePath = '/portfolio';
 
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
 
export default nextConfig;
```
 
Como o site fica em `/portfolio`, caminhos de arquivos da pasta `public/` (imagens e currículo) precisam passar pelo helper `asset()`:
 
```jsx
import { asset } from '../../lib/asset';
 
<Image src={asset('/images/hero-image.png')} alt="..." width={500} height={300} />
<a href={asset('/cv.pdf')} download>Download CV</a>
```
 
Sem o helper, o navegador procura o arquivo na raiz do domínio e retorna erro 404.
 
### Fluxo de publicação
 
1. `git push` na branch `main`.
2. O workflow `.github/workflows/deploy.yml` instala as dependências, roda `npm run build` e envia a pasta `out/` para o GitHub Pages.
3. Em poucos minutos o site é atualizado.
 
Nas configurações do repositório (**Settings → Pages**), a opção **Source** deve estar em **GitHub Actions**.
 
## Autora
 
**Delciane Pinheiro** — Desenvolvedora Full Stack
 
- GitHub: [@delcisp](https://github.com/delcisp)
- LinkedIn: (https://www.linkedin.com/in/delciane-pinheiro-0a819524b/)
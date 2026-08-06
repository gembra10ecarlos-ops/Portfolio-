# Portfólio - João Igor

Portfólio profissional com design editorial minimalista, contendo páginas de Início, Sobre, Projetos, Habilidades e Contato.

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

Para parar o servidor, pressione `Ctrl + C` no terminal.

## Como publicar no GitHub Pages

### Opção 1: Deploy automático com GitHub Actions (recomendado)

1. Crie um repositório no GitHub: https://github.com/new
2. Faça push do projeto:

```bash
git init
git add .
git commit -m "Primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/portfolio-joao-igor.git
git push -u origin main
```

3. No GitHub, vá em **Settings → Pages** e selecione a source como **GitHub Actions**
4. O workflow em `.github/workflows/deploy.yml` vai fazer o deploy automaticamente a cada push na branch `main`

### Opção 2: Deploy manual com gh-pages

```bash
npm install -g gh-pages
npm run deploy
```

## Tecnologias

- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Wouter (rotas com hash para GitHub Pages)
- Vite

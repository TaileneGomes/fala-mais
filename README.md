# Fala+ — Sua voz. Sua evolução.

Projeto inicial em React + Vite, preparado para evoluir para um aplicativo PWA de treinamento de comunicação com recursos de IA.

## Requisitos

- Node.js em versão LTS
- VS Code
- Conexão com a internet para instalar as dependências

## Como abrir e executar

1. Extraia o arquivo ZIP.
2. Abra no VS Code a pasta que você extraiu — é a pasta que contém diretamente o arquivo `package.json`.
3. Abra o terminal integrado: **Terminal → Novo Terminal**.
4. Instale as dependências:

   ```bash
   npm install
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Abra no navegador o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Verificar se a versão de produção compila

```bash
npm run build
```

Se terminar sem erros, a pasta `dist/` será criada.

## Estrutura

```text
FalaMais/
├── public/
│   └── brand/
│       └── fala-plus.svg
├── src/
│   ├── components/
│   │   ├── AppShell.jsx
│   │   └── Sidebar.jsx
│   ├── data/
│   │   ├── mockData.js
│   │   └── lessonDetails.js
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Courses.jsx
│   │   ├── Practice.jsx
│   │   └── Profile.jsx
│   ├── styles/
│   │   ├── brand.css
│   │   └── app.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## O que já funciona nesta base

- Navegação entre painel, cursos, prática, simulador, trilha de 21 dias e perfil.
- Interface responsiva com identidade visual Fala+.
- Conteúdo demonstrativo para validar o protótipo.
- 4 cursos (24 aulas) com conteúdo aprofundado: objetivo, texto completo, pontos-chave, exemplo fraco x forte, modelo para adaptar, erro comum e quiz rápido em cada aula. A grade segue práticas consolidadas de cursos de oratória (fundamentos → estrutura → voz/corpo/presença → aplicação, com prática gravada e autoavaliação), com textos originais do projeto.
- Progresso real (salvo no navegador) refletido no painel e nos cursos.
- Exercício de cada aula abre direto na tela de prática.
- Tela de prática com cronômetro sincronizado à gravação local, transcrição da fala pelo reconhecimento de voz do navegador (quando houver suporte) e feedback de ritmo, vícios de linguagem e pausas, com histórico de métricas no aparelho e autoavaliação rápida.
- Simulador de entrevista, reunião, apresentação e perguntas difíceis, com tempo para pensar e resposta gravada com feedback.
- Trilha de 21 dias com um desafio por dia e contagem de dias seguidos.
- Ouvir as aulas em áudio com a voz do próprio aparelho.
- Avaliação final de 10 questões por curso (aprovação com 7+), liberando certificado com nota, carga horária e código de verificação para baixar ou compartilhar.
- Diagnóstico inicial de 5 perguntas que recomenda o curso ideal, flashcards de revisão, apostila do curso em PDF, ouvir o exemplo modelo, busca/filtros de cursos, avaliação das aulas, XP, medalhas e gráfico de evolução do ritmo.

## O que ainda NÃO está conectado

Esta é uma base de interface/protótipo, não o produto comercial completo.

- Login e cadastro reais.
- Banco de dados Supabase.
- Envio seguro e armazenamento de áudios.
- Análise por IA (a transcrição atual é a do navegador, sem servidor próprio).
- Assinaturas e pagamentos.
- Políticas de privacidade, consentimento e exclusão de dados.

Não insira dados reais ou sensíveis nesta versão de demonstração.

## Publicar e testar no celular

O app é um PWA instalável e já está publicado na Vercel:
<https://fala-mais-two.vercel.app> — a cada push na `main`, a Vercel
republica automaticamente. Também há um workflow de GitHub Pages
(`.github/workflows/pages.yml`) como alternativa.

Para instalar no celular: abra o link no Chrome do Android e toque em
**⋮ → Adicionar à tela inicial** (ou **Instalar app**).

## Supabase

O cliente opcional está em `src/lib/supabase.js`. Para configurar futuramente:

1. Copie `.env.example` para `.env.local`.
2. Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` com os dados do projeto Supabase.
3. Reinicie o servidor Vite.

A chave `service_role` nunca deve ser usada no navegador. Operações privilegiadas e chamadas a serviços de IA devem passar por backend/Edge Functions.

## Próxima etapa recomendada

Validar as telas e a navegação. Depois, implementar autenticação e banco de dados com RLS antes de adicionar gravações persistentes e IA.

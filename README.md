# Portfólio — Caico Santos

Portfólio pessoal de **Caico Santos**, focado em desenvolvimento, inteligência artificial e automação. O site reúne os projetos que construo na prática — agentes com IA, automações com n8n e interfaces web — cada um com descrição, tecnologias e link para o repositório.

Estou em busca de oportunidade júnior em IA e automação, e aprendo construindo: cada projeto aqui nasceu de um problema real, foi testado de ponta a ponta e está documentado no GitHub.

- GitHub: [github.com/CaicoSantos](https://github.com/CaicoSantos)
- LinkedIn: [linkedin.com/in/caíco-santos](https://linkedin.com/in/caíco-santos/)

### Portfólio no ar
<img src="./src/img/portifolio2.png" alt="site-portifolio">


## Páginas do site

O site não usa rolagem única: cada menu é uma página separada. Só uma página fica visível por vez, e a navegação é feita por hash na URL.

| Página | Endereço | O que tem |
| --- | --- | --- |
| Início | `#inicio` | Apresentação e atalhos para as outras páginas |
| Projetos | `#projetos` | Projetos construídos e próximos projetos |
| Habilidades | `#habilidades` | Automação e IA, dados e desenvolvimento |
| Sobre mim | `#sobre` | Quem sou e o que estou buscando |
| Contato | `#contato` | LinkedIn e GitHub |

### Como a navegação funciona

- **No HTML**, cada página é uma seção separada, identificada com `data-page` — por exemplo, `data-page="projetos"`. Só a página ativa fica visível; as outras ficam escondidas.
- **No JavaScript**, um roteador escuta os cliques no menu e as mudanças de hash (`hashchange`): ele esconde a página atual, mostra a página clicada, atualiza o título da aba, marca o link ativo no menu e volta para o topo.
- Como a página está no hash, dá para abrir o site direto numa página — por exemplo, terminando a URL com `#projetos` — e usar os botões voltar e avançar do navegador entre as páginas.

## Projetos

### Agente de Vagas do LinkedIn

Agente que lê os alertas de vagas do LinkedIn que chegam no Gmail, usa o Google Gemini para extrair os dados de cada vaga — título, empresa, local, descrição e salário — e dar uma nota de 0 a 100 com o motivo, e salva tudo organizado no Supabase, na tabela `vagas`, para revisão.

Fluxo: Gmail → Loop Over Items no n8n → Google Gemini → Supabase.

- Repositório: [github.com/CaicoSantos/agente-de-vagas-n8n](https://github.com/CaicoSantos/agente-de-vagas-n8n)
- Tecnologias: n8n, Gmail API, Google Gemini, Supabase, JSON e APIs REST

### Agente de NOC com IA (AIOps)

Agente que recebe alertas por webhook, usa o Google Gemini para classificar a severidade (P1 a P4), indicar a causa provável e sugerir o próximo passo, salva o incidente no Supabase, na tabela `public.incidentes`, e avisa no Telegram com a mensagem formatada em HTML.

Fluxo: Webhook POST `aiops-alerta` no n8n → Google Gemini → Supabase → Telegram.

- Repositório: [github.com/CaicoSantos/Agente-de-NOC](https://github.com/CaicoSantos/Agente-de-NOC)
- Tecnologias: n8n, webhook, Google Gemini, Supabase, SQL e Telegram API

### Painel de Incidentes NOC

Painel web com os KPIs, os gráficos por severidade e categoria e a tabela com busca e filtros dos 30 incidentes da base (INC-001 a INC-030): 26 resolvidos, MTTR de 2,07 horas e 96,2% dentro do SLA.

- Painel no ar: [caicosantos.github.io/painel-noc-caico](https://caicosantos.github.io/painel-noc-caico/)
- Repositório: [github.com/CaicoSantos/painel-noc-caico](https://github.com/CaicoSantos/painel-noc-caico)
- Tecnologias: HTML, CSS e JavaScript

> Cada projeto tem o seu próprio repositório. O link do painel fica só no Painel de Incidentes NOC, e o Agente de NOC fica só com o repositório dele.

### Próximos projetos

Em breve, um por vez, nesta ordem:

1. **Atendente de WhatsApp com RAG** — atendimento no WhatsApp que responde a partir de uma base de conhecimento.
2. **Chatbot RAG com Supabase** — chat que responde perguntas consultando documentos guardados no Supabase.
3. **Agente multi-tarefas com memória** — agente que executa várias tarefas lembrando do contexto das conversas.

## Habilidades

| Grupo | Tecnologias |
| --- | --- |
| Automação e IA | n8n, Google Gemini, APIs REST, webhooks e JSON |
| Dados | Supabase, SQL e PostgreSQL |
| Desenvolvimento | JavaScript, HTML, CSS, Python (básico), Git e GitHub |

## Tecnologias do site

- **HTML** — estrutura das cinco páginas, cada uma numa seção com `data-page`
- **CSS** — visual, layout responsivo e menu mobile, em arquivo separado
- **JavaScript** — roteador de páginas por hash, menu mobile, ano automático no rodapé e contadores dos KPIs dos projetos

O código é entregue separado em HTML, CSS e JS — nada de arquivo único — para facilitar a leitura, a manutenção e o versionamento no GitHub.

## Estrutura do repositório

```text
portfolio/
├── index.html
├── README.md
├── images/
│   └── portfolio.png      # print do portfólio no ar
└── src/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

- `index.html` — na raiz do repositório, com as cinco páginas do site
- `src/css/style.css` — todos os estilos do site
- `src/js/script.js` — roteador de páginas por hash e demais comportamentos

## Como rodar localmente

Não é preciso instalar nada, nem configurar servidor ou banco de dados.

**Opção 1 — abrir o arquivo direto**

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` no navegador.

**Opção 2 — servir com um servidor local**

Na pasta do projeto, rode um dos comandos abaixo e acesse o endereço indicado no navegador:

```bash
# Com Python
python -m http.server 8000
```

```bash
# Com Node.js
npx serve .
```

Depois, acesse `http://localhost:8000` (Python) ou o endereço exibido pelo `serve`. Para testar as páginas, troque o final da URL: `#projetos`, `#habilidades`, `#sobre` ou `#contato`.

## Como publicar no GitHub Pages

1. Envie os arquivos para o repositório no GitHub, com o `index.html` na raiz:

   ```bash
   git add .
   git commit -m "Atualiza portfólio"
   git push origin main
   ```

2. No GitHub, abra o repositório e vá em **Settings** > **Pages**.
3. Em **Build and deployment**, deixe a origem em **Deploy from a branch**.
4. Em **Branch**, escolha **main** e a pasta **/ (root)**, e clique em **Save**.
5. Aguarde alguns minutos e acesse o site publicado. A cada novo `push` na branch `main`, o site é atualizado automaticamente.

## Sobre mim

Sou o **Caico Santos** e estou construindo minha carreira em desenvolvimento, IA e automação. Meu foco de estudo e prática é: n8n a fundo (webhooks, APIs REST, JSON e tratamento de erros), Supabase e SQL, Python básico para chamar APIs de IA, IA generativa aplicada e Git.

Aprendo construindo projetos reais e documentando cada passo — os três projetos deste portfólio são o resultado disso até aqui, e os próximos já estão na fila.

## Contato

- LinkedIn: [linkedin.com/in/caíco-santos](https://linkedin.com/in/caíco-santos/)
- GitHub: [github.com/CaicoSantos](https://github.com/CaicoSantos)

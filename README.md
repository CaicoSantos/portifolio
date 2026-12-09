# Painel de Incidentes NOC

Visão consolidada dos incidentes tratados pelo NOC (Network Operations Center) e classificados pelo Agente de NOC com IA (AIOps). O painel reúne os KPIs do período, gráficos de distribuição e a tabela completa dos incidentes, com busca e filtros.

Os dados são os 30 registros reais da base `public.incidentes`, no Supabase, importados do controle `controle_incidentes_noc.xlsx`, referentes ao período de **16 de novembro a 09 de dezembro de 2026** (INC-001 a INC-030).

## Demonstração

Painel no ar: [caicosantos.github.io/painel-noc-caico](https://caicosantos.github.io/painel-noc-caico/)

## Prints

Espaços reservados para as imagens do projeto. Para elas aparecerem aqui, é só subir os arquivos com esses nomes exatos na pasta `images`, na raiz do repositório. Enquanto os arquivos não forem enviados, o GitHub mostra o lugar da imagem vazio — isso é esperado, o espaço já está pronto.

Antes de subir, confira que nos prints não aparece nenhuma chave, token ou senha.

### Painel no ar

![Painel no ar] <img src="./src/img/portifolio.png" alt="foto-do-painel">

## KPIs do período

| Indicador | Valor |
| --- | ---: |
| Total de incidentes | 30 |
| Resolvidos | 26 |
| Em aberto | 4 |
| MTTR | 2,07 horas |
| Dentro do SLA | 96,2% |

Dos 26 incidentes resolvidos, 25 ficaram dentro do SLA. O único estouro foi o **INC-011**, com 3,25 horas, acima do alvo de 2 horas.

Os 4 incidentes em aberto estão assim: 2 em andamento, 1 aguardando operadora e 1 aberto.

## Distribuição dos incidentes

### Por severidade

| Severidade | Quantidade |
| --- | ---: |
| P1 — Crítico | 8 |
| P2 — Alto | 9 |
| P3 — Médio | 9 |
| P4 — Baixo | 4 |
| **Total** | **30** |

### Por categoria

| Categoria | Quantidade |
| --- | ---: |
| Rede | 7 |
| Link / Operadora | 5 |
| Servidor / DB | 5 |
| Cloud / Aplicação | 5 |
| Segurança | 4 |
| Infra / Energia | 3 |
| Monitoramento | 1 |
| **Total** | **30** |

## Como funciona

Este painel é a camada de visualização do projeto **Agente de NOC com IA (AIOps)**. Novos alertas entram pelo fluxo automatizado e passam a fazer parte da base de incidentes:

1. **Webhook no n8n** — um alerta chega por requisição POST no webhook `aiops-alerta`.
2. **Classificação com Google Gemini** — a IA classifica a severidade, indica a causa provável e sugere o próximo passo.
3. **Registro no Supabase** — o incidente classificado é salvo na tabela `public.incidentes`.
4. **Aviso no Telegram** — a equipe recebe a notificação formatada, com Parse Mode HTML.

O fluxo foi validado de ponta a ponta com os testes INC-031, INC-032 e INC-033, recebidos, classificados, salvos e notificados com sucesso.

## Funcionalidades do painel

- Cartões de KPI com total de incidentes, resolvidos, em aberto, MTTR e percentual dentro do SLA
- Gráficos de distribuição por severidade e por categoria
- Fluxo do AIOps em 4 etapas, do webhook ao aviso no Telegram
- Tabela com todos os incidentes, com ticket, início, severidade, ativo/serviço, categoria, status, responsável e causa raiz/observações
- Busca por texto e filtros por severidade, categoria e status, com atualização na hora
- Destaque para o incidente com SLA estourado (INC-011)
- Layout responsivo: no celular, a tabela é exibida em cartões, um incidente por bloco
- Tema claro e escuro, conforme a preferência do sistema

## Estrutura de pastas

```text
painel-noc-caico/
├── index.html
├── README.md
├── images/
│   ├── painel.png
│   └── workflow-aiops.png
└── src/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

- `index.html` — estrutura da página: barra superior, título, KPIs, gráficos, fluxo do AIOps e tabela
- `src/css/style.css` — visual da página, cores, cartões, gráficos, responsivo e temas claro/escuro
- `src/js/script.js` — dados dos 30 incidentes no array `INCIDENTS` e a função `render()`, que monta as linhas da tabela e aplica busca e filtros

## Como rodar localmente

Não é preciso instalar nada, nem configurar servidor ou banco de dados. Os dados já estão no JavaScript do painel.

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

Depois, acesse `http://localhost:8000` (Python) ou o endereço exibido pelo `serve`.

## Como publicar no GitHub Pages

1. Envie os arquivos para o repositório no GitHub, com o `index.html` na raiz:

   ```bash
   git add .
   git commit -m "Atualiza painel de incidentes NOC"
   git push origin main
   ```

2. No GitHub, abra o repositório e vá em **Settings** > **Pages**.
3. Em **Build and deployment**, deixe a origem em **Deploy from a branch**.
4. Em **Branch**, escolha **main** e a pasta **/ (root)**, e clique em **Save**.
5. Aguarde alguns minutos e acesse o painel publicado. A cada novo `push` na branch `main`, o site é atualizado automaticamente.

## Tecnologias

- **HTML** — estrutura da página
- **CSS** — visual, responsivo e temas claro/escuro
- **JavaScript** — dados dos incidentes, montagem da tabela e filtros
- **n8n** — automação do fluxo, a partir do webhook `aiops-alerta`
- **Supabase** — banco de dados, tabela `public.incidentes`
- **Google Gemini** — classificação de severidade, causa provável e próximo passo
- **Telegram** — notificação dos novos incidentes para a equipe

## Autor

**Caico Santos**

- GitHub: CaicoSantos
- LinkedIn: [linkedin.com/in/caíco-santos](https://linkedin.com/in/caíco-santos/)

# Mesa Aberta

[![CI/CD](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/ci.yml/badge.svg)](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/ci.yml)
[![Monitoramento](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/monitor.yml/badge.svg)](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/monitor.yml)
[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=MuriloGhizzi_Mesa-Aberta&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=MuriloGhizzi_Mesa-Aberta)

Guia de restaurantes com busca, filtros e lista de favoritos.

🔗 **Aplicação publicada:** https://muriloghizzi.github.io/Mesa-Aberta/

---

## 1. Sobre o projeto

A **Mesa Aberta** é uma Single Page Application (SPA) que reúne restaurantes, cafés, bares e outros estabelecimentos de alimentação em um só lugar. O usuário pode buscar por nome, tipo de cozinha ou bairro, filtrar por categoria e faixa de preço, ordenar os resultados, ver os detalhes de cada lugar e salvar seus favoritos.

O projeto foi desenvolvido como trabalho final da disciplina de **Integração Contínua**. O foco não é a complexidade da aplicação, mas o processo automatizado que a envolve: versionamento com branches e Pull Requests, pipeline de CI/CD com testes, qualidade e segurança, deploy automático e monitoramento da aplicação publicada.

Os dados são estáticos (arquivo JSON) e **todos os estabelecimentos, notas e telefones são fictícios**.

## 2. Serviço proposto

Decidir onde comer costuma exigir abrir vários aplicativos, redes sociais e sites diferentes para descobrir o que está aberto, quanto custa e se o lugar tem boas avaliações. A Mesa Aberta concentra essas informações em uma interface simples e rápida, com filtros que ajudam a chegar a uma decisão em poucos cliques.

**Público-alvo:** moradores que querem descobrir novos lugares, visitantes e turistas, grupos e famílias com preferências específicas e donos de restaurantes que desejam divulgar seus estabelecimentos.

**Monetização prevista** (não implementada):

- **Anúncios display** nos espaços já reservados na interface (componente `AdSlot`);
- **Destaque pago**: restaurantes patrocinados com selo “Patrocinado” e posição privilegiada;
- **Plano para estabelecimentos**: perfil completo com fotos, cardápio e estatísticas;
- **Comissão por reservas ou pedidos** em versões futuras.

## 3. Funcionalidades

- **Página inicial** com busca rápida, categorias e os restaurantes mais bem avaliados;
- **Explorar** com busca por texto (sem diferenciar acentos), filtro por categoria e faixa de preço, e ordenação por nota, número de avaliações, preço ou nome;
- **Filtros na URL**, permitindo compartilhar uma busca e usar o botão “voltar” do navegador;
- **Página de detalhes** de cada restaurante (horário, telefone, destaques);
- **Favoritos** salvos no navegador (`localStorage`);
- **Espaços de anúncio** e selo “Patrocinado”;
- Navegação entre páginas sem recarregar (React Router) e página de “não encontrado”;
- Layout responsivo e com atenção à acessibilidade (rótulos, foco visível, `aria-live`).

## 4. Tecnologias utilizadas

| Área | Tecnologia |
|---|---|
| Aplicação | React 18, React Router 7, JavaScript (ES Modules), HTML5, CSS3 |
| Build | Vite 8 |
| Testes e cobertura | Vitest + `@vitest/coverage-v8` |
| Lint | ESLint 10 (com regras para React Hooks) |
| Análise estática e SAST | SonarQube Cloud |
| Segurança | npm audit, Gitleaks, Dependabot, GitHub Secret Scanning |
| CI/CD e monitoramento | GitHub Actions |
| Hospedagem | GitHub Pages |
| Versionamento | Git e GitHub (branches, Pull Requests e tags) |

## 5. Arquitetura da aplicação

A aplicação é 100% front-end: não há backend. Os dados vêm de um arquivo JSON empacotado no build, e os favoritos ficam no `localStorage` do navegador.

```
mesa-aberta/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml          # pipeline de CI/CD
│   │   └── monitor.yml     # monitoramento (health check agendado)
│   └── dependabot.yml      # atualização automática de dependências
├── docs/evidencias/        # capturas de tela das execuções
├── public/                 # arquivos estáticos (favicon)
├── scripts/
│   └── spa-fallback.js     # cria o 404.html para as rotas da SPA no GitHub Pages
├── src/
│   ├── components/         # componentes reutilizáveis (Header, Cartao, AdSlot...)
│   ├── data/               # base de restaurantes em JSON (+ teste de integridade)
│   ├── hooks/              # hooks personalizados (useFavoritos)
│   ├── pages/              # uma página por rota
│   ├── utils/              # regras de negócio puras (busca, favoritos, formatação) + testes
│   ├── App.jsx             # definição das rotas
│   ├── main.jsx            # ponto de entrada
│   └── styles.css          # estilos globais
├── eslint.config.js
├── sonar-project.properties
├── vite.config.js          # build, base do GitHub Pages e configuração dos testes
└── package.json
```

As regras de negócio (busca sem acentos, filtros, ordenação e alternância de favoritos) ficam em `src/utils/`, separadas da interface. Assim elas podem ser testadas sem renderizar componentes.

```mermaid
flowchart LR
    U[Usuário] --> R[React Router]
    R --> P[Páginas<br/>Home, Explorar, Detalhe, Favoritos, Sobre]
    P --> C[Componentes]
    P --> L[Regras de negócio<br/>src/utils]
    L --> D[(restaurantes.json)]
    P --> H[useFavoritos] --> S[(localStorage)]
```

## 6. Estratégia de branches e versionamento

O projeto usa o **GitHub Flow**, uma estratégia simples e adequada a um projeto com entrega contínua:

- **`main`**: sempre contém a versão estável, que é a versão publicada. É **protegida**: não aceita push direto, e o merge só é permitido por Pull Request com o pipeline aprovado.
- **Branches de trabalho**, curtas e criadas a partir da `main`:
  - `feature/...`: novas funcionalidades;
  - `fix/...`: correções;
  - `ci/...`: mudanças no pipeline;
  - `docs/...`: documentação.
- **Pull Request**: toda mudança volta para a `main` por PR. O pipeline roda automaticamente no PR (qualidade, testes, segurança e build). Se algo falhar, o merge fica bloqueado.
- **Deploy**: ao fazer o merge na `main`, o pipeline roda de novo e publica a nova versão.

```
main ────●──────────────●──────────────●─────► (publicada)
          \            / \            /
feature/x  ●──●──●────●   ●──●──●────●   ci/y
             (PR: CI ✓)     (PR: CI ✓)
```

**Versionamento:**

- **Commits** seguem o padrão *Conventional Commits* (`feat:`, `fix:`, `ci:`, `docs:`, `test:`, `chore:`), o que deixa o histórico legível.
- **Versões** seguem o *Versionamento Semântico* (`MAJOR.MINOR.PATCH`), registrado no `package.json`.
- Cada entrega é marcada com uma **tag** e uma **Release** no GitHub (ex.: `v1.0.0`).

## 7. Pipeline CI/CD

Ferramenta: **GitHub Actions** (`.github/workflows/ci.yml`).

**Quando executa:**

| Evento | O que acontece |
|---|---|
| Pull Request para a `main` | Valida (qualidade, testes, segurança e build), **sem publicar** |
| Push/merge na `main` | Valida **e publica** no GitHub Pages |
| Manual (*Run workflow*) | Mesmo comportamento do push |

**Fluxo:**

```mermaid
flowchart LR
    A[Commit / PR] --> Q
    A --> S
    subgraph Q[Qualidade e testes]
      direction TB
      q1[npm ci] --> q2[ESLint] --> q3[Testes Vitest] --> q4[Cobertura ≥ 80%] --> q5[SonarQube + Quality Gate]
    end
    subgraph S[Segurança]
      direction TB
      s1[npm audit] --> s2[Gitleaks]
    end
    Q --> B[Build e artefato<br/>dist/]
    S --> B
    B -->|somente na main| D[Deploy<br/>GitHub Pages]
    D --> V[Verificação da publicação]
```

| Job | Etapas | Interrompe o pipeline se... |
|---|---|---|
| **Qualidade e testes** | `npm ci` → `npm run lint` → `npm test` → `npm run coverage` → SonarQube Scan | houver erro de lint, teste falhando, cobertura abaixo de 80% ou Quality Gate reprovado |
| **Segurança** | `npm audit --audit-level=high` → Gitleaks | houver dependência com vulnerabilidade alta/crítica ou segredo no histórico |
| **Build e artefato** | `npm ci` → `npm run build` → upload do artefato | o build falhar (roda **somente se os dois jobs anteriores passarem**) |
| **Deploy** | publica o artefato no GitHub Pages → verifica se o site responde | (roda **somente em push na `main`** e com o build aprovado) |

Os jobs **Qualidade** e **Segurança** rodam em paralelo para economizar tempo. Qualquer falha relevante interrompe o pipeline antes do build, e por isso **uma versão inválida nunca é publicada**.

## 8. Testes automatizados

Ferramenta: **Vitest**, o executor de testes nativo do ecossistema Vite.

| Arquivo | O que verifica |
|---|---|
| `src/utils/busca.test.js` | busca sem diferenciar acentos, busca por bairro, filtros de categoria e preço, combinação de filtros, as quatro ordenações e que a lista original não é alterada |
| `src/utils/favoritos.test.js` | adicionar e remover favoritos sem alterar a lista original |
| `src/utils/formatacao.test.js` | exibição da faixa de preço (`$`, `$$`, `$$$`) |
| `src/data/restaurantes.test.js` | integridade da base de dados: ids únicos, campos obrigatórios, preço entre 1 e 3 e nota entre 0 e 5 |

**Cobertura:** gerada por `@vitest/coverage-v8` sobre as regras de negócio (`src/utils`). O `vite.config.js` define um **mínimo de 80%** de linhas, funções, ramos e instruções: abaixo disso, o comando falha e o pipeline para. O relatório `coverage/lcov.info` é enviado ao SonarQube.

```bash
npm test            # executa os testes
npm run coverage    # testes + relatório de cobertura
```

## 9. Qualidade de código

**Lint: ESLint** (`eslint.config.js`)

- regras recomendadas do JavaScript e dos React Hooks;
- `no-unused-vars`, `no-console` e `eqeqeq` como erro;
- executado com `--max-warnings=0`: qualquer aviso também reprova o pipeline.

**Análise estática: SonarQube Cloud** (`sonar-project.properties`)

- analisa bugs, code smells, duplicação, vulnerabilidades, *security hotspots* e cobertura;
- a etapa usa a action oficial `SonarSource/sonarqube-scan-action`;
- com `sonar.qualitygate.wait=true`, o pipeline **aguarda o resultado do Quality Gate** e falha se ele for reprovado. É o critério automatizado de qualidade do projeto.

## 10. Segurança

| Requisito | Ferramenta | Como funciona | Por que foi escolhida |
|---|---|---|---|
| Análise de dependências e identificação de vulnerabilidades | **npm audit** (job Segurança) | Consulta o banco de vulnerabilidades do npm para todas as dependências do `package-lock.json` e **reprova o pipeline** se houver falha alta ou crítica | Já vem com o npm, sem instalação ou conta extra |
| Segurança da cadeia de suprimentos | **Dependabot** (`.github/dependabot.yml`) + `npm ci` | O Dependabot abre PRs semanais atualizando dependências npm e as actions do pipeline. O `npm ci` instala exatamente as versões travadas no `package-lock.json` | Nativo do GitHub e gratuito; os PRs passam pelo mesmo pipeline antes do merge |
| SAST | **SonarQube Cloud** | Analisa o código-fonte em busca de vulnerabilidades e *security hotspots* (ex.: XSS, uso inseguro de APIs) | Já usado para qualidade, então cobre SAST sem adicionar outra ferramenta |
| Secret scanning | **Gitleaks** (no pipeline) + **GitHub Secret Scanning / Push Protection** | O Gitleaks varre **todo o histórico de commits** e reprova o pipeline se encontrar tokens ou senhas. O Push Protection do GitHub bloqueia o push antes de o segredo chegar ao repositório | Duas camadas: prevenção (no push) e detecção (no CI) |
| Uso adequado de secrets e variáveis | **GitHub Secrets** + `permissions` mínimas | O token do SonarQube fica no secret `SONAR_TOKEN`, lido como `${{ secrets.SONAR_TOKEN }}`. Cada workflow recebe só as permissões de que precisa (ex.: apenas o job de deploy pode escrever no Pages) | Princípio do menor privilégio |
| Ausência de credenciais no código | Gitleaks + revisão por PR | Nenhuma credencial é versionada. `.env` está no `.gitignore` | — |

Durante a configuração, o `npm audit` encontrou **vulnerabilidades altas e críticas** nas versões antigas de React Router, Vite e Vitest. O pipeline teria sido bloqueado. As dependências foram atualizadas, e hoje o audit retorna **0 vulnerabilidades**. Isso mostra a etapa funcionando na prática.

## 11. Build e artefatos

- **Como o build é feito:** `npm run build` executa o `vite build`, que compila o JSX, junta e minifica o JavaScript e o CSS e gera nomes de arquivo com *hash* para cache. Em seguida, `scripts/spa-fallback.js` copia o `index.html` para `404.html`.
- **O que compõe o artefato** (pasta `dist/`):

  ```
  dist/
  ├── index.html          # página única da SPA
  ├── 404.html            # cópia do index.html: permite abrir rotas como /explorar diretamente
  ├── favicon.svg
  └── assets/
      ├── index-<hash>.js   # aplicação React compilada e minificada
      └── index-<hash>.css  # estilos minificados
  ```

- **Onde é produzido:** no job **Build e artefato**, que só roda depois de **Qualidade** e **Segurança** passarem. A pasta `dist/` é enviada como artefato da execução (`github-pages`), que pode ser baixado na página da execução no Actions.
- **Como é usado na publicação:** o job **Deploy** não recompila nada. Ele publica **exatamente o artefato** gerado e validado no job de build. Assim, o que foi testado é o que vai para o ar.

## 12. Deploy

- **Hospedagem:** GitHub Pages, em https://muriloghizzi.github.io/Mesa-Aberta/
- **Automático:** todo merge na `main` que passar pelo pipeline é publicado pelo job **Deploy** (`actions/deploy-pages`). PRs nunca publicam.
- **Verificação pós-deploy:** a última etapa do job acessa a URL publicada e confirma que a página responde com o conteúdo “Mesa Aberta”.
- **Ajustes para o GitHub Pages:**
  - `base: '/Mesa-Aberta/'` no `vite.config.js`, porque o site fica numa subpasta;
  - `basename` no `BrowserRouter`;
  - o `404.html`, que faz as rotas da SPA funcionarem ao abrir um link direto ou recarregar a página.

**Executar localmente:**

```bash
git clone https://github.com/MuriloGhizzi/Mesa-Aberta.git
cd Mesa-Aberta
npm install
npm run dev        # http://localhost:5173/Mesa-Aberta/
```

Pré-requisito: Node.js 20.19 ou superior (o pipeline usa Node 22).

## 13. Monitoramento e observabilidade

Workflow: **`.github/workflows/monitor.yml`**, separado do CI/CD.

| | CI/CD (`ci.yml`) | Monitoramento (`monitor.yml`) |
|---|---|---|
| Pergunta que responde | “Esta **nova versão** pode ser validada e entregue?” | “A **versão publicada** continua no ar?” |
| Quando roda | em PRs e merges | **a cada 30 minutos** + manualmente |

**Como funciona:**

1. Acessa a URL pública com `curl` (timeout de 15 s).
2. Considera a aplicação **disponível** se a resposta for **HTTP 200** **e** a página contiver o texto **“Mesa Aberta”**. A verificação de conteúdo evita falsos positivos, como uma página de erro respondendo com 200.
3. Em caso de falha, faz **3 tentativas** com 20 s de intervalo, para não acusar uma instabilidade passageira.
4. Registra o resultado (status HTTP, tempo de resposta e horário) no log e no **resumo da execução** no Actions. O histórico de execuções serve como registro de disponibilidade.
5. Se a aplicação estiver **indisponível**, a execução fica ✕ e uma **Issue** “🚨 Aplicação indisponível” é **aberta automaticamente**. Se já houver uma aberta, o monitoramento adiciona um comentário, para não duplicar.

```mermaid
flowchart LR
    G[GitHub Actions<br/>a cada 30 min] --> A[Aplicação publicada]
    A --> H{HTTP 200 e<br/>contém 'Mesa Aberta'?}
    H -->|sim| OK[✅ Sucesso registrado]
    H -->|não, após 3 tentativas| F[❌ Falha] --> I[Issue aberta automaticamente]
```

**Para testar manualmente:** Actions → **Monitoramento** → **Run workflow**. Deixe a URL em branco para verificar o site oficial. Para simular uma indisponibilidade, informe uma URL inexistente (ex.: `https://muriloghizzi.github.io/pagina-inexistente/`).

## 14. Docker (opcional)

Não utilizado. A aplicação é um site estático (HTML, CSS e JS) servido pelo GitHub Pages, então um contêiner não traria benefício ao processo de entrega deste projeto.

## 15. Evidências

### Pull Request com o pipeline aprovado
![Pull Request](docs/evidencias/pull-request.png)

### Pipeline completo no GitHub Actions
![Pipeline](docs/evidencias/pipeline.png)

### Pipeline interrompido por uma falha
![Pipeline com falha](docs/evidencias/pipeline-falha.png)

### SonarQube Cloud: dashboard
![SonarQube](docs/evidencias/sonarqube.png)

### Quality Gate
![Quality Gate](docs/evidencias/quality-gate.png)

### Segurança: npm audit e Gitleaks
![Segurança](docs/evidencias/seguranca.png)

### Artefato do build e deploy
![Deploy](docs/evidencias/deploy.png)

### Aplicação publicada
![Aplicação publicada](docs/evidencias/aplicacao.png)

### Monitoramento: aplicação disponível
![Monitoramento OK](docs/evidencias/monitoramento.png)

### Monitoramento: falha detectada e Issue aberta
![Monitoramento falha](docs/evidencias/monitoramento-falha.png)

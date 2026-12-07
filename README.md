# Mesa Aberta

Guia de restaurantes com busca, filtros e lista de favoritos.

## Sobre o projeto

A **Mesa Aberta** é uma Single Page Application (SPA) que reúne restaurantes, cafés, bares e outros estabelecimentos de alimentação em um só lugar. O usuário pode buscar por nome, tipo de cozinha ou bairro, filtrar por categoria e faixa de preço, ordenar os resultados, ver os detalhes de cada lugar e salvar seus favoritos.

Esta é a **primeira versão** do projeto, desenvolvida na disciplina de desenvolvimento Web. Os dados são estáticos (arquivo JSON) e **todos os estabelecimentos, notas e telefones são fictícios**.

## Problema que o serviço pretende resolver

Decidir onde comer costuma exigir abrir vários aplicativos, redes sociais e sites diferentes para descobrir o que está aberto, quanto custa e se o lugar tem boas avaliações. A Mesa Aberta concentra essas informações em uma interface simples e rápida, com filtros que ajudam a chegar a uma decisão em poucos cliques.

## Público-alvo

- Moradores que querem descobrir novos lugares para comer na cidade;
- Visitantes e turistas que não conhecem a região;
- Grupos e famílias com preferências específicas (opção vegana, espaço kids, pet friendly etc.);
- Donos de restaurantes que desejam divulgar seus estabelecimentos.

## Funcionalidades

- **Página inicial** com busca rápida, categorias e os restaurantes mais bem avaliados;
- **Explorar** com busca por texto (sem diferenciar acentos), filtro por categoria e faixa de preço, e ordenação por nota, número de avaliações, preço ou nome;
- **Filtros na URL**, permitindo compartilhar uma busca e usar o botão “voltar” do navegador;
- **Página de detalhes** de cada restaurante (horário, telefone, destaques);
- **Favoritos** salvos no navegador (`localStorage`);
- **Espaços de anúncio** e selo “Patrocinado” (apenas visuais nesta versão);
- Navegação entre páginas sem recarregar (React Router) e página de “não encontrado”;
- Layout responsivo e com atenção à acessibilidade (rótulos, foco visível, `aria-live`).

## Tecnologias utilizadas

- [React](https://react.dev/) 18
- [React Router](https://reactrouter.com/) 6
- [Vite](https://vitejs.dev/) 5
- JavaScript (ES Modules), HTML5 e CSS3
- Dados em JSON (`src/data/restaurantes.json`)
- Git e GitHub para controle de versão

## Estrutura do projeto

```
mesa-aberta/
├── public/            # arquivos estáticos (favicon)
├── src/
│   ├── components/    # componentes reutilizáveis (Header, Cartao, AdSlot...)
│   ├── data/          # dados em JSON
│   ├── hooks/         # hooks personalizados (useFavoritos)
│   ├── pages/         # uma página por rota
│   ├── App.jsx        # definição das rotas
│   ├── main.jsx       # ponto de entrada
│   └── styles.css     # estilos globais
├── index.html
├── package.json
└── README.md
```

## Possibilidades de monetização

- **Anúncios display** nos espaços já reservados (componente `AdSlot`), por exemplo via Google AdSense ou venda direta;
- **Destaque pago**: restaurantes patrocinados aparecem com o selo “Patrocinado” e posição privilegiada nas listas;
- **Plano para estabelecimentos**: perfil completo com fotos, cardápio, promoções e estatísticas de visitas;
- **Conteúdo patrocinado**: matérias e listas temáticas (“melhores pizzarias”, “brunch de domingo”);
- **Comissão por reservas ou pedidos** feitos a partir da plataforma, em versões futuras.

## Como executar o projeto localmente

Pré-requisitos: [Node.js](https://nodejs.org/) 18 ou superior e Git.

```bash
# 1. Clonar o repositório
git clone https://github.com/<seu-usuario>/mesa-aberta.git
cd mesa-aberta

# 2. Instalar as dependências
npm install

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).

Para gerar a versão de produção e visualizá-la localmente:

```bash
npm run build
npm run preview
```

## Integração Contínua

[![CI](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/ci.yml/badge.svg)](https://github.com/MuriloGhizzi/Mesa-Aberta/actions/workflows/ci.yml)

O projeto conta com um pipeline de Integração Contínua (CI) que valida automaticamente cada alteração enviada ao repositório. Assim, não é preciso lembrar de rodar a instalação e o build manualmente: se algum commit quebrar a compilação da SPA, o problema aparece logo após o push.

```
Desenvolvedor → Commit → Push → GitHub Actions → Pipeline
                                                    │
                     Checkout → npm ci → npm run build
                                                    │
                                     ├── sucesso ──► ✓
                                     └── falha ────► ✕
```

### Ferramenta utilizada

[GitHub Actions](https://docs.github.com/actions), o serviço de automação integrado ao próprio GitHub. O workflow está definido em [`.github/workflows/ci.yml`](.github/workflows/ci.yml) e roda em uma máquina virtual `ubuntu-latest` com Node.js 20.

### Quando o pipeline é executado

- **A cada `push`**, em qualquer branch;
- **A cada pull request** aberto ou atualizado com destino à branch `main`;
- **Manualmente**, pelo botão *Run workflow* na aba Actions (gatilho `workflow_dispatch`).

Se um novo push chegar na mesma branch enquanto uma execução ainda está em andamento, a execução antiga é cancelada para economizar tempo.

### Etapas do pipeline

| # | Etapa | O que faz |
|---|-------|-----------|
| 1 | **Checkout do código** | Baixa o conteúdo do commit que disparou o pipeline (`actions/checkout`). |
| 2 | **Configurar Node.js** | Instala o Node.js 20 e ativa o cache do npm (`actions/setup-node`). |
| 3 | **Instalar dependências** | Executa `npm ci`, que instala exatamente as versões do `package-lock.json`. |
| 4 | **Build** | Executa `npm run build` (Vite), gerando a versão de produção em `dist/`. |
| 5 | **Publicar artefato** | Se o build passar, guarda a pasta `dist/` como artefato da execução por 7 dias. |

Se qualquer etapa falhar (por exemplo, um erro de sintaxe em um componente ou um import para um arquivo inexistente), as etapas seguintes não são executadas e a execução inteira é marcada como falha (✕).

### Como verificar uma execução

1. Acesse a aba **[Actions](https://github.com/MuriloGhizzi/Mesa-Aberta/actions)** do repositório;
2. Clique na execução desejada — cada uma mostra o commit e a branch que a disparou;
3. Abra o job **Build da SPA** para ver o log de cada etapa;
4. Um ✓ verde indica que o build passou; um ✕ vermelho indica falha, e o log da etapa com erro mostra a mensagem do problema (arquivo e linha);
5. Nas execuções bem-sucedidas, o build gerado pode ser baixado na seção **Artifacts** (`dist`).

O status também aparece ao lado de cada commit na página do repositório e no selo (badge) no topo desta seção.

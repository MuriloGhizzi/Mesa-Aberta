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


# Amakha Paris — Desafio Técnico Wicomm

Projeto desenvolvido para o desafio técnico de
Desenvolvedor Júnior da Wicomm, com o objetivo
de reproduzir uma página de e-commerce com base
no layout disponibilizado no Figma.

## Demonstração online

Acesse o projeto publicado:

https://wicomm-teste-pratico.pages.dev

## Objetivo

Desenvolver uma interface fiel ao design de
referência, responsiva e interativa, aplicando
boas práticas de desenvolvimento front-end,
organização de código, acessibilidade e
performance.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- HTML5
- CSS3
- ESLint
- Git

## Funcionalidades implementadas

- Layout baseado no Figma.
- Interface responsiva.
- Menus interativos de categorias.
- Contador regressivo de ofertas.
- Carrosséis de produtos e redes sociais.
- Seleção de produtos favoritos nos cards.
- Adição de produtos ao carrinho.
- Carrinho lateral com abertura e fechamento.
- Alteração de quantidades.
- Remoção de produtos.
- Cálculo automático do subtotal.
- Atualização do contador do carrinho.
- Efeitos hover e indicadores de foco.
- Formulário demonstrativo de newsletter.

## Como executar o projeto

### Pré-requisitos

- Node.js compatível com a versão do Vite.
- npm.
- Git.

### Instalação

Após clonar o repositório, acesse a pasta do
projeto e execute:

    npm install

Para iniciar o ambiente de desenvolvimento:

    npm run dev

Acesse o endereço informado pelo terminal.

### Build de produção

    npm run build

Para visualizar a versão de produção:

    npm run preview

### Análise de qualidade do código

    npm run lint

## Estrutura do projeto

    public/
      images/
    src/
      components/
      data/
      App.tsx
      App.css
      index.css
      main.tsx

A pasta components contém os componentes
reutilizáveis da interface.

A pasta data contém os dados demonstrativos
dos produtos.

O App.tsx centraliza o estado do carrinho e
dos favoritos, permitindo a comunicação entre
os componentes por meio de props.

## Decisões de implementação

- Utilização de React e TypeScript para
  componentização e segurança de tipagem.

- Utilização de CSS puro, sem dependência de
  bibliotecas externas de estilização.

- Reutilização dos recursos gráficos
  disponibilizados no Figma.

- Utilização de Flexbox, CSS Grid e media
  queries para adaptação a diferentes telas.

- Implementação do carrinho com o elemento
  HTML dialog, utilizando recursos nativos
  de gerenciamento de foco e interação modal.

- Gerenciamento do estado com hooks do React.

- Carrosséis implementados com rolagem
  horizontal nativa e controles personalizados.

- Desativação dos controles dos carrosséis de
  produtos quando todos os itens estão visíveis.

- Utilização de subcategorias demonstrativas,
  pois seus conteúdos não estavam especificados
  no layout de referência.

- Reprodução do fundo da newsletter com
  gradientes CSS.

- Definição de efeitos hover e comportamentos
  responsivos não especificados no Figma.

- Preservação dos dados demonstrativos dos
  produtos conforme o layout de referência.

## Acessibilidade e performance

- Utilização de elementos HTML semânticos.
- Textos alternativos nas imagens.
- Atributos ARIA nos controles interativos.
- Indicadores visuais de foco.
- Carregamento tardio de imagens não prioritárias.
- Declaração de dimensões das imagens.
- Priorização do carregamento do banner principal.
- Respeito à preferência por movimento reduzido
  nos efeitos de transição dos cards.
- Utilização de recursos nativos do navegador.

## Validação

Foram realizados os seguintes testes:

- Compilação de produção com Vite e TypeScript.
- Análise estática com ESLint.
- Visualização da versão de produção.
- Testes manuais do carrinho de compras.
- Testes de abertura dos menus.
- Testes de rolagem dos carrosséis.
- Verificação inicial em resolução mobile.

## Limitações e melhorias futuras

O projeto possui caráter demonstrativo e
não utiliza backend ou banco de dados.

Possíveis melhorias:

- Integração com uma API de produtos.
- Persistência do carrinho e dos favoritos.
- Implementação de autenticação.
- Implementação de checkout.
- Integração real do formulário de newsletter.
- Implementação da pesquisa de produtos.
- Integração dos links institucionais e menus
  com suas respectivas páginas.
- Integração com um canal oficial de WhatsApp.
- Ampliação dos testes automatizados.
- Refinamento da fidelidade visual e da
  responsividade em diferentes dispositivos.

## Autora

Maria Vitória Espínola Carneiro

Estudante de Ciência da Computação.

GitHub: https://github.com/espinola2007

---

Projeto desenvolvido exclusivamente para fins
de avaliação técnica.

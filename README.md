# Portfólio | Gabriel Cardoso do Nascimento

Estudante de **Engenharia da Computação** (Uningá, Maringá-PR) em busca da primeira oportunidade como **Desenvolvedor Full Stack Júnior** ou **estágio**.

**🔗 Site ao vivo: [ezaquielangel.github.io/portfolio](https://ezaquielangel.github.io/portfolio/)**

---

## Projetos

Cada projeto tem uma página de estudo de caso no site, com o desafio resolvido, a arquitetura e uma demonstração em vídeo, além do código em um repositório próprio.

| Projeto | O que é | Tecnologias | Código |
| --- | --- | --- | --- |
| **European Nights: Ultimate Career Edition** | Simulador de partidas de futebol com gestão tática, simulação ao vivo (90' + VAR + substituições) e persistência de dados | JavaScript, Node.js, MySQL, HTML5, CSS3 | [Repositório](https://github.com/EzaquielAngel/Simulador-partidas-futebol) |
| **Sistema de Controle de Estoque para Restaurante** | Sistema full stack para uma cozinha japonesa, com fichas técnicas e controle de insumos para reduzir desperdício | Node.js, Express, MySQL, JavaScript, HTML5, CSS3 | [Repositório](https://github.com/EzaquielAngel/Sistema-Profissional-de-Cozinha) |
| **Jogo 2D Interativo (Metroid)** | Protótipo de plataforma 2D com máquina de estados finitos, física por frame e HUD sincronizado | GameMaker Language (GML) | [Repositório](https://github.com/EzaquielAngel/metroide) |

<table>
  <tr>
    <td width="33%"><img src="assets/projeto-futebol.png" alt="Painel do simulador European Nights"></td>
    <td width="33%"><img src="assets/Cozinha-atualizado.png" alt="Painel do sistema de estoque da cozinha"></td>
    <td width="33%"><img src="assets/metroide-screen.png" alt="Cenário e HUD do jogo Metroid"></td>
  </tr>
  <tr>
    <td align="center">European Nights</td>
    <td align="center">Sistema de Cozinha</td>
    <td align="center">Metroid 2D</td>
  </tr>
</table>

---

## Sobre o site

O portfólio foi feito com **HTML, CSS e JavaScript puros**, sem frameworks nem etapa de build, e é publicado pelo **GitHub Pages**.

- **Dados em um só lugar:** os projetos e a biblioteca de conhecimento ficam em `js/projects-data.js`; a página inicial é montada a partir dele.
- **Mídia leve:** as demonstrações são vídeos MP4 que só tocam quando aparecem na tela, em vez de GIFs pesados.
- **Acessível:** navegação por teclado, modal com foco controlado, texto alternativo nas imagens e respeito à preferência de movimento reduzido do sistema.
- **Responsivo:** testado em telas de computador e de celular.

### Estrutura

```text
portfolio/
├── index.html              # página inicial
├── projeto-futebol.html    # estudo de caso: European Nights
├── projeto-cozinha.html    # estudo de caso: sistema de estoque
├── projeto-metroide.html   # estudo de caso: jogo Metroid
├── css/                    # estilos e variáveis de tema
├── js/
│   ├── main.js             # lógica da página inicial
│   ├── shared.js           # efeitos comuns a todas as páginas
│   └── projects-data.js    # dados dos projetos e da biblioteca
└── assets/                 # imagens e vídeos
```

### Rodar localmente

Como o site usa módulos JavaScript, é preciso abri-lo por um servidor local (abrir o `index.html` com duplo clique não carrega a lista de projetos):

```bash
git clone https://github.com/EzaquielAngel/portfolio.git
cd portfolio
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

---

## Contato

- **LinkedIn:** [linkedin.com/in/gabriel-cardoso-do-nascimento](https://www.linkedin.com/in/gabriel-cardoso-do-nascimento)
- **GitHub:** [github.com/EzaquielAngel](https://github.com/EzaquielAngel)
- **E-mail:** g.c.nascimento.dev@gmail.com

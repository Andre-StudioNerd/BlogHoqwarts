import primeirosFeiticos from "./primeiros-feiticos.png";
import aula2 from "./aula2.png";
import aula3 from "./aula3.png";

// Mock de autores
export const ana = {
  id: 1,
  name: "Ana Paula",
  username: "anapaula_dev",
  avatar:
    "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png",
};

export const bruno = {
  id: 2,
  name: "Bruno Silva",
  username: "brunodev",
  avatar:
    "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png",
};

export const carla = {
  id: 3,
  name: "Carla Souza",
  username: "carlacodes",
  avatar:
    "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png",
};

export const diego = {
  id: 4,
  name: "Diego Martins",
  username: "diegomartins",
  avatar:
    "https://raw.githubusercontent.com/viniciosneves/code-connect-assets/main/authors/anabeatriz_dev.png",
};

const allAuthors = [ana, bruno, carla, diego];

// Função utilitária para gerar comentários mockados
function mockComments(postId, count = 2) {
  const texts = [
    "Ótimo post! Muito esclarecedor.",
    "Parabéns pelo conteúdo!",
    "Me ajudou bastante, obrigado(a)!",
    "Tenho uma dúvida sobre esse ponto...",
    "Excelente explicação, continue assim.",
    "Gostei do exemplo prático.",
    "Muito bom, vou aplicar no meu projeto.",
    "Ficou alguma dúvida, mas vou pesquisar mais.",
    "Show! Compartilhando com amigos.",
    "Amei o post, ansioso(a) por mais!",
  ];
  const comments = [];
  for (let i = 0; i < count; i++) {
    const author = allAuthors[Math.floor(Math.random() * allAuthors.length)];
    comments.push({
      id: postId * 100 + i + 1,
      text: texts[Math.floor(Math.random() * texts.length)],
      createdAt: new Date(
        Date.now() - Math.floor(Math.random() * 100000000),
      ).toISOString(),
      updatedAt: new Date(
        Date.now() - Math.floor(Math.random() * 100000000),
      ).toISOString(),
      authorId: author.id,
      author: {
        id: author.id,
        name: author.name,
        username: author.username,
        avatar: author.avatar,
      },
    });
  }
  return comments;
}

// Função utilitária para gerar likes aleatórios
function randomLikes() {
  return Math.floor(Math.random() * 100) + 1;
}

export const posts = [
  {
    cover: primeirosFeiticos,
    title: "Primeiros Feitiços para Iniciantes",
    slug: "primeiros-feiticos-para-iniciantes",
    body: "Neste post, você aprenderá os fundamentos da magia, incluindo o uso correto da varinha, a concentração necessária para conjurar feitiços e os primeiros encantamentos ensinados na escola.",
    markdown: "```text\n✨ Lumina\n💨 Ventus\n🛡️ Protego\n```",
    author: ana,
    likes: randomLikes(),
    comments: mockComments(1, 3),
  },
  {
    cover: aula2,
    title: "Como Preparar Poções Básicas",
    slug: "como-preparar-pocoes-basicas",
    body: "Descubra os ingredientes mais utilizados nas aulas de alquimia e aprenda a preparar poções simples com segurança dentro do laboratório mágico.",
    markdown:
      "```text\n🌿 2 folhas de mandrágora\n💧 Água encantada\n✨ Misture três vezes no sentido horário\n```",
    author: bruno,
    likes: randomLikes(),
    comments: mockComments(2, 2),
  },
  {
    cover: aula3,
    title: "Conhecendo as Criaturas Mágicas",
    slug: "conhecendo-as-criaturas-magicas",
    body: "Aprenda sobre fênix, grifos, unicórnios e outras criaturas fantásticas que habitam os bosques ao redor da escola de magia.",
    markdown: "```text\n🦄 Unicórnio\n🦅 Grifo\n🔥 Fênix\n```",
    author: carla,
    likes: randomLikes(),
    comments: mockComments(3, 4),
  },
  {
    cover: aula2,
    title: "Regras da Biblioteca Arcana",
    slug: "regras-da-biblioteca-arcana",
    body: "A biblioteca da escola guarda grimórios raros e livros encantados. Conheça as principais regras para consultar esses volumes com segurança.",
    markdown:
      "```text\n📚 Nunca retire um livro proibido sem autorização.\n```",
    author: diego,
    likes: randomLikes(),
    comments: mockComments(4, 2),
  },
  {
    cover: primeirosFeiticos,
    title: "Introdução às Runas Mágicas",
    slug: "introducao-as-runas-magicas",
    body: "As runas antigas são fundamentais para diversos encantamentos. Conheça seus significados e como utilizá-las corretamente.",
    markdown: "```text\nᚠ Poder\nᚨ Sabedoria\nᛉ Proteção\n```",
    author: ana,
    likes: randomLikes(),
    comments: mockComments(5, 3),
  },
  {
    cover: aula3,
    title: "Aprimorando Seus Feitiços",
    slug: "aprimorando-seus-feiticos",
    body: "Depois de dominar os encantamentos básicos, é hora de aprender técnicas que tornam seus feitiços mais rápidos, precisos e poderosos.",
    markdown:
      "```text\n✨ Treine diariamente.\n🎯 Mantenha o foco durante a conjuração.\n```",
    author: bruno,
    likes: randomLikes(),
    comments: mockComments(6, 2),
  },
  {
    cover: aula2,
    title: "Treinamento de Duelo Mágico",
    slug: "treinamento-de-duelo-magico",
    body: "Conheça as regras dos duelos mágicos realizados na escola e aprenda técnicas básicas de ataque e defesa.",
    markdown: "```text\n⚡ Expelliarmus\n🛡️ Protego\n```",
    author: carla,
    likes: randomLikes(),
    comments: mockComments(7, 3),
  },
  {
    cover: primeirosFeiticos,
    title: "Primeira Aula de Voo",
    slug: "primeira-aula-de-voo",
    body: "Os alunos iniciantes aprendem a controlar suas vassouras encantadas durante as primeiras aulas de voo sobre os campos da academia.",
    markdown:
      "```text\n🧹 Monte na vassoura.\n🌬️ Concentre-se.\n⬆️ Decole lentamente.\n```",
    author: diego,
    likes: randomLikes(),
    comments: mockComments(8, 2),
  },
  {
    cover: aula3,
    title: "As Quatro Casas da Academia",
    slug: "as-quatro-casas-da-academia",
    body: "Conheça as quatro casas da escola de magia, suas tradições, características e os valores cultivados por seus estudantes.",
    markdown: "```text\n🦁 Coragem\n🦅 Sabedoria\n🐍 Ambição\n🦡 Lealdade\n```",
    author: ana,
    likes: randomLikes(),
    comments: mockComments(9, 3),
  },
  {
    cover: primeirosFeiticos,
    title: "Ervas Místicas Essenciais",
    slug: "ervas-misticas-essenciais",
    body: "Toda bruxa ou mago deve conhecer as ervas mais utilizadas em poções, rituais e encantamentos de cura.",
    markdown:
      "```text\n🌿 Lavanda Lunar\n🍃 Folha de Mandrágora\n🌸 Flor Estelar\n```",
    author: bruno,
    likes: randomLikes(),
    comments: mockComments(10, 2),
  },
  {
    cover: aula2,
    title: "Explorando a Torre dos Magos",
    slug: "explorando-a-torre-dos-magos",
    body: "A torre principal guarda salas secretas, observatórios e antigos laboratórios onde mestres estudam magia avançada.",
    markdown:
      "```text\n🏰 Entrada Principal\n🔮 Sala das Profecias\n✨ Observatório Arcano\n```",
    author: carla,
    likes: randomLikes(),
    comments: mockComments(11, 3),
  },
  {
    cover: primeirosFeiticos,
    title: "O Grande Torneio de Magia",
    slug: "o-grande-torneio-de-magia",
    body: "Todos os anos, os melhores alunos participam de um torneio repleto de desafios mágicos, criaturas encantadas e provas de inteligência.",
    markdown:
      "```text\n🏆 Prova de Feitiços\n🧩 Desafio das Runas\n🐉 Arena das Criaturas\n```",
    author: diego,
    likes: randomLikes(),
    comments: mockComments(12, 2),
  },
];

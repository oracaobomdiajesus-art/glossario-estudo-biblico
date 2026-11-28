// ============================================================
// LEGENDAS DO ESTUDO — fonte central
// Cada marcação usada nas anotações de estudo (#DIALOGOS, #?, #BIBLIA…)
// é definida AQUI. A página legendas.html lista estas marcações e
// estudo.html usa a mesma lista para reconhecer o que vem nas notas.
// Para criar uma legenda nova, é só acrescentar um item na lista.
// ============================================================
window.legendasEstudo = [
  {
    id: "dialogos",
    marca: "#DIALOGOS",
    nome: "Diálogos",
    tipo: "Seção",
    emoji: "💬",
    status: "em uso",
    desc: "Abre uma sequência de perguntas e respostas. Tudo o que vem depois, até a próxima seção, faz parte do diálogo: cada #? é uma pergunta, e os blocos logo abaixo dela são a resposta.",
    sintaxe: "#DIALOGOS",
    exemplo: "#DIALOGOS\n\n#? - PORQUE SOFREMOS?\n#BIBLIA\n..."
  },
  {
    id: "pergunta",
    marca: "#?",
    nome: "Pergunta",
    tipo: "Item do diálogo",
    emoji: "❓",
    status: "em uso",
    desc: "Uma pergunta do diálogo. Escreve-se #? seguido de hífen e o texto da pergunta. Os blocos que vêm depois dela (como #BIBLIA) respondem a essa pergunta, até aparecer a próxima #?.",
    sintaxe: "#? - TEXTO DA PERGUNTA",
    exemplo: "#? - O QUE FAZER DURANTE O SOFRIMENTO?"
  },
  {
    id: "biblia",
    marca: "#BIBLIA",
    nome: "Bíblia",
    tipo: "Bloco",
    emoji: "📖",
    status: "em uso",
    desc: "Bloco com um ou mais trechos bíblicos que respondem à pergunta. Cada trecho tem a referência numa linha (terminada em dois pontos) e o texto entre aspas na linha seguinte, com os números dos versículos dentro do texto.",
    sintaxe: "#BIBLIA\n✝️ Livro cap.versículos:\n\"1 texto do versículo 1; 2 texto do versículo 2\"",
    exemplo: "#BIBLIA\n✝️ 1 Pe 5.7:\n\"Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.\""
  },
  {
    id: "trecho",
    marca: "✝️",
    nome: "Trecho bíblico",
    tipo: "Item do bloco",
    emoji: "✝️",
    status: "em uso",
    desc: "Marca o início de cada trecho dentro de #BIBLIA. É o mesmo símbolo que já existe na legenda de emojis das lições. O símbolo é opcional na primeira linha: a página reconhece a referência mesmo sem ele.",
    sintaxe: "✝️ Livro cap.versículos:",
    exemplo: "✝️ Sl 40.1-3:"
  }
];

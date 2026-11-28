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
    forma: "etiqueta",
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
    forma: "coluna", campo: "pergunta", filtro: "lista",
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
    forma: "etiqueta",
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
    },
  {
    id: "pastor", forma: "coluna", campo: "pastor", filtro: "lista",
    marca: "#PASTOR", nome: "Pastor", tipo: "Coluna", emoji: "🧑\u200d🏫", status: "em teste",
    desc: "Quem pregou ou ensinou. Pode ter mais de um nome na mesma célula, separados por vírgula. O filtro lista os nomes que existem.",
    sintaxe: "#PASTOR Nome Sobrenome, Outro Nome", exemplo: "#PASTOR Vinícius Iracet, Bruno Leonardo"
  },
  {
    id: "data", forma: "coluna", campo: "data", filtro: "lista",
    marca: "#DATA", nome: "Data", tipo: "Coluna", emoji: "📅", status: "em teste",
    desc: "Data da pregação ou do estudo, no formato dia/mês/ano. Pode ter mais de uma, separadas por vírgula.",
    sintaxe: "#DATA 01/01/2027", exemplo: "#DATA 01/01/2027, 08/01/2027"
  },
  {
    id: "chave", forma: "coluna", campo: "chave", filtro: "texto",
    marca: "#CHAVE", nome: "Frase-chave", tipo: "Coluna", emoji: "🔑", status: "em teste",
    desc: "A frase-chave por extenso. O filtro é por busca de palavra dentro da frase.",
    sintaxe: "#CHAVE frase por extenso", exemplo: "#CHAVE Frase-chave de exemplo"
  },
  {
    id: "alerta", forma: "coluna", campo: "alerta", filtro: "texto",
    marca: "#ALERTA", nome: "Frase de alerta", tipo: "Coluna", emoji: "⚠️", status: "em teste",
    desc: "A frase de alerta por extenso. O filtro é por busca de palavra dentro da frase.",
    sintaxe: "#ALERTA frase por extenso", exemplo: "#ALERTA Alerta de exemplo"
  },
  {
    id: "ref", forma: "coluna", campo: "ref", filtro: "ref",
    marca: "#REF", nome: "Referência bíblica", tipo: "Coluna", emoji: "📖", status: "em teste",
    desc: "Referência bíblica da linha. Aceita sl91:1-3 ou Sl 91.1-3 e aparece como Salmos 91.1-3. O filtro é por livro, e ao tocar na referência o trecho abre.",
    sintaxe: "#REF sl91:1-3", exemplo: "#REF sl91:1-3, fp4:6-7"
  },
  {
    id: "curso", forma: "coluna", campo: "curso", filtro: "lista", grupo: "rastreio",
    marca: "#CURSO", nome: "Curso", tipo: "Coluna (rastreio)", emoji: "🎓", status: "em teste",
    desc: "De qual curso vem a anotação (Escola Dominical, Teologia…). Faz parte do rastreamento: diz de onde a anotação saiu.",
    sintaxe: "#CURSO Escola Dominical", exemplo: "#CURSO Escola Dominical"
  },
  {
    id: "livro", forma: "coluna", campo: "livro", filtro: "lista", grupo: "rastreio",
    marca: "#LIVRO", nome: "Livro / revista", tipo: "Coluna (rastreio)", emoji: "📘", status: "em teste",
    desc: "O livro ou a revista do curso (por exemplo a revista Jovens do 4º trimestre de 2026, ou o Livro 8 da Teologia). Não confundir com o livro da Bíblia, que fica dentro do #REF.",
    sintaxe: "#LIVRO Jovens 4T2026", exemplo: "#LIVRO Jovens 4T2026"
  },
  {
    id: "licao", forma: "coluna", campo: "licao", filtro: "lista", grupo: "rastreio",
    marca: "#LICAO", nome: "Lição", tipo: "Coluna (rastreio)", emoji: "📝", status: "em teste",
    desc: "Número da lição dentro do livro ou da revista.",
    sintaxe: "#LICAO 9", exemplo: "#LICAO 9"
  },
  {
    id: "pagina", forma: "coluna", campo: "pagina", filtro: "lista", grupo: "rastreio",
    marca: "#PAGINA", nome: "Página da lição", tipo: "Coluna (rastreio)", emoji: "📄", status: "em teste",
    desc: "Página da revista ou do livro onde está o assunto da anotação. Pode ficar vazia até você informar.",
    sintaxe: "#PAGINA 64", exemplo: "#PAGINA 64"
  },
  {
    id: "ano", forma: "coluna", campo: "ano", filtro: "lista", grupo: "rastreio",
    marca: "#ANO", nome: "Ano", tipo: "Coluna (rastreio)", emoji: "🗓️", status: "em teste",
    desc: "Ano do livro ou da revista (por exemplo 2026). Serve para filtrar vários anos de uma vez.",
    sintaxe: "#ANO 2026", exemplo: "#ANO 2026"
  },
  {
    id: "trimestre", forma: "coluna", campo: "trimestre", filtro: "lista", grupo: "rastreio",
    marca: "#TRIMESTRE", nome: "Trimestre", tipo: "Coluna (rastreio)", emoji: "📆", status: "em teste",
    desc: "Trimestre da revista (1T, 2T, 3T ou 4T). Fica vazio em cursos que não são por trimestre.",
    sintaxe: "#TRIMESTRE 4T", exemplo: "#TRIMESTRE 4T"
  }
];

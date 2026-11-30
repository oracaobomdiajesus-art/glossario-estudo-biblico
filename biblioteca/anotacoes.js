// ============================================================
// ANOTAÇÕES — dataset único (biblioteca central + páginas de estudo)
// Rastreamento: curso, livro (livro/revista do curso), ano, trimestre, licao, pagina
// Colunas: pastor, data, chave, alerta, pergunta, ref (lista)
// Etiquetas na linha: etiquetas (lista)
// ref vazia = "aguardando ref" (a biblioteca marca e espera preencher).
// exemplo:true = linha INVENTADA só para testar os filtros.
// ============================================================
(function(){
var D={curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:9};
function s(id,perg,ref){return {id:id,curso:D.curso,livro:D.livro,ano:D.ano,trimestre:D.trimestre,licao:D.licao,pagina:"",pergunta:perg,ref:[ref],etiquetas:["#DL","#BIBLIA","#SOFRIMENTO"]};}
window.anotacoes=[
  s("sofrimento-1","PORQUE SOFREMOS?","2 Co 1.8,9"),
  s("sofrimento-2","O QUE FAZER DURANTE O SOFRIMENTO?","1 Pe 5.7"),
  s("sofrimento-3","O QUE FAZER DURANTE O SOFRIMENTO?","Fp 4.6-7"),
  s("sofrimento-4","O QUE VEM DEPOIS DO SOFRIMENTO?","Rm 4.18,19"),
  s("sofrimento-5","O QUE VEM DEPOIS DO SOFRIMENTO?","Sl 40.1-3"),
  {id:"ex-1",exemplo:true,curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:9,pagina:64,pastor:["Vinícius Iracet"],data:["01/01/2027"],chave:"Frase-chave de exemplo 1",nota:"Nota de exemplo",alerta:"Alerta de exemplo 1",ref:["sl91:1-3"],etiquetas:["#SOFRIMENTO","#PROTEÇÃO"]},
  {id:"ex-2",exemplo:true,curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:9,pagina:66,pastor:["Bruno Leonardo"],data:["01/01/2027"],chave:"Frase-chave de exemplo 2",df:"Definição de exemplo",alerta:"Alerta de exemplo 2",ref:["fp4:6-7"],etiquetas:["#SOFRIMENTO","#ORAÇÃO"]},
  {id:"ex-3",exemplo:true,curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:8,pagina:57,pastor:["Vinícius Iracet","Bruno Leonardo"],data:["08/01/2027"],chave:"Frase-chave de exemplo 3",respcent:"Resposta central de exemplo",alerta:"Alerta de exemplo 3",ref:["jo16:33"],etiquetas:["#SOFRIMENTO","#PAZ"]},
  {id:"ex-4",exemplo:true,curso:"Teologia",livro:"Livro 8",ano:2027,licao:3,pagina:12,pastor:["Bruno Leonardo"],data:["08/01/2027"],chave:"Frase-chave de exemplo 4",alerta:"Alerta de exemplo 4",ref:["Rm 8.28"],etiquetas:["#ESPERANÇA","#BIBLIA"]},
  {id:"ex-5",exemplo:true,curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:9,pagina:65,pastor:["Vinícius Iracet"],data:["01/01/2027"],chave:"Anotação de exemplo sem referência ainda",task:"Tarefa de exemplo: informar a referência",alerta:"",ref:[],etiquetas:["#SOFRIMENTO"]}
];
})();

// ---- Lição 10 · 6 dez 2026 · "O pensar cristão: o que ocupa sua mente" (notas de Alana) ----
// Cada linha = uma linha da anotação. temPerg:true = a linha começa com #? (dúvida): tudo o que vem depois do #? é o que ela quer pesquisar/entender (palavras, referência ou tópico).
(function(){
  var D={curso:"Escola Dominical",livro:"Jovens 4T2026",ano:2026,trimestre:"4T",licao:10,pagina:""};
  function l(id,o){var r=Object.assign({id:id,ref:[],etiquetas:[]},D,o);window.anotacoes.push(r);}
  l("l10-1",{ref:["Dt 6:7"],etiquetas:["#ANCESTRALIDADE","#CRISTÃ"]});
  l("l10-2",{temPerg:true,pergunta:"",ref:["Mt 5:8"]});
  l("l10-3",{temPerg:true,pergunta:"",palavra:["Ortopraxia","Ortodoxia","Helênica","Ortodoxo","Areópago"]});
  l("l10-4",{temPerg:true,pergunta:"",pg:"Como aprender a discernir"});
  l("l10-5",{temPerg:true,pergunta:"",palavra:["Cosmopolita","Fariseu","Saduceu","Apologista","Helenistas"]});
  l("l10-6",{etiquetas:["#TABELA","#COMPARAÇÃO"],tabelas:[{"tipo": "comparação", "colunas": ["Fariseu", "Saduceu"], "eixo": true, "linhas": [["Origem do nome", "“Separado” (ênfase na piedade pessoal)", "Ligado a Zadoque, linhagem sacerdotal"], ["Autoridade", "Lei escrita + tradição oral", "Só a Lei escrita (Torá); rejeitavam as tradições orais"], ["Ressurreição", "Reconhecem (Atos 23.6,8)", "Dizem que não há (Mateus 22.23; Atos 23.8)"], ["Anjos e espírito", "Reconhecem (Atos 23.8)", "Negam (Atos 23.8)"], ["Vida após a morte", "Há recompensa e punição individual", "Alma perece com o corpo; sem recompensa nem punição"], ["Deus e as decisões", "Deus controla tudo, mas as decisões das pessoas também pesam", "Ênfase no livre arbítrio; Deus não intervém na vida diária"], ["Perfil social", "Mais próximos do povo comum", "Classe alta e rica, ligada ao Templo e ao sacerdócio; acomodados a Roma"], ["Nos Evangelhos e Atos", "Tratavam suas tradições como iguais à Palavra de Deus (Mateus 15.1-9)", "Tentaram enganar Jesus (Mateus 16.1; Marcos 12.18) e se opuseram aos apóstolos (Atos 4.1-2)"]], "fontes": [["GotQuestions – Fariseus", "https://www.gotquestions.org/Portugues/Printer/fariseus-PF.html"], ["GotQuestions – Saduceus", "https://www.gotquestions.org/Portugues/saduceus.html"], ["Bible Hub – Atos 23.8 (Almeida)", "https://www.biblestudytools.com/aa/atos/23-8.html"], ["Bible Hub – Saduceus × Fariseus", "https://biblehub.com/q/how_do_sadducees_differ_from_pharisees.htm"], ["Instituto Gamaliel – Os Saduceus (PDF)", "https://archive.org/download/ExisteUmAnjoAcompanhandoOCrenteOTempoTodo_201503/Os%20Saduceus.pdf"]]}, {"tipo": "comparação", "colunas": ["Epicuros", "Estóicos"], "eixo": true, "linhas": [["Origem", "Epicuro de Samos", "Zenão de Cício, em Atenas, início do século III a.C.; depois Sêneca, Epicteto e Marco Aurélio"], ["Bem supremo", "O prazer, princípio e fim da vida feliz", "A virtude; viver em harmonia com a natureza e a razão"], ["Estado almejado", "Ataraxia (tranquilidade da alma)", "Apatia (domínio das paixões); busca de autossuficiência e serenidade"], ["Visão do cosmo", "—", "Uma razão universal divina (logos) governa e está em tudo; providência"], ["Em Atos 17", "Debateram com Paulo em Atenas (Atos 17.18)", "Debateram com Paulo (Atos 17.18); Paulo cita o poeta estóico Arato (Atos 17.28)"], ["Diante da ressurreição", "Não aceitaram a ideia (discurso no Areópago)", "Não aceitaram a ideia (discurso no Areópago)"]], "fontes": [["Revista Relegens/UFPR – Epicureus, estoicos e a ressurreição em Atos", "https://revistas.ufpr.br/relegens/article/download/79471/44003"], ["UFS – Epicurismo e Estoicismo (aula)", "https://cesad.ufs.br/ORBI/public/uploadCatalago/10512227102014Topicos_Especiais_em_Etica_-_Aula_03.pdf"], ["Holmes – Estoicismo (PDF)", "https://biblicalelearning.org/wp-content/uploads/2026/03/Holmes_HP_POR_16_Stoicism_Portuguese.pdf"], ["Auditório Ibirapuera – A Bíblia e o estoicismo", "https://www.auditorioibirapuera.com.br/o-que-a-biblia-diz-sobre-o-estoicismo/"]]}]});
  l("l10-7",{temPerg:true,pergunta:"",palavra:["Escribas"]});
  window.licoesInfo=window.licoesInfo||{};
  window.licoesInfo["Escola Dominical|Jovens 4T2026|10"]={titulo:"O pensar cristão: o que ocupa sua mente",data:"06/12/2026"};
})();

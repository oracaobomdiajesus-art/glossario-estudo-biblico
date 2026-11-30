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
  l("l10-6",{etiquetas:["#TABELA","#COMPARAÇÃO"],tabelas:[{tipo:"comparação",colunas:["Fariseu","Saduceu"]},{tipo:"comparação",colunas:["Epicuros","Estóicos"]}]});
  l("l10-7",{temPerg:true,pergunta:"",palavra:["Escribas"]});
  window.licoesInfo=window.licoesInfo||{};
  window.licoesInfo["Escola Dominical|Jovens 4T2026|10"]={titulo:"O pensar cristão: o que ocupa sua mente",data:"06/12/2026"};
})();

// Ponte entre as páginas do Glossário e a Bíblia central (Diretório-Biblia).
// Carregue DEPOIS de https://diretorio-biblia.oracaobomdiajesus.workers.dev/biblia.js
// e ANTES de ref-util.js, no lugar de biblioteca/biblia-almeida.js.
//
// Monta window.BIBLIA_ALMEIDA com o mesmo formato de antes (BIB[livro][cap-1][vers-1]),
// mas o texto de cada capítulo só é baixado quando a página pede:
//   BibliaCentral.carregar("rm", 8).then(function(){ ... BIB.rm[7][27] já tem o texto ... })
// Até lá cada versículo guarda só o marcador "…" (assim lerRef continua sabendo quais existem).
(function(){
  var B=window.Biblia;
  if(!B){ console.error("biblia-central.js: o biblia.js da Bíblia central não carregou."); return; }
  var BIB={}, PRONTO={}, MARCA="…";
  B.livros().forEach(function(l){
    BIB[l.slug]=l.versiculos.map(function(n){ var a=new Array(n); for(var i=0;i<n;i++) a[i]=MARCA; return a; });
  });
  window.BIBLIA_ALMEIDA=BIB;
  function carregar(livro,cap){
    var k=livro+"|"+cap;
    if(PRONTO[k]===true) return Promise.resolve(BIB[livro][cap-1]);
    if(!PRONTO[k]) PRONTO[k]=B.capitulo(livro,cap).then(function(c){
      var alvo=BIB[livro][cap-1];
      c.versiculos.forEach(function(t,i){ alvo[i]=t; });
      PRONTO[k]=true; return alvo;
    },function(e){ delete PRONTO[k]; throw e; });
    return PRONTO[k];
  }
  window.BibliaCentral={carregar:carregar, carregado:function(livro,cap){return PRONTO[livro+"|"+cap]===true;}};
})();

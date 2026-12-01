// Fichas de eras, períodos e líderes. Montadas na hora a partir das bibliotecas segmentadas
// (não duplicam dados). Textos pesquisados ficam em fichas-notas.js.
(function(){
  function vals(o){return Object.keys(o||{}).map(function(k){return o[k];});}
  function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
  var ERAS=vals(window.periodosBiblicos), SEC=vals(window.periodosSeculares), IDADES=vals(window.periodosHumanidade);
  var LIDERES=[], POR={};
  // Mesmo nome é reunido numa ficha só, EXCETO entre líder "secular" e os demais
  // (ex.: Tito da igreja primitiva não é o imperador Tito).
  function junta(per,tipoPer){
    (per.lideres||[]).forEach(function(l){
      if(l.nome.charAt(0)==="(") return; // marcador "sem líderes registrados"
      var sec=l.tipo==="secular", chave=l.nome+"|"+sec, f=POR[chave];
      if(!f){f=POR[chave]={nome:l.nome,secular:sec,registros:[]}; LIDERES.push(f);}
      f.registros.push({periodo:per,tipoPer:tipoPer,papel:l.tipo||"",datas:l.reinado||l.mandato||"",rotulo:l.reinado?"Reinado":"Mandato",reino:l.reino||""});
    });
  }
  ERAS.forEach(function(e){junta(e,"era");}); SEC.forEach(function(s){junta(s,"secular");});
  var usados={}; LIDERES.forEach(function(f){var id=slug(f.nome); if(usados[id]) id+=f.secular?"-secular":"-2"; usados[id]=1; f.id=id;});
  var LISTAS={era:ERAS,secular:SEC,humanidade:IDADES,lider:LIDERES};
  function achar(t,id){return (LISTAS[t]||[]).filter(function(x){return x.id===id;})[0]||null;}
  function lider(nome,l){return POR[nome+"|"+(l==="secular")]||null;}
  function porNome(lista,nome){return lista.filter(function(x){return x.nome===nome;})[0]||null;}
  function url(t,id,extra){var q=new URLSearchParams(location.search), c=q.get("c"), de=q.get("de"); return "ficha.html?t="+t+"&id="+encodeURIComponent(id)+(extra||(c?"&c="+c:"")+(de?"&de="+de:""));}
  // link para a ficha; "extra" vai na URL quando a página atual não a tem (cabeçalho da Bíblia)
  function link(t,item,texto,extra){var e=window.RefUtil.esc; return item?'<a class="fl" href="'+e(url(t,item.id,extra))+'">'+e(texto||item.nome)+'</a>':e(texto||"");}
  function linkLider(l,texto,extra){return link("lider",lider(l.nome,l.tipo),texto||l.nome,extra)||window.RefUtil.esc(l.nome);}
  window.Fichas={ERAS:ERAS,SEC:SEC,IDADES:IDADES,LIDERES:LIDERES,LISTAS:LISTAS,achar:achar,lider:lider,porNome:porNome,link:link,linkLider:linkLider};
})();

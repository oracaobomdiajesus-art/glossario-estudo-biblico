// Cabeçalho de contexto + navegação, usado por biblia.html, biblia-pessoal.html e linha-do-tempo.html.
// Não guarda dados próprios: só lê as bibliotecas segmentadas.
(function(){
  var U=window.RefUtil, BIB=U.BIB, esc=U.esc;
  var livros=Object.keys(U.NOME).filter(function(k){return BIB[k];});
  var ORD={}; livros.forEach(function(k,i){ORD[k]=i;});
  // sigla usada nas bibliotecas de período/classificação (sem acento, exceto Jó)
  function sigla(k){var a=U.ABR[k].replace(/\s/g,""); return a==="Jó"?a:a.normalize("NFD").replace(/[̀-ͯ]/g,"");}
  var SLUG={}; livros.forEach(function(k){SLUG[sigla(k)]=k;});
  function pos(l,c,v){return ORD[l]*1000000+c*1000+(v||0);}

  var CTX=window.contextoBiblia||{titulos:[],eventos:[]};
  var TITULOS=CTX.titulos.map(function(t){return {livro:t[0],cap:t[1],vi:t[2],capFim:t[1],vf:t[3],titulo:t[4],ini:pos(t[0],t[1],t[2])};}).sort(function(a,b){return a.ini-b.ini;});
  var EVENTOS=CTX.eventos.map(function(e){return {livro:e[0],cap:e[1],vi:e[2],capFim:e[3],vf:e[4],titulo:e[5],personagens:e[6]||[],fora:e[7]||"",ini:pos(e[0],e[1],e[2]||0)};}).sort(function(a,b){return a.ini-b.ini;});

  function cobre(x,l,c,v){
    if(x.livro!==l||c<x.cap||c>x.capFim) return false;
    if(!v) return true;
    return !(c===x.cap&&x.vi&&v<x.vi) && !(c===x.capFim&&x.vf&&v>x.vf);
  }
  function vizinhos(lista,l,c,v){
    var atual=[],ia=-1,iz=-1;
    lista.forEach(function(x,i){if(cobre(x,l,c,v)){atual.push(x); if(ia<0) ia=i; iz=i;}});
    if(ia<0){ var p=pos(l,c,v||0), i=0; while(i<lista.length&&lista[i].ini<p) i++; return {antes:lista[i-1]||null,atual:[],depois:lista[i]||null}; }
    return {antes:lista[ia-1]||null,atual:atual,depois:lista[iz+1]||null};
  }

  function uniq(a){return a.filter(function(x,i){return a.indexOf(x)===i;});}
  // TODAS as eras que listam o livro (há livros em mais de uma, ex.: 1 Reis, Ezequiel)
  function erasDoLivro(l){var s=sigla(l); return Object.keys(window.periodosBiblicos||{}).map(function(k){return window.periodosBiblicos[k];}).filter(function(e){return e.livros.indexOf(s)>=0;});}
  function secularesDasEras(eras){var o=[]; eras.forEach(function(e){o=o.concat(window.buscarPeriodoSecularPorPeriodoBiblico(e.nome));}); return uniq(o);}
  function idadesDasEras(eras){return Object.keys(window.periodosHumanidade||{}).map(function(k){return window.periodosHumanidade[k];}).filter(function(h){return eras.some(function(e){return h.periodosBiblicos.indexOf(e.nome)>=0;});});}
  function dataDoLivro(l){var c=window.cronologiaBiblica, x=c&&c.livros[sigla(l)]; return x?{num:x.posicaoNum,texto:c.numeroParaAno(x.posicaoNum)}:null;}
  function classe(l){return window.getClassificacaoLivro?window.getClassificacaoLivro(sigla(l))||"":"";}

  // locais-biblicos.js: cada local traz referências ("2 Rs 5.12"; 🔮 = inferida)
  var LOCAIS=null;
  function locais(){
    if(LOCAIS) return LOCAIS;
    LOCAIS=[]; var base=(typeof locaisBiblicos!=="undefined")?locaisBiblicos:(window.locaisBiblicos||{});
    Object.keys(base).forEach(function(k){var o=base[k];
      var refs=(o.referencias||[]).map(function(r){var x=U.lerRef(String(r).replace("🔮","").trim()); if(x) x.inferida=String(r).indexOf("🔮")>=0; return x;}).filter(Boolean);
      if(!refs.length) return;
      refs.sort(function(a,b){return pos(a.livro,a.cap,a.vs[0])-pos(b.livro,b.cap,b.vs[0]);});
      LOCAIS.push({id:k,nome:o.nome||o.nomeOriginal,tipo:o.tipo||"local",refs:refs});
    });
    LOCAIS.sort(function(a,b){var x=a.refs[0],y=b.refs[0];return pos(x.livro,x.cap,x.vs[0])-pos(y.livro,y.cap,y.vs[0]);});
    return LOCAIS;
  }
  function locaisDo(l,c,v){return locais().map(function(o){var r=o.refs.filter(function(x){return x.livro===l&&x.cap===c&&(!v||x.vs.indexOf(v)>=0);}); return r.length?{local:o,inferida:r.every(function(x){return x.inferida;})}:null;}).filter(Boolean);}

  function linkValido(u){return u&&!/XXXX/.test(u);}
  function refsFilme(f){return (f.refs||[]).map(function(r){var m=String(r).toLowerCase().match(/^(\d?[a-zçãéíóúàâêô]+)(\d+)/); if(!m) return null; var s=livros.filter(function(k){return U.norm(sigla(k))===U.norm(m[1])&&((m[1]==="jó")===(k==="job"));})[0]; return s?{livro:s,cap:+m[2]}:null;}).filter(Boolean);}
  function filmesDo(l,c){return (window.FILMES_BIBLICOS||[]).filter(function(f){return refsFilme(f).some(function(r){return r.livro===l&&r.cap===c;});});}
  function imagensDo(l,c){return window.buscarImagensPorReferencias?window.buscarImagensPorReferencias([sigla(l).toLowerCase()+c+".1"]):[];}

  function refTxt(x){var t=U.NOME[x.livro]+" "+x.cap; if(x.vi) t+="."+x.vi+(x.vf&&x.capFim===x.cap&&x.vf!==x.vi?"-"+x.vf:""); if(x.capFim!==x.cap) t+=(x.vi?" a ":"-")+x.capFim+(x.vf?"."+x.vf:""); return t;}

  function lembrado(){try{return JSON.parse(localStorage.getItem("cabAberto"))||{};}catch(e){return {};}}
  function render(el,l,c,v,origem){
    var eras=erasDoLivro(l), sec=secularesDasEras(eras), ida=idadesDasEras(eras), dt=dataDoLivro(l), cl=classe(l);
    var ev=vizinhos(EVENTOS,l,c,v), ti=vizinhos(TITULOS,l,c,v), loc=locaisDo(l,c,v), fil=filmesDo(l,c), img=imagensDo(l,c);
    var aberto=el.aberto||(el.aberto=lembrado());
    function tl(cat,extra){return '<a class="tl" href="linha-do-tempo.html?cat='+cat+'&c='+l+'.'+c+(v?'&v='+v:'')+'&de='+origem+(extra||'')+'" title="Linha do tempo">⏳ linha</a>';}
    function linha(icone,nome,valor,cat){return '<div class="cl"><div class="cr">'+icone+' '+nome+'</div><div class="cv">'+(valor||'<span class="nada">sem dado na biblioteca</span>')+'</div>'+tl(cat)+'</div>';}
    var F=window.Fichas, volta="&c="+l+"."+c+"&de="+origem;
    function datas(t,p){return F.link(t,p,null,volta)+' <small>('+esc(p.inicio+" - "+p.fim)+')</small>';}
    function item(x,rot,evento){
      if(!x) return '<div class="seq"><b>'+rot+'</b><span class="nada">—</span></div>';
      return '<div class="seq'+(rot.indexOf("Atual")>=0?' agora':'')+'"><b>'+rot+'</b><span><a href="#" data-go="'+x.livro+'|'+x.cap+'|'+(x.vi||'')+'">'+esc(x.titulo)+'</a> <small>('+esc(refTxt(x))+')</small>'+(evento&&x.personagens.length?'<br><small>👤 '+esc(x.personagens.join(", "))+'</small>':'')+(x.fora?'<br><small class="fora">⚠️ fora da linha tradicional: '+esc(x.fora)+'</small>':'')+'</span></div>';
    }
    function trio(r,evento){return item(r.antes,"⏪ Anterior",evento)+(r.atual.length?r.atual.map(function(x){return item(x,"⏺️ Atual",evento);}).join(""):item(null,"⏺️ Atual"))+item(r.depois,"⏩ Próx.",evento);}
    function bloco(id,titulo,cat,corpo){var on=aberto[id]===undefined?id==="ev":aberto[id]; return '<details data-d="'+id+'"'+(on?' open':'')+'><summary>'+titulo+'</summary>'+corpo+'<div class="rodape">'+tl(cat)+'</div></details>';}
    var lid=eras.map(function(e){return '<div><small>'+esc(e.nome)+':</small> '+e.lideres.map(function(x){return x.nome.charAt(0)==="("?esc(x.nome):F.linkLider(x,null,volta);}).join(", ")+'</div>';}).join("");
    var pers=uniq([].concat.apply([],ev.atual.map(function(x){return x.personagens;})));
    var h='<div class="cab-ref">📖 '+esc(U.NOME[l]+" "+c+(v?"."+v:""))+'</div>';
    h+=bloco("ev","🌟 Eventos","eventos",trio(ev,true));
    h+=bloco("ti","📑 Títulos de seção","titulos",trio(ti,false));
    var d='';
    d+=linha("📅","Data",dt?esc(dt.texto)+' <small>🔮 estimativa pela posição do livro na era</small>':'',"data");
    d+=linha("📜","Era",eras.map(function(e){return datas("era",e);}).join("<br>"),"era");
    d+=linha("👑","Líderes da era",lid,"lideres");
    d+=linha("📚","Classificação",esc(cl),"classificacao");
    d+=linha("⏳","Período secular",sec.map(function(e){return datas("secular",e);}).join("<br>"),"secular");
    d+=linha("🏰","Período da humanidade",ida.map(function(e){return datas("humanidade",e);}).join("<br>"),"humanidade");
    d+=linha("🚩","Locais",loc.map(function(o){return '<span class="chip">'+esc(o.local.nome)+' <small>('+esc(o.local.tipo)+(o.inferida?' 🔮':'')+')</small></span>';}).join(""),"locais");
    d+=linha("👤","Personagens",pers.map(function(p){return '<a class="chip" href="linha-do-tempo.html?cat=personagens&c='+l+'.'+c+'&de='+origem+'&p='+encodeURIComponent(p)+'">'+esc(p)+'</a>';}).join(""),"personagens");
    d+=linha("🎬","Filmes",fil.map(function(f){return '<div>'+esc(f.titulo)+(f.ano?' <small>('+f.ano+')</small>':'')+(f.links||[]).filter(function(k){return linkValido(k.url);}).map(function(k){return ' <a href="'+esc(k.url)+'" target="_blank">'+esc(k.plataforma)+'</a>';}).join("")+'</div>';}).join(""),"filmes");
    if(img.length) d+='<div class="cl"><div class="cr">🖼️ Imagem</div><div class="cv">'+img.map(function(i){return '<a href="'+esc(i.imagem)+'" target="_blank">'+esc(i.titulo)+'</a>';}).join("<br>")+'</div></div>';
    var on=!!aberto.ct;
    h+='<details data-d="ct"'+(on?' open':'')+'><summary>🧭 Contexto</summary>'+d+'</details>';
    el.innerHTML=h;
    Array.prototype.forEach.call(el.querySelectorAll("summary"),function(m){m.onclick=function(){var d=m.parentNode; aberto[d.dataset.d]=!d.open; try{localStorage.setItem("cabAberto",JSON.stringify(aberto));}catch(e){}};});
  }

  function vizinhoCap(l,c,passo){var i=ORD[l], n=c+passo; if(n>=1&&n<=BIB[l].length) return {livro:l,cap:n}; var k=livros[i+passo]; return k?{livro:k,cap:passo>0?1:BIB[k].length}:null;}
  function navega(els,l,c,ir){
    var a=vizinhoCap(l,c,-1), d=vizinhoCap(l,c,1);
    Array.prototype.forEach.call(els,function(el){
      el.innerHTML='<button class="btn sec" data-p="-1"'+(a?'':' disabled')+'>‹ Anterior'+(a?'<small>'+esc(U.NOME[a.livro]+" "+a.cap)+'</small>':'')+'</button><button class="btn sec" data-p="1"'+(d?'':' disabled')+'>Próx. ›'+(d?'<small>'+esc(U.NOME[d.livro]+" "+d.cap)+'</small>':'')+'</button>';
      el.onclick=function(e){var b=e.target.closest("[data-p]"); if(!b) return; var x=b.dataset.p==="1"?d:a; if(x) ir(x.livro,x.cap);};
    });
  }
  // posição vinda da URL: ?c=mt.5
  function daUrl(){var m=(new URLSearchParams(location.search).get("c")||"").match(/^(\w+)\.(\d+)$/); return m&&BIB[m[1]]&&BIB[m[1]][m[2]-1]?{livro:m[1],cap:+m[2]}:null;}

  window.CabBiblia={livros:livros,ORD:ORD,SLUG:SLUG,sigla:sigla,pos:pos,TITULOS:TITULOS,EVENTOS:EVENTOS,cobre:cobre,vizinhos:vizinhos,erasDoLivro:erasDoLivro,secularesDasEras:secularesDasEras,idadesDasEras:idadesDasEras,dataDoLivro:dataDoLivro,classe:classe,locais:locais,locaisDo:locaisDo,refsFilme:refsFilme,filmesDo:filmesDo,linkValido:linkValido,refTxt:refTxt,render:render,navega:navega,daUrl:daUrl};
})();

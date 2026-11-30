// Tabela de anotações estilo Excel (usada pela biblioteca central e pelas páginas de estudo).
// Config opcional antes de carregar: window.tabelaConfig = { filtroBase: fn(linha), ocultar: ["curso",...], aoDesenhar: fn(linhasVisiveis) }
(function(){
  var CFG=window.tabelaConfig||{};
  var NOME={gn:"Gênesis",ex:"Êxodo",lv:"Levítico",nm:"Números",dt:"Deuteronômio",js:"Josué",jz:"Juízes",rt:"Rute","1sm":"1 Samuel","2sm":"2 Samuel","1rs":"1 Reis","2rs":"2 Reis","1cr":"1 Crônicas","2cr":"2 Crônicas",ed:"Esdras",ne:"Neemias",et:"Ester",job:"Jó",sl:"Salmos",pv:"Provérbios",ec:"Eclesiastes",ct:"Cantares",is:"Isaías",jr:"Jeremias",lm:"Lamentações",ez:"Ezequiel",dn:"Daniel",os:"Oséias",jl:"Joel",am:"Amós",ob:"Obadias",jn:"Jonas",mq:"Miquéias",na:"Naum",hc:"Habacuque",sf:"Sofonias",ag:"Ageu",zc:"Zacarias",ml:"Malaquias",mt:"Mateus",mc:"Marcos",lc:"Lucas",jo:"João",at:"Atos",rm:"Romanos","1co":"1 Coríntios","2co":"2 Coríntios",gl:"Gálatas",ef:"Efésios",fp:"Filipenses",cl:"Colossenses","1ts":"1 Tessalonicenses","2ts":"2 Tessalonicenses","1tm":"1 Timóteo","2tm":"2 Timóteo",tt:"Tito",fm:"Filemom",hb:"Hebreus",tg:"Tiago","1pe":"1 Pedro","2pe":"2 Pedro","1jo":"1 João","2jo":"2 João","3jo":"3 João",jd:"Judas",ap:"Apocalipse"};
  var ABR={gn:"Gn",ex:"Êx",lv:"Lv",nm:"Nm",dt:"Dt",js:"Js",jz:"Jz",rt:"Rt","1sm":"1 Sm","2sm":"2 Sm","1rs":"1 Rs","2rs":"2 Rs","1cr":"1 Cr","2cr":"2 Cr",ed:"Ed",ne:"Ne",et:"Et",job:"Jó",sl:"Sl",pv:"Pv",ec:"Ec",ct:"Ct",is:"Is",jr:"Jr",lm:"Lm",ez:"Ez",dn:"Dn",os:"Os",jl:"Jl",am:"Am",ob:"Ob",jn:"Jn",mq:"Mq",na:"Na",hc:"Hc",sf:"Sf",ag:"Ag",zc:"Zc",ml:"Ml",mt:"Mt",mc:"Mc",lc:"Lc",jo:"Jo",at:"At",rm:"Rm","1co":"1 Co","2co":"2 Co",gl:"Gl",ef:"Ef",fp:"Fp",cl:"Cl","1ts":"1 Ts","2ts":"2 Ts","1tm":"1 Tm","2tm":"2 Tm",tt:"Tt",fm:"Fm",hb:"Hb",tg:"Tg","1pe":"1 Pe","2pe":"2 Pe","1jo":"1 Jo","2jo":"2 Jo","3jo":"3 Jo",jd:"Jd",ap:"Ap"};
  function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"");}
  var BUSCA={};Object.keys(NOME).forEach(function(k){BUSCA[norm(NOME[k])]=k;BUSCA[norm(ABR[k])]=k;BUSCA[k]=k;});BUSCA.salmo="sl";
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  var BIB=window.BIBLIA_ALMEIDA, AGUARDA="(aguardando ref)";
  function lerRef(t){
    var m=String(t).trim().match(/^(.*?[A-Za-zÀ-ú])\s*(\d+)[.:]([\d,\-]+)$/); if(!m) return null;
    var slug=BUSCA[norm(m[1])]; if(!slug||!BIB[slug]) return null;
    var cap=+m[2]; if(!BIB[slug][cap-1]) return null;
    var vs=[]; m[3].split(",").forEach(function(p){var a=p.split("-").map(Number),z=a[a.length-1];for(var v=a[0];v<=z;v++) if(BIB[slug][cap-1][v-1]) vs.push(v);});
    return vs.length?{livro:slug,cap:cap,vs:vs}:null;
  }
  function resumo(v){var o=[],i=0;while(i<v.length){var j=i;while(j+1<v.length&&v[j+1]===v[j]+1)j++;o.push(j>i?v[i]+"-"+v[j]:String(v[i]));i=j+1;}return o.join(",");}
  function rotulo(r){return NOME[r.livro]+" "+r.cap+"."+resumo(r.vs);}
  var LEG=window.legendasEstudo||[];
  var ORDEM=["curso","livro","ano","trimestre","licao","pagina","pastor","data","chave","alerta","pergunta","pg","palavra","respcent","df","nota","task","ref"];
  var COLS=ORDEM.map(function(c){return LEG.filter(function(l){return l.campo===c;})[0];}).filter(Boolean)
    .filter(function(l){return (CFG.ocultar||[]).indexOf(l.campo)<0;});
  var TODAS=(window.anotacoes||[]).map(function(r){var o=Object.assign({},r);o._refs=(r.ref||[]).map(lerRef).filter(Boolean);return o;});
  var ROWS=TODAS.filter(function(r){return CFG.filtroBase?CFG.filtroBase(r):true;});
  function vals(r,campo){
    if(campo==="ref") return r._refs.length?r._refs.map(function(x){return NOME[x.livro];}):[AGUARDA];
    var v=r[campo]; if(v==null||v==="") return []; return Array.isArray(v)?v.map(String):[String(v)];
  }
  function chaveOrd(c,a){ if(c==="data"){var m=a.match(/^(\d\d)\/(\d\d)\/(\d{4})$/);return m?m[3]+m[2]+m[1]:a;} if(c==="licao"||c==="pagina") return ("0000"+a).slice(-4); return a; }
  var F={}, marc={}, selRef={}, extras=[];
  // filtros iniciais (ex.: página de estudo abre já filtrada por curso e lição)
  Object.keys(CFG.preFiltro||{}).forEach(function(c){ var set={}; CFG.preFiltro[c].forEach(function(v){set[String(v)]=true;}); F[c]={set:set,q:"",modo:"OU"}; });
  function passa(r){
    return Object.keys(F).every(function(c){
      var f=F[c],vs=(c==="etiquetas")?(r.etiquetas||[]):vals(r,c);
      if(f.q&&vs.join(" ").toLowerCase().indexOf(f.q.toLowerCase())<0) return false;
      var ks=Object.keys(f.set||{}).filter(function(k){return f.set[k];});
      if(!ks.length) return true;
      return (f.modo==="E")?ks.every(function(k){return vs.indexOf(k)>-1;}):ks.some(function(k){return vs.indexOf(k)>-1;});
    });
  }
  function ativo(c){var f=F[c];return !!f&&(!!f.q||Object.keys(f.set||{}).some(function(k){return f.set[k];}));}
  function $(id){return document.getElementById(id);}
  function desenhar(){
    var vis=ROWS.filter(passa), h='<thead><tr><th class="sel"></th>';
    COLS.forEach(function(c){h+='<th class="'+(c.grupo==="rastreio"?"rast":"")+'"><span class="mk">'+esc(c.marca)+'</span><button class="fb'+(ativo(c.campo)?' ativo':'')+'" data-f="'+c.campo+'">▾</button></th>'+(c.campo==="ref"?'<th><span class="mk">✝️ TRECHO</span></th>':'');});
    h+='<th><span class="mk">Etiquetas</span><button class="fb'+(ativo("etiquetas")?' ativo':'')+'" data-f="etiquetas">▾</button></th></tr></thead><tbody>';
    vis.forEach(function(r){
      h+='<tr'+(marcada(r)?' class="marcada"':'')+'><td class="sel"><input type="checkbox" data-m="'+r.id+'"'+(marcada(r)?' checked':'')+' aria-label="Marcar linha"></td>';
      COLS.forEach(function(c){
        var t;
        if(c.campo==="ref") t=r._refs.length?r._refs.map(function(x,i){return '<span class="rf'+(selRef[r.id+":"+i]?' on':'')+'" data-rf="'+r.id+':'+i+'">'+esc(rotulo(x))+'</span>';}).join(""):'<span class="aguarda">aguardando ref</span>';
        else t=vals(r,c.campo).map(esc).join(", ");
        h+='<td>'+t+'</td>';
        if(c.campo==="ref") h+='<td class="trc">'+textoSel(r)+'</td>';
      });
      h+='<td>'+(r.etiquetas||[]).map(function(t){return '<span class="tg">'+esc(t)+'</span>';}).join("")+(r.exemplo?'<span class="ex">exemplo</span>':'')+'</td></tr>';
    });
    h+='</tbody>';
    if(!vis.length) h+='<tbody><tr><td colspan="'+(COLS.length+2)+'" class="vazio">Nenhuma linha com esses filtros.</td></tr></tbody>';
    $("tab").innerHTML=h;
    var chips=[];
    Object.keys(F).forEach(function(c){ if(!ativo(c)) return; var f=F[c],nome=(c==="etiquetas")?"Etiquetas":(LEG.filter(function(l){return l.campo===c;})[0]||{marca:c}).marca;
      var ks=Object.keys(f.set||{}).filter(function(k){return f.set[k];});
      var txt=nome+": "+ks.join(f.modo==="E"?" E ":" ou ")+(f.q?(ks.length?" + ":"")+'contém "'+f.q+'"':"");
      chips.push('<span class="fchip">'+esc(txt)+'<button data-x="'+c+'" aria-label="Remover filtro">×</button></span>'); });
    $("barra").innerHTML='<span class="n">'+vis.length+' de '+ROWS.length+' linhas</span>'+chips.join("")+(chips.length?'<button class="btn sec" id="limpaTudo">Limpar filtros</button>':"");
    var fr=$("filtrosRapidos");
    if(fr) fr.innerHTML=COLS.map(function(c){return '<button class="chipf'+(ativo(c.campo)?' ativo':'')+'" data-f="'+c.campo+'">'+esc(c.marca)+' ▾</button>';}).join("")+'<button class="chipf'+(ativo("etiquetas")?' ativo':'')+'" data-f="etiquetas">Etiquetas ▾</button>';
    painelTrechos();
    if(CFG.aoDesenhar) CFG.aoDesenhar(vis,{rotulo:rotulo,BIB:BIB,esc:esc,marc:marc});
  }
  var painel=$("painel"), aberto=null;
  function abrirPainel(campo,btn){
    aberto=campo; var f=F[campo]=F[campo]||{set:{},q:"",modo:"OU"};
    var leg=LEG.filter(function(l){return l.campo===campo;})[0]||{}, texto=leg.filtro==="texto", ehEt=campo==="etiquetas";
    var cont={}; ROWS.forEach(function(r){(ehEt?(r.etiquetas||[]):vals(r,campo)).forEach(function(v){cont[v]=(cont[v]||0)+1;});});
    var keys=Object.keys(cont).sort(function(a,b){var x=chaveOrd(campo,a),y=chaveOrd(campo,b);return x<y?-1:x>y?1:0;});
    var h='<h4>'+(ehEt?"Etiquetas":esc(leg.marca||campo))+'</h4>';
    if(ehEt) h+='<div class="modo">Mostrar linhas que têm: <label style="display:inline-flex;gap:4px"><input type="radio" name="modo" value="E"'+(f.modo==="E"?" checked":"")+'> todas as marcadas (E)</label> <label style="display:inline-flex;gap:4px"><input type="radio" name="modo" value="OU"'+(f.modo!=="E"?" checked":"")+'> qualquer uma (OU)</label></div>';
    if(texto||ehEt) h+='<input type="search" id="pq" placeholder="'+(texto?'Buscar palavra na frase':'Buscar etiqueta')+'" value="'+esc(texto?f.q:"")+'">';
    h+='<div class="corpo" id="pl">';
    if(!texto) h+=keys.map(function(k){return '<label><input type="checkbox" data-v="'+esc(k)+'"'+(f.set[k]?" checked":"")+'> '+esc(k)+'<span class="c">'+cont[k]+'</span></label>';}).join("")||'<p class="vazio">Sem valores.</p>';
    else h+='<p class="vazio">Digite uma palavra: mostra as linhas em que a frase a contém.</p>';
    h+='</div><div class="pe"><button class="btn sec" id="pLimpa">Limpar</button><button class="btn" id="pOk">Fechar</button></div>';
    painel.innerHTML=h; painel.hidden=false;
    var r=btn.getBoundingClientRect(), w=Math.min(300,window.innerWidth*0.94);
    painel.style.left=Math.max(6,Math.min(r.left,window.innerWidth-w-6))+"px"; painel.style.top=(r.bottom+4)+"px";
  }
  $("tab").addEventListener("click",function(e){
    var b=e.target.closest("[data-f]"); if(b){ if(!painel.hidden&&aberto===b.dataset.f){painel.hidden=true;aberto=null;} else abrirPainel(b.dataset.f,b); return; }
    var rf=e.target.closest("[data-rf]"); if(rf){ var k=rf.dataset.rf, rid=k.split(":")[0]; if(selRef[k]) delete selRef[k]; else selRef[k]=1;
      var rr=ROWS.filter(function(x){return x.id===rid;})[0]; var alg=rr._refs.some(function(x,i){return selRef[rid+":"+i];}); if(alg) marc[rid]=1; else delete marc[rid]; desenhar(); }
  });
  if($("filtrosRapidos")) $("filtrosRapidos").addEventListener("click",function(e){ var b=e.target.closest("[data-f]"); if(!b) return; if(!painel.hidden&&aberto===b.dataset.f){painel.hidden=true;aberto=null;} else abrirPainel(b.dataset.f,b); });
  $("tab").addEventListener("change",function(e){ var m=e.target.closest("[data-m]"); if(!m) return; var rid=m.dataset.m, rr=ROWS.filter(function(x){return x.id===rid;})[0];
    if(m.checked){ marc[rid]=1; rr._refs.forEach(function(x,i){selRef[rid+":"+i]=1;}); } else { delete marc[rid]; rr._refs.forEach(function(x,i){delete selRef[rid+":"+i];}); } desenhar(); });
  painel.addEventListener("change",function(e){ var f=F[aberto]; if(e.target.dataset.v!=null) f.set[e.target.dataset.v]=e.target.checked; if(e.target.name==="modo") f.modo=e.target.value; desenhar(); });
  painel.addEventListener("input",function(e){ if(e.target.id!=="pq") return; var leg=LEG.filter(function(l){return l.campo===aberto;})[0]||{};
    if(leg.filtro==="texto"){ F[aberto].q=e.target.value.trim(); desenhar(); }
    else { var q=norm(e.target.value); painel.querySelectorAll("#pl label").forEach(function(l){l.style.display=(!q||norm(l.textContent).indexOf(q)>-1)?"":"none";}); } });
  painel.addEventListener("click",function(e){ if(e.target.id==="pOk"){painel.hidden=true;aberto=null;} if(e.target.id==="pLimpa"){delete F[aberto];painel.hidden=true;aberto=null;desenhar();} });
  document.addEventListener("click",function(e){ if(!painel.hidden&&!painel.contains(e.target)&&!e.target.closest("[data-f]")){painel.hidden=true;aberto=null;} });
  $("trechos").addEventListener("click",function(e){ var b=e.target.closest("[data-xx]"); if(!b) return; extras=extras.filter(function(x){return rotulo(x)!==b.dataset.xx;}); desenhar(); });
  $("barra").addEventListener("click",function(e){ var x=e.target.closest("[data-x]"); if(x){delete F[x.dataset.x];desenhar();return;} if(e.target.id==="limpaTudo"){F={};desenhar();} });
  function marcada(r){ return !!marc[r.id]; }
  function versos(x){return x.vs.map(function(v){return '<sup>'+v+'</sup>'+esc(BIB[x.livro][x.cap-1][v-1])+" ";}).join("");}
  function textoSel(r){
    return r._refs.map(function(x,i){ return selRef[r.id+":"+i]?'<div class="tr"><b>'+esc(rotulo(x))+'</b> '+versos(x)+'</div>':""; }).join("");
  }
  function campo(rot,v){ return v?'<div class="meta"><b>'+rot+':</b> '+esc(v)+'</div>':""; }
  function cartao(r,x){
    var h='<div class="passagem">';
    if(r.pergunta) h+='<div class="meta">❓ <b>'+esc(r.pergunta)+'</b></div>';
    h+=x?'<h3>✝️ '+esc(rotulo(x))+(window.AcoesTrecho?' '+AcoesTrecho.barra(rotulo(x)):'')+'</h3><div class="vers">'+versos(x)+'</div>':'<h3><span class="aguarda">aguardando ref</span></h3>';
    var mm=[]; if(r.pastor&&r.pastor.length)mm.push("<b>Pastor:</b> "+esc(r.pastor.join(", "))); if(r.data&&r.data.length)mm.push("<b>Data:</b> "+esc(r.data.join(", ")));
    if(mm.length) h+='<div class="meta">'+mm.join(" · ")+'</div>';
    h+=campo("Chave",r.chave)+campo("Alerta",r.alerta)+campo("Resposta central",r.respcent)+campo("Definição",r.df)+campo("Nota",r.nota)+campo("Tarefa",r.task);
    var rast=[["#CURSO",r.curso],["#LIVRO",r.livro],["#ANO",r.ano],["#TRIMESTRE",r.trimestre],["#LICAO",r.licao],["#PAGINA",r.pagina]].filter(function(z){return z[1]!==undefined&&z[1]!=="";}).map(function(z){return z[0]+" "+z[1];});
    h+='<div class="meta">'+rast.map(function(t){return '<span class="tg rast">'+esc(t)+'</span>';}).join("")+(r.etiquetas||[]).map(function(t){return '<span class="tg">'+esc(t)+'</span>';}).join("")+(r.exemplo?'<span class="ex">exemplo</span>':'')+'</div></div>';
    return h;
  }
  function painelTrechos(){
    var el=$("trechos"), h="";
    extras.forEach(function(x){ h+='<div class="passagem"><h3>✝️ '+esc(rotulo(x))+(window.AcoesTrecho?' '+AcoesTrecho.barra(rotulo(x)):'')+' <button class="btn sec" data-xx="'+esc(rotulo(x))+'" style="padding:1px 8px">×</button></h3><div class="vers">'+versos(x)+'</div></div>'; });
    ROWS.forEach(function(r){
      if(!marc[r.id]) return;
      if(!r._refs.length){ h+=cartao(r,null); return; }
      r._refs.forEach(function(x,i){ if(selRef[r.id+":"+i]) h+=cartao(r,x); });
    });
    el.innerHTML=h||'<p class="vazio">Marque linhas (caixinha à esquerda) ou toque numa referência da tabela: o trecho aparece na coluna ✝️ TRECHO e aqui embaixo, com as marcações e etiquetas.</p>';
  }
  function mostrar(){ desenhar(); }
  $("marcarVis").addEventListener("click",function(){ ROWS.filter(passa).forEach(function(r){marc[r.id]=1;r._refs.forEach(function(x,i){selRef[r.id+":"+i]=1;});}); desenhar(); });
  $("desmarcar").addEventListener("click",function(){ marc={}; selRef={}; extras=[]; desenhar(); });
  if($("abrir")){
    var abrir=function(){ var r=lerRef($("livre").value); if(!r){$("msg").textContent="Não entendi essa referência. Use o formato Livro cap.vers, por exemplo Rm 8.28.";return;} $("msg").textContent=""; if(!extras.some(function(e){return rotulo(e)===rotulo(r);})) extras.push(r); $("livre").value=""; desenhar(); };
    $("abrir").addEventListener("click",abrir); $("livre").addEventListener("keydown",function(e){if(e.key==="Enter")abrir();});
  }
  window.AnotTabela={linhasBase:ROWS,todas:TODAS,desenhar:desenhar,rotulo:rotulo,esc:esc};
  desenhar();
})();

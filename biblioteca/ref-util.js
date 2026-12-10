// Utilitário de referências bíblicas (nomes, abreviações, leitura de "Rm 8.28", "sl91:1-3" etc.)
// Usado pela página biblia.html. (A tabela tem a sua própria cópia, igual a esta.)
(function(){
  var NOME={gn:"Gênesis",ex:"Êxodo",lv:"Levítico",nm:"Números",dt:"Deuteronômio",js:"Josué",jz:"Juízes",rt:"Rute","1sm":"1 Samuel","2sm":"2 Samuel","1rs":"1 Reis","2rs":"2 Reis","1cr":"1 Crônicas","2cr":"2 Crônicas",ed:"Esdras",ne:"Neemias",et:"Ester",job:"Jó",sl:"Salmos",pv:"Provérbios",ec:"Eclesiastes",ct:"Cantares",is:"Isaías",jr:"Jeremias",lm:"Lamentações",ez:"Ezequiel",dn:"Daniel",os:"Oséias",jl:"Joel",am:"Amós",ob:"Obadias",jn:"Jonas",mq:"Miquéias",na:"Naum",hc:"Habacuque",sf:"Sofonias",ag:"Ageu",zc:"Zacarias",ml:"Malaquias",mt:"Mateus",mc:"Marcos",lc:"Lucas",jo:"João",at:"Atos",rm:"Romanos","1co":"1 Coríntios","2co":"2 Coríntios",gl:"Gálatas",ef:"Efésios",fp:"Filipenses",cl:"Colossenses","1ts":"1 Tessalonicenses","2ts":"2 Tessalonicenses","1tm":"1 Timóteo","2tm":"2 Timóteo",tt:"Tito",fm:"Filemom",hb:"Hebreus",tg:"Tiago","1pe":"1 Pedro","2pe":"2 Pedro","1jo":"1 João","2jo":"2 João","3jo":"3 João",jd:"Judas",ap:"Apocalipse"};
  var ABR={gn:"Gn",ex:"Êx",lv:"Lv",nm:"Nm",dt:"Dt",js:"Js",jz:"Jz",rt:"Rt","1sm":"1 Sm","2sm":"2 Sm","1rs":"1 Rs","2rs":"2 Rs","1cr":"1 Cr","2cr":"2 Cr",ed:"Ed",ne:"Ne",et:"Et",job:"Jó",sl:"Sl",pv:"Pv",ec:"Ec",ct:"Ct",is:"Is",jr:"Jr",lm:"Lm",ez:"Ez",dn:"Dn",os:"Os",jl:"Jl",am:"Am",ob:"Ob",jn:"Jn",mq:"Mq",na:"Na",hc:"Hc",sf:"Sf",ag:"Ag",zc:"Zc",ml:"Ml",mt:"Mt",mc:"Mc",lc:"Lc",jo:"Jo",at:"At",rm:"Rm","1co":"1 Co","2co":"2 Co",gl:"Gl",ef:"Ef",fp:"Fp",cl:"Cl","1ts":"1 Ts","2ts":"2 Ts","1tm":"1 Tm","2tm":"2 Tm",tt:"Tt",fm:"Fm",hb:"Hb",tg:"Tg","1pe":"1 Pe","2pe":"2 Pe","1jo":"1 Jo","2jo":"2 Jo","3jo":"3 Jo",jd:"Jd",ap:"Ap"};
  function norm(s){return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"");}
  var BUSCA={};Object.keys(NOME).forEach(function(k){BUSCA[norm(NOME[k])]=k;BUSCA[norm(ABR[k])]=k;BUSCA[k]=k;});BUSCA.salmo="sl";
  // com acento primeiro: "Jó" é Jó e "Jo" é João (sem acento os dois viram "jo")
  var EXATO={};Object.keys(NOME).forEach(function(k){[NOME[k],ABR[k],k].forEach(function(n){EXATO[String(n).toLowerCase().replace(/\s+/g,"")]=k;});});
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  var BIB=window.BIBLIA_ALMEIDA, AGUARDA="(aguardando ref)";
  function lerRef(t){
    var m=String(t).trim().match(/^(.*?[A-Za-zÀ-ú])\s*(\d+)[.:]([\d,\-]+)$/); if(!m) return null;
    var slug=EXATO[String(m[1]).toLowerCase().replace(/\s+/g,"")]||BUSCA[norm(m[1])]; if(!slug||!BIB[slug]) return null;
    var cap=+m[2]; if(!BIB[slug][cap-1]) return null;
    var vs=[]; m[3].split(",").forEach(function(p){var a=p.split("-").map(Number),z=a[a.length-1];for(var v=a[0];v<=z;v++) if(BIB[slug][cap-1][v-1]) vs.push(v);});
    return vs.length?{livro:slug,cap:cap,vs:vs}:null;
  }
  function resumo(v){var o=[],i=0;while(i<v.length){var j=i;while(j+1<v.length&&v[j+1]===v[j]+1)j++;o.push(j>i?v[i]+"-"+v[j]:String(v[i]));i=j+1;}return o.join(",");}
  function rotulo(r){return NOME[r.livro]+" "+r.cap+"."+resumo(r.vs);}
  window.RefUtil={NOME:NOME,ABR:ABR,norm:norm,esc:esc,lerRef:lerRef,rotulo:rotulo,BIB:BIB};
})();

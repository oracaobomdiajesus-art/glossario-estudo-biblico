// ============================================================
// AÇÕES DOS TRECHOS BÍBLICOS (usadas em todas as páginas do glossário)
//   📋 Copiar          copia "Livro cap.vers" + versículos numerados (Bíblia central, Almeida)
//   📖 Na Bíblia       abre biblia.html já no versículo/trecho
//   🔎 Bíblia (widget) caixa flutuante para pesquisar qualquer trecho na hora
// Precisa de: biblia-almeida.js e ref-util.js carregados antes.
// Uso: AcoesTrecho.barra("Sl 91.1-3") devolve o HTML dos botões.
// Para o widget flutuante: <script src="biblioteca/acoes-trecho.js" data-widget="1"></script>
// ============================================================
(function(){
  var U=window.RefUtil; if(!U) return;
  var BIB=U.BIB, esc=U.esc;
  var css=document.createElement("style");
  css.textContent=".acoes-trecho{display:inline-flex;gap:6px;margin-left:6px;vertical-align:middle;flex-wrap:wrap}"+
   ".acoes-trecho button,.acoes-trecho a{font-size:12px;line-height:1;padding:4px 8px;border:1px solid #cfc6e6;background:#fff;color:#4b2f8a;border-radius:12px;cursor:pointer;text-decoration:none;font-weight:600}"+
   "#bw-btn{position:fixed;right:14px;bottom:14px;z-index:9999;background:#4b2f8a;color:#fff;border:0;border-radius:24px;padding:12px 16px;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer}"+
   "#bw-pn{position:fixed;right:10px;bottom:64px;z-index:9999;width:min(420px,calc(100vw - 20px));max-height:70vh;overflow:auto;background:#fff;border:1px solid #cfc6e6;border-radius:12px;padding:12px;box-shadow:0 4px 16px rgba(0,0,0,.25);font-family:inherit;color:#222}"+
   "#bw-pn input{width:100%;box-sizing:border-box;font-size:16px;padding:8px;border:1px solid #cfc6e6;border-radius:8px}"+
   "#bw-pn .v{margin:6px 0;line-height:1.6;font-size:15px}#bw-pn sup{color:#4b2f8a;font-weight:700}#bw-pn h4{margin:8px 0 2px;color:#4b2f8a}#bw-pn .m{color:#c62828;font-size:13px}";
  document.head.appendChild(css);
  function texto(ref){
    var x=U.lerRef(ref); if(!x) return null;
    return U.rotulo(x)+" (Almeida, domínio público)\n"+x.vs.map(function(v){return v+" "+BIB[x.livro][x.cap-1][v-1];}).join("\n");
  }
  function copiarTexto(t,btn){
    var ok=function(){ if(btn){var o=btn.dataset.o||btn.textContent; btn.dataset.o=o; btn.textContent="✓ Copiado"; setTimeout(function(){btn.textContent=o;},1500);} };
    if(navigator.clipboard&&window.isSecureContext){ navigator.clipboard.writeText(t).then(ok,function(){fb();}); } else fb();
    function fb(){ var a=document.createElement("textarea"); a.value=t; a.style.position="fixed"; a.style.opacity="0"; document.body.appendChild(a); a.select(); try{document.execCommand("copy");}catch(e){} document.body.removeChild(a); ok(); }
  }
  function barra(ref){
    var x=U.lerRef(ref), r=x?U.rotulo(x):ref;
    return '<span class="acoes-trecho" data-ref="'+esc(ref).replace(/"/g,"&quot;")+'"><button type="button" data-ac="copiar">📋 Copiar</button><a data-ac="abrir" href="biblia.html?ref='+encodeURIComponent(r)+'" target="_blank" rel="noopener">📖 Na Bíblia</a></span>';
  }
  document.addEventListener("click",function(e){
    var b=e.target.closest('[data-ac="copiar"]'); if(!b) return;
    var box=b.closest(".acoes-trecho"), ref=box.dataset.ref, t=texto(ref);
    if(!t){ var c=box.closest('[id^="versiculo-"]')||box.parentElement; t=(c?c.innerText:ref).replace(/📋 Copiar|📖 Na Bíblia|ver mais[^\n]*|ver menos[^\n]*/g,"").trim(); }
    copiarTexto(t,b);
  });
  function widget(){
    var btn=document.createElement("button"); btn.id="bw-btn"; btn.type="button"; btn.textContent="🔎 Bíblia";
    var pn=document.createElement("div"); pn.id="bw-pn"; pn.hidden=true;
    pn.innerHTML='<b>Pesquisar na Bíblia central</b><input id="bw-in" type="text" placeholder="Ex.: Rm 8.28  ou  Salmos 91.1-3" autocapitalize="none"><div id="bw-out"></div>';
    document.body.appendChild(btn); document.body.appendChild(pn);
    btn.onclick=function(){ pn.hidden=!pn.hidden; if(!pn.hidden) document.getElementById("bw-in").focus(); };
    document.getElementById("bw-in").addEventListener("keydown",function(e){
      if(e.key!=="Enter") return; var ref=this.value.trim(), x=U.lerRef(ref), out=document.getElementById("bw-out");
      if(!x){ out.innerHTML='<p class="m">Não entendi essa referência. Use o formato Livro cap.vers, por exemplo Rm 8.28.</p>'; return; }
      var r=U.rotulo(x);
      out.innerHTML='<h4>✝️ '+esc(r)+'</h4>'+barra(r)+x.vs.map(function(v){return '<div class="v"><sup>'+v+'</sup>'+esc(BIB[x.livro][x.cap-1][v-1])+'</div>';}).join("");
    });
  }
  window.AcoesTrecho={barra:barra,texto:texto,copiar:copiarTexto};
  var s=document.currentScript; if(s&&s.dataset.widget){ if(document.body) widget(); else document.addEventListener("DOMContentLoaded",widget); }
})();

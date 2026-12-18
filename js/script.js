(function(){
  "use strict";
  var $  = function(s,c){return (c||document).querySelector(s);};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ano ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Navbar: estado + barra de progresso ---------- */
  var nav = $("#nav"), progress = $("#progress"), totop = $("#totop");
  function onScroll(){
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("is-stuck", y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y/h)*100 : 0) + "%";
    totop.classList.toggle("is-on", y > 700);
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
  totop.addEventListener("click", function(){
    window.scrollTo({top:0, behavior: reduce ? "auto" : "smooth"});
  });

  /* ---------- Menu mobile ---------- */
  var burger = $("#burger"), mobile = $("#mobile");
  function setMenu(open){
    burger.classList.toggle("is-open", open);
    mobile.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true":"false");
    burger.setAttribute("aria-label", open ? "Fechar menu":"Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function(){ setMenu(!mobile.classList.contains("is-open")); });
  $$("#mobile a").forEach(function(a){ a.addEventListener("click", function(){ setMenu(false); }); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape") setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, {threshold:.14, rootMargin:"0px 0px -8% 0px"});
  $$(".rv, .step").forEach(function(el){ io.observe(el); });

  /* ---------- Contadores ---------- */
  function animateCount(el){
    var target = parseFloat(el.dataset.count) || 0;
    if(reduce){ el.textContent = target; return; }
    var dur = 1500, t0 = null;
    function tick(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts - t0)/dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if(p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ animateCount(en.target); cio.unobserve(en.target); }
    });
  }, {threshold:.6});
  $$("[data-count]").forEach(function(el){ cio.observe(el); });

  /* ---------- Marquee: duplica conteúdo para loop infinito ---------- */
  var mq = $("#marquee");
  if(mq){ mq.innerHTML += mq.innerHTML; }

  /* ---------- Spotlight nos cards de serviço ---------- */
  $$(".svc").forEach(function(card){
    card.addEventListener("pointermove", function(e){
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- Tilt 3D sutil ---------- */
  if(!reduce && window.matchMedia("(hover:hover)").matches){
    $$(".tilt").forEach(function(el){
      el.addEventListener("pointermove", function(e){
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left)/r.width - .5;
        var py = (e.clientY - r.top)/r.height - .5;
        el.style.transform = "perspective(900px) rotateX(" + (-py*3.2) + "deg) rotateY(" + (px*3.6) + "deg) translateY(-3px)";
      });
      el.addEventListener("pointerleave", function(){
        el.style.transform = "";
      });
    });
  }

  /* ---------- Botões magnéticos ---------- */
  if(!reduce && window.matchMedia("(hover:hover)").matches){
    $$("[data-magnetic]").forEach(function(btn){
      btn.addEventListener("pointermove", function(e){
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width/2) * .22;
        var y = (e.clientY - r.top - r.height/2) * .30;
        btn.style.transform = "translate(" + x + "px," + y + "px)";
      });
      btn.addEventListener("pointerleave", function(){ btn.style.transform = ""; });
    });
  }

  /* ---------- Cursor personalizado ---------- */
  var cur = $("#cursor"), ring = $("#cursorRing");
  if(cur && window.matchMedia("(hover:hover) and (pointer:fine)").matches){
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("pointermove", function(e){
      mx = e.clientX; my = e.clientY;
      cur.style.opacity = 1; ring.style.opacity = 1;
      cur.style.transform = "translate3d(" + (mx-3.5) + "px," + (my-3.5) + "px,0)";
    });
    (function loop(){
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      var w = ring.offsetWidth/2;
      ring.style.transform = "translate3d(" + (rx-w) + "px," + (ry-w) + "px,0)";
      requestAnimationFrame(loop);
    })();
    $$("a, button, summary, .ba, input, textarea, select").forEach(function(el){
      el.addEventListener("pointerenter", function(){ ring.classList.add("is-hot"); });
      el.addEventListener("pointerleave", function(){ ring.classList.remove("is-hot"); });
    });
    document.addEventListener("pointerleave", function(){ cur.style.opacity = 0; ring.style.opacity = 0; });
  }

  /* ---------- Comparador antes/depois ---------- */
  var ba = $("#ba");
  if(ba){
    var dragging = false;
    function setPos(clientX){
      var r = ba.getBoundingClientRect();
      var p = ((clientX - r.left) / r.width) * 100;
      p = Math.max(2, Math.min(98, p));
      ba.style.setProperty("--pos", p + "%");
      ba.classList.add("moved");
    }
    ba.addEventListener("pointerdown", function(e){ dragging = true; ba.setPointerCapture(e.pointerId); setPos(e.clientX); });
    ba.addEventListener("pointermove", function(e){ if(dragging) setPos(e.clientX); });
    ["pointerup","pointercancel"].forEach(function(ev){
      ba.addEventListener(ev, function(){ dragging = false; });
    });
    ba.addEventListener("keydown", function(e){
      var current = parseFloat(getComputedStyle(ba).getPropertyValue("--pos")) || 50;
      if(e.key === "ArrowLeft"){ ba.style.setProperty("--pos", Math.max(2,current-4) + "%"); ba.classList.add("moved"); e.preventDefault(); }
      if(e.key === "ArrowRight"){ ba.style.setProperty("--pos", Math.min(98,current+4) + "%"); ba.classList.add("moved"); e.preventDefault(); }
    });
    ba.setAttribute("tabindex","0");
    ba.setAttribute("role","slider");
    ba.setAttribute("aria-label","Comparar antes e depois");
    ba.setAttribute("aria-valuemin","0"); ba.setAttribute("aria-valuemax","100"); ba.setAttribute("aria-valuenow","50");
  }

  /* ---------- Máscara simples de telefone ---------- */
  var tel = $("#telefone");
  if(tel){
    tel.addEventListener("input", function(){
      var d = tel.value.replace(/\D/g,"").slice(0,11);
      if(d.length > 6)      tel.value = "(" + d.slice(0,2) + ") " + d.slice(2,7) + "-" + d.slice(7);
      else if(d.length > 2) tel.value = "(" + d.slice(0,2) + ") " + d.slice(2);
      else                  tel.value = d;
    });
  }

  /* ---------- Toast ---------- */
  var toast = $("#toast"), toastMsg = $("#toastMsg"), toastT;
  function showToast(msg){
    toastMsg.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(function(){ toast.classList.remove("is-on"); }, 3800);
  }

  /* ---------- Formulário -> WhatsApp ---------- */
  var PHONE = "5541999999999"; // troque pelo número real
  var form = $("#form");
  function invalid(field, bad){
    field.closest(".field").classList.toggle("err", bad);
    return !bad;
  }
  if(form){
    $$("input, textarea, select", form).forEach(function(el){
      el.addEventListener("input", function(){ el.closest(".field").classList.remove("err"); });
      el.addEventListener("change", function(){ el.closest(".field").classList.remove("err"); });
    });

    form.addEventListener("submit", function(e){
      e.preventDefault();
      var nome     = $("#nome"),
          email    = $("#email"),
          empresa  = $("#empresa"),
          telefone = $("#telefone"),
          servico  = $("#servico"),
          orc      = $("#orcamento"),
          msg      = $("#msg");

      var ok = true;
      ok = invalid(nome, nome.value.trim().length < 2) && ok;
      ok = invalid(email, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) && ok;
      ok = invalid(servico, !servico.value) && ok;
      ok = invalid(msg, msg.value.trim().length < 8) && ok;

      if(!ok){
        showToast("Confira os campos destacados.");
        var firstErr = $(".field.err input, .field.err select, .field.err textarea");
        if(firstErr) firstErr.focus();
        return;
      }

      var texto =
        "*Novo contato — site Skyline*%0A%0A" +
        "*Nome:* " + encodeURIComponent(nome.value.trim()) + "%0A" +
        (empresa.value.trim() ? "*Empresa:* " + encodeURIComponent(empresa.value.trim()) + "%0A" : "") +
        "*E-mail:* " + encodeURIComponent(email.value.trim()) + "%0A" +
        (telefone.value.trim() ? "*WhatsApp:* " + encodeURIComponent(telefone.value.trim()) + "%0A" : "") +
        "*Serviço:* " + encodeURIComponent(servico.value) + "%0A" +
        (orc.value ? "*Investimento:* " + encodeURIComponent(orc.value) + "%0A" : "") +
        "%0A*Mensagem:*%0A" + encodeURIComponent(msg.value.trim());

      window.open("https://wa.me/" + PHONE + "?text=" + texto, "_blank", "noopener");
      showToast("Mensagem pronta — continuamos no WhatsApp.");
      form.reset();
    });
  }

  /* ---------- Scroll suave com offset da navbar ---------- */
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(e){
      var id = a.getAttribute("href");
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - (id === "#top" ? 0 : 74);
      window.scrollTo({top: top, behavior: reduce ? "auto" : "smooth"});
    });
  });

  /* ---------- Seção ativa na navbar ---------- */
  var links = $$(".nav__links a");
  var sio = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        links.forEach(function(l){
          l.style.color = (l.getAttribute("href") === "#" + en.target.id) ? "#fff" : "";
        });
      }
    });
  }, {threshold:.35, rootMargin:"-20% 0px -55% 0px"});
  ["estudio","servicos","processo","trabalhos","faq"].forEach(function(id){
    var s = document.getElementById(id); if(s) sio.observe(s);
  });
})();
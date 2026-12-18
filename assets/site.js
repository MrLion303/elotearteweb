
(function(){
  var path=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  var links=[['Inicio','index.html'],['Menú','menu.html'],['Arte','servicios.html'],['Eventos','eventos.html'],['El local','local.html'],['Contacto','contacto.html']];
  var wa='https://wa.me/528110390621';
  var nav=document.getElementById('site-header'), foot=document.getElementById('site-footer');
  if(nav){
    var menu=links.map(function(item){return '<a href="'+item[1]+'" '+(path===item[1]?'class="active" aria-current="page"':'')+'>'+item[0]+'</a>';}).join('');
    nav.innerHTML='<div class="topbar">🌽 Comida, arte y buenos momentos en Monterrey · <a href="'+wa+'?text='+encodeURIComponent('Hola, quiero información de EloteArte.')+'" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></div><div class="container nav-inner"><a class="brand" href="index.html" aria-label="EloteArte, inicio"><img src="eloteartefotos/branding/logo.png" alt="Logotipo de EloteArte"><span class="brand-name">EloteArte<small>antojitos & creatividad</small></span></a><nav class="nav-links" id="navLinks" aria-label="Navegación principal">'+menu+'</nav><div class="nav-actions"><a class="nav-wa" href="'+wa+'?text='+encodeURIComponent('Hola, quiero cotizar un evento con EloteArte.')+'" target="_blank" rel="noopener">Cotizar evento ↗</a><button class="menu-toggle" type="button" aria-label="Abrir menú" aria-controls="navLinks" aria-expanded="false">☰</button></div></div>';
  }
  if(foot){
    foot.innerHTML='<div class="container"><div class="footer-top"><div class="footer-about"><a class="footer-brand" href="index.html"><img src="eloteartefotos/branding/logo.png" alt=""><span><strong>EloteArte</strong><p>antojitos & creatividad</p></span></a><p class="footer-slogan">No quiero terapia, quiero Elote.</p></div><div class="footer-col"><h4>Explora</h4><a href="index.html">Inicio</a><a href="menu.html">Nuestro menú</a><a href="servicios.html">Experiencia artística</a><a href="eventos.html">Eventos</a></div><div class="footer-col"><h4>Visítanos</h4><a href="local.html">Conoce el local</a><a href="contacto.html">Contacto</a><span>Todos los días</span><span>Lun–jue y dom · 2:30–9:30 pm</span><span>Vie–sáb · 3:00–10:30 pm</span></div><div class="footer-col"><h4>Encuéntranos</h4><p class="footer-address">C. Ramón García Chavarría 2831, Chepevera, 64030 Monterrey, N.L.</p><a href="tel:+528110390621">+52 811 039 0621</a><a href="'+wa+'?text='+encodeURIComponent('Hola, quiero información de EloteArte.')+'" target="_blank" rel="noopener">WhatsApp ↗</a></div></div><div class="footer-divider"></div><div class="footer-bottom"><p class="copyright">© <span id="copyright-year">'+new Date().getFullYear()+'</span> <a href="index.html">EloteArte</a>. Todos los derechos reservados.</p><div class="socials" aria-label="Redes sociales"><a href="https://www.instagram.com/elotearte.mty/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7zm5 2.3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6zm5.8-3.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/></svg></a><a href="https://www.facebook.com/elotearte.mty" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4v2H7v3.1h2.8v8h3.6z"/></svg></a><a href="https://www.tiktok.com/@eloteartee" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.1a6.4 6.4 0 0 1-4-1.4v8.1a6 6 0 1 1-5.2-5.9v3.2a2.8 2.8 0 1 0 2 2.7V2h3.2c.2 2 1.8 3.6 4 3.8v1.3z"/></svg></a></div></div></div>';
  }
  var toggle=document.querySelector('.menu-toggle'), linksEl=document.querySelector('.nav-links');
  if(toggle&&linksEl){
    function closeMobileMenu(){
      linksEl.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Abrir menú');
      toggle.textContent='☰';
    }
    toggle.addEventListener('click',function(){
      var open=linksEl.classList.toggle('open');
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');
      toggle.textContent=open?'×':'☰';
    });
    linksEl.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMobileMenu);});
    document.addEventListener('click',function(event){
      if(linksEl.classList.contains('open')&&!event.target.closest('.nav-inner'))closeMobileMenu();
    });
    document.addEventListener('keydown',function(event){
      if(event.key==='Escape'&&linksEl.classList.contains('open')){closeMobileMenu();toggle.focus();}
    });
  }
  document.querySelectorAll('[data-menu-tab]').forEach(function(button){
    button.addEventListener('click',function(){
      var target=button.dataset.menuTab;
      document.querySelectorAll('[data-menu-tab]').forEach(function(b){b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
      document.querySelectorAll('[data-menu-category]').forEach(function(section){section.hidden=section.dataset.menuCategory!==target;});
    });
  });
  function activateMenuFromHash(){
    var target=location.hash.replace('#','');
    var tab=document.querySelector('[data-menu-tab="'+target+'"]');
    if(tab)tab.click();
  }
  if(location.hash)activateMenuFromHash();
  window.addEventListener('hashchange',activateMenuFromHash);
  document.querySelectorAll('[data-menu-tab]').forEach(function(button){
    button.addEventListener('click',function(){history.replaceState(null,'','#'+button.dataset.menuTab);});
  });
  var form=document.getElementById('event-quote-form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();if(!form.reportValidity())return;
    var d=new FormData(form);
    var msg=['Hola, quiero cotizar un evento con EloteArte.','Fecha: '+d.get('date'),'Número de invitados: '+d.get('guests'),'Horario deseado: '+d.get('time'),'Opción: '+d.get('option'),d.get('details')?'Detalles: '+d.get('details'):''].filter(Boolean).join('\n');
    window.open(wa+'?text='+encodeURIComponent(msg),'_blank','noopener');
  });
  document.querySelectorAll('[data-wa-message]').forEach(function(link){link.href=wa+'?text='+encodeURIComponent(link.dataset.waMessage);link.target='_blank';link.rel='noopener';});

  // Entradas al desplazarse, inspiradas en el portafolio creativo.
  var revealObserver = null;
  var revealSelector = '.hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .lead, .hero-copy > .hero-actions, .hero-copy > .hero-note, .hero-art, .feature, .section-head, .card, .photo-card, .art-card, .package-card, .rental-card, .menu-intro, .menu-item, .detail-box, .price-table, .extra-note, .quote-aside, .quote-form, .gallery-grid img, .hours-card, .amenity, .contact-card, .footer-top > *, .footer-bottom';
  function prepareReveal(container) {
    if (!container) return;
    var candidates = container.matches && container.matches(revealSelector) ? [container] : [];
    candidates = candidates.concat(Array.from(container.querySelectorAll ? container.querySelectorAll(revealSelector) : []));
    var siblingCounts = new Map();
    candidates.forEach(function(element) {
      if (element.classList.contains('reveal')) return;
      var parent = element.parentElement;
      var count = siblingCounts.get(parent) || 0;
      siblingCounts.set(parent, count + 1);
      element.style.setProperty('--reveal-delay', Math.min(count * 85, 340) + 'ms');
      element.classList.add('reveal');
      if (revealObserver) revealObserver.observe(element);
      else element.classList.add('is-visible');
    });
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  }
  prepareReveal(document.querySelector('main'));
  prepareReveal(document.querySelector('footer'));
  document.querySelectorAll('[data-menu-tab]').forEach(function(button) {
    button.addEventListener('click', function() {
      var visibleCategory = document.querySelector('[data-menu-category]:not([hidden])');
      if (visibleCategory) prepareReveal(visibleCategory);
    });
  });

})();

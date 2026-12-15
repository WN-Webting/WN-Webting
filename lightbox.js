/* Großansicht für Bilder: Klick oder Enter öffnet, Klick, Esc oder × schließt. */
(function(){
  var targets = document.querySelectorAll('.service-media, .ab-shot');
  if(!targets.length || !window.HTMLDialogElement) return;

  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<button type="button" class="lightbox-close" aria-label="Großansicht schließen">&times;</button><img alt="" />';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  box.addEventListener('click', function(){ box.close(); });
  box.addEventListener('close', function(){ document.documentElement.classList.remove('lightbox-open'); });

  targets.forEach(function(el){
    var img = el.tagName === 'IMG' ? el : el.querySelector('img');
    var hidden = el.closest('[aria-hidden="true"]');
    if(hidden) hidden.removeAttribute('aria-hidden');
    el.classList.add('zoomable');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', 'Bild groß ansehen' + (img.alt ? ': ' + img.alt : ''));
    function open(){
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      document.documentElement.classList.add('lightbox-open');
      box.showModal();
    }
    el.addEventListener('click', open);
    el.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); }
    });
  });
})();

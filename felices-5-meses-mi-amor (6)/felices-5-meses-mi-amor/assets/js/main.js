/* ============================================================
   main.js — lógica de toda la página
   (No necesitas editar este archivo; usa data.js para tus fotos)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------
     1) CIELO ESTRELLADO ANIMADO (canvas de fondo)
  --------------------------------------------------------- */
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w, h;

  function resizeCanvas(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars(){
    const count = Math.floor((w * h) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      baseAlpha: Math.random() * 0.5 + 0.25,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2
    }));
  }

  let t = 0;
  function drawStars(){
    ctx.clearRect(0, 0, w, h);
    t += 1;
    for (const s of stars){
      const twinkle = Math.sin(t * s.speed + s.phase) * 0.4 + 0.6;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 243, 238, ${s.baseAlpha * twinkle})`;
      ctx.fill();
    }
    requestAnimationFrame(drawStars);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion){
    drawStars();
  } else {
    // dibuja una sola vez, estático
    ctx.clearRect(0,0,w,h);
    for (const s of stars){
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(245,243,238,${s.baseAlpha})`;
      ctx.fill();
    }
  }

  /* ---------------------------------------------------------
     2) CORAZONES FLOTANTES SUTILES
  --------------------------------------------------------- */
  const heartsContainer = document.getElementById('floating-hearts');
  const heartSymbols = ['💙', '✦', '·'];

  function spawnHeart(){
    if (prefersReducedMotion) return;
    const el = document.createElement('span');
    el.className = 'floating-heart';
    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    const startX = Math.random() * 100;
    const duration = Math.random() * 8 + 9;
    const size = Math.random() * 10 + 12;
    const drift = (Math.random() * 80 - 40) + 'px';

    el.style.left = startX + 'vw';
    el.style.fontSize = size + 'px';
    el.style.animationDuration = duration + 's';
    el.style.setProperty('--drift', drift);

    heartsContainer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 500);
  }

  if (!prefersReducedMotion){
    setInterval(spawnHeart, 900);
    for (let i = 0; i < 5; i++) setTimeout(spawnHeart, i * 400);
  }

  /* ---------------------------------------------------------
     3) PANTALLA DE BIENVENIDA -> CONTENIDO PRINCIPAL
  --------------------------------------------------------- */
  const welcomeScreen = document.getElementById('welcome');
  const mainContent = document.getElementById('main-content');
  const enterBtn = document.getElementById('enter-btn');
  const bgMusic = document.getElementById('bg-music');

  enterBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('is-hidden');
    mainContent.classList.add('is-visible');
    document.body.classList.add('is-entered', 'presentation-mode');
    document.body.style.overflow = 'hidden';

    // Intentamos reproducir música automáticamente tras la interacción del usuario
    bgMusic.volume = 0.55;
    bgMusic.play().then(() => {
      setMusicIcon(true);
    }).catch(() => {
      // Si el navegador bloquea el autoplay, o si aún no existe el archivo de audio,
      // el usuario puede tocar el botón de música manualmente
      setMusicIcon(false);
    });

    initPresentationMode();
  });

  // Si el archivo de audio no existe o no carga, avisamos solo una vez (en consola,
  // para no interrumpir la experiencia romántica con alertas feas)
  bgMusic.addEventListener('error', () => {
    console.warn('No se encontró el archivo de música en assets/audio/clair-de-lune.mp3. Sube el archivo para que la música suene.');
  });

  // Bloquea el scroll mientras se muestra la bienvenida
  document.body.style.overflow = 'hidden';

  /* ---------------------------------------------------------
     4) CONTADOR DE TIEMPO JUNTOS
  --------------------------------------------------------- */
  const startDate = new Date(START_DATE);
  const elDays = document.getElementById('count-days');
  const elHours = document.getElementById('count-hours');
  const elMins = document.getElementById('count-mins');
  const elSecs = document.getElementById('count-secs');

  function updateCounter(){
    const now = new Date();
    let diff = Math.max(0, now - startDate);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);
    const mins = Math.floor(diff / (1000 * 60));
    diff -= mins * (1000 * 60);
    const secs = Math.floor(diff / 1000);

    elDays.textContent = days;
    elHours.textContent = String(hours).padStart(2, '0');
    elMins.textContent = String(mins).padStart(2, '0');
    elSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  /* ---------------------------------------------------------
     5) GALERÍA DINÁMICA (desde data.js)
  --------------------------------------------------------- */
  const galleryGrid = document.getElementById('gallery-grid');

  function buildGallery(){
    if (!GALLERY_PHOTOS || GALLERY_PHOTOS.length === 0){
      galleryGrid.innerHTML = `<p style="color:rgba(245,243,238,0.5); font-size:13px;">Aún no hay fotos. Edita assets/js/data.js para añadirlas 💙</p>`;
      return;
    }
    GALLERY_PHOTOS.forEach((photo, i) => {
      const item = document.createElement('div');
      item.className = 'gallery-item reveal';
      item.innerHTML = `
        <div class="gallery-veil">
          <span class="gallery-veil-icon">💙</span>
          <span class="gallery-veil-text">toca para ver</span>
        </div>
        <img src="${photo.src}" alt="${photo.caption || 'Foto de nosotros'}" loading="lazy"
             onerror="this.closest('.gallery-item').classList.add('placeholder'); this.remove(); this.closest('.gallery-item').innerHTML='📷 Sube esta foto a assets/img/'">
        ${photo.caption ? `<span class="gallery-caption">${photo.caption}</span>` : ''}
      `;
      item.addEventListener('click', () => {
        if (!item.classList.contains('is-uncovered')){
          // Primer toque: solo quita el velo y revela la foto
          item.classList.add('is-uncovered');
        } else {
          // Toques siguientes: abre la foto en grande
          openLightbox(photo.src, photo.caption);
        }
      });
      galleryGrid.appendChild(item);
    });
  }
  buildGallery();

  /* ---------------------------------------------------------
     6) LÍNEA DE TIEMPO DINÁMICA (desde data.js)
  --------------------------------------------------------- */
  const timelineList = document.getElementById('timeline-list');

  function buildTimeline(){
    if (!TIMELINE_EVENTS || TIMELINE_EVENTS.length === 0) return;
    TIMELINE_EVENTS.forEach(ev => {
      const item = document.createElement('div');
      item.className = 'timeline-item reveal';
      item.innerHTML = `
        <p class="timeline-date">${ev.date}</p>
        <h3 class="timeline-title">${ev.title}</h3>
        <p class="timeline-text">${ev.text}</p>
        ${ev.img ? `<div class="timeline-img"><img src="${ev.img}" alt="${ev.title}" loading="lazy" onerror="this.closest('.timeline-img').remove()"></div>` : ''}
      `;
      if (ev.img){
        item.querySelector('img').addEventListener('click', () => openLightbox(ev.img, ev.title));
      }
      timelineList.appendChild(item);
    });
  }
  buildTimeline();

  /* ---------------------------------------------------------
     7) LIGHTBOX (ver foto en grande)
  --------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption){
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('is-open');
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    lightboxImg.src = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  /* ---------------------------------------------------------
     8) CARTA INTERACTIVA (sobre que se abre)
  --------------------------------------------------------- */
  const envelope = document.getElementById('envelope');
  const letterContent = document.getElementById('letter-content');

  function openEnvelope(){
    envelope.classList.add('is-open');
    setTimeout(() => {
      letterContent.classList.add('is-shown');
      letterContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500);
  }

  envelope.addEventListener('click', () => {
    if (!envelope.classList.contains('is-open')) openEnvelope();
  });
  envelope.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !envelope.classList.contains('is-open')){
      e.preventDefault();
      openEnvelope();
    }
  });

  /* ---------------------------------------------------------
     9) SORPRESA FINAL
  --------------------------------------------------------- */
  const finaleBtn = document.getElementById('finale-btn');
  const finaleTriggerWrap = document.getElementById('finale-trigger-wrap');
  const finaleReveal = document.getElementById('finale-reveal');
  const finaleBurst = document.getElementById('finale-burst');

  finaleBtn.addEventListener('click', () => {
    finaleTriggerWrap.style.display = 'none';
    finaleReveal.classList.add('is-shown');
    burstHearts();
  });

  function burstHearts(){
    if (prefersReducedMotion) return;
    for (let i = 0; i < 24; i++){
      const span = document.createElement('span');
      span.textContent = ['💙','✦','⭐'][Math.floor(Math.random()*3)];
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * 140 + 40;
      span.style.position = 'absolute';
      span.style.left = '50%';
      span.style.top = '50%';
      span.style.fontSize = (Math.random() * 14 + 12) + 'px';
      span.style.transform = 'translate(-50%, -50%)';
      span.style.transition = `transform 1.1s cubic-bezier(.22,1,.36,1), opacity 1.1s ease`;
      span.style.opacity = '1';
      finaleBurst.appendChild(span);
      requestAnimationFrame(() => {
        span.style.transform = `translate(${Math.cos(angle)*dist - 50}%, ${Math.sin(angle)*dist - 50}%)`;
        span.style.opacity = '0';
      });
      setTimeout(() => span.remove(), 1200);
    }
  }

  /* ---------------------------------------------------------
     10) BOTÓN DE MÚSICA FLOTANTE
  --------------------------------------------------------- */
  const musicToggle = document.getElementById('music-toggle');
  const iconPlay = document.getElementById('music-icon-play');
  const iconPause = document.getElementById('music-icon-pause');

  function setMusicIcon(isPlaying){
    iconPlay.style.display = isPlaying ? 'none' : 'block';
    iconPause.style.display = isPlaying ? 'block' : 'none';
    musicToggle.classList.toggle('is-playing', isPlaying);
  }

  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused){
      bgMusic.play().then(() => setMusicIcon(true)).catch(() => {});
    } else {
      bgMusic.pause();
      setMusicIcon(false);
    }
  });

  /* ---------------------------------------------------------
     11) SCROLL HINT (botón "sigamos" en el hero)
  --------------------------------------------------------- */
  document.getElementById('scroll-hint').addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
     12) ANIMACIONES AL HACER SCROLL (reveal)
  --------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  function observeReveals(){
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }
  // Esperamos un tick para que la galería y timeline ya estén en el DOM
  setTimeout(observeReveals, 50);

  /* ---------------------------------------------------------
     13) MENÚ FLOTANTE DE NAVEGACIÓN RÁPIDA
  --------------------------------------------------------- */
  const quickNav = document.getElementById('quick-nav');
  const quickNavToggle = document.getElementById('quick-nav-toggle');

  quickNavToggle.addEventListener('click', () => {
    quickNav.classList.toggle('is-open');
  });

  document.querySelectorAll('.quick-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      goToSection(btn.dataset.target);
      quickNav.classList.remove('is-open');
    });
  });

  // Cierra el menú si se toca fuera de él
  document.addEventListener('click', (e) => {
    if (quickNav.classList.contains('is-open') && !quickNav.contains(e.target)){
      quickNav.classList.remove('is-open');
    }
  });

  /* ---------------------------------------------------------
     14) BOTÓN "VOLVER ARRIBA" Y "COMPARTIR"
  --------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');
  const shareBtn = document.getElementById('share-btn');
  const shareToast = document.getElementById('share-toast');

  backToTop.addEventListener('click', () => {
    if (document.body.classList.contains('presentation-mode')){
      goToSection('hero');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  shareBtn.addEventListener('click', async () => {
    const url = window.location.href;
    try {
      if (navigator.share){
        await navigator.share({ title: 'Felices 5 meses, mi amor 💙', url });
        return;
      }
      await navigator.clipboard.writeText(url);
    } catch (err) {
      // si falla el clipboard (por ejemplo abierto como archivo local), igual mostramos el toast
    }
    shareToast.classList.add('is-shown');
    setTimeout(() => shareToast.classList.remove('is-shown'), 2200);
  });

  /* ---------------------------------------------------------
     15) MODO PRESENTACIÓN: una sección a la vez, con botón "Siguiente"
  --------------------------------------------------------- */
  const SECTION_ORDER = ['hero', 'gallery', 'timeline', 'letter', 'finale'];
  let currentStep = 0;

  const dotsContainer = document.getElementById('presentation-dots');
  const navPrev = document.getElementById('nav-prev');
  const navNext = document.getElementById('nav-next');

  function buildDots(){
    dotsContainer.innerHTML = SECTION_ORDER
      .map((id, i) => `<span class="dot-step${i === 0 ? ' is-active' : ''}" data-step="${i}"></span>`)
      .join('');
  }

  function updateDots(){
    dotsContainer.querySelectorAll('.dot-step').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentStep);
    });
  }

  function showStep(index, direction){
    const prevSection = document.getElementById(SECTION_ORDER[currentStep]);
    const nextSection = document.getElementById(SECTION_ORDER[index]);

    if (prevSection && prevSection !== nextSection){
      prevSection.classList.add('is-leaving');
      prevSection.classList.remove('is-current');
      setTimeout(() => prevSection.classList.remove('is-leaving'), 500);
    }

    nextSection.classList.add('is-current');
    currentStep = index;
    updateDots();

    // Botón "Atrás" se oculta en la primera sección
    navPrev.classList.toggle('is-disabled', currentStep === 0);
    // Botón "Siguiente" se oculta en la última sección (la sorpresa final)
    navNext.classList.toggle('is-hidden', currentStep === SECTION_ORDER.length - 1);

    // Si llegamos a la galería o timeline, disparamos las animaciones reveal
    setTimeout(() => {
      nextSection.querySelectorAll('.reveal').forEach(el => el.classList.add('is-revealed'));
    }, 50);
  }

  function goToSection(id){
    const index = SECTION_ORDER.indexOf(id);
    if (index === -1 || index === currentStep) return;
    showStep(index);
  }

  function nextSectionStep(){
    if (currentStep < SECTION_ORDER.length - 1) showStep(currentStep + 1);
  }

  function prevSectionStep(){
    if (currentStep > 0) showStep(currentStep - 1);
  }

  navNext.addEventListener('click', nextSectionStep);
  navPrev.addEventListener('click', prevSectionStep);

  function initPresentationMode(){
    buildDots();
    document.getElementById(SECTION_ORDER[0]).classList.add('is-current');
    navPrev.classList.add('is-disabled');
    navNext.classList.remove('is-hidden');
  }

  // Permite avanzar con flechas del teclado (útil en PC)
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('presentation-mode')) return;
    if (e.key === 'ArrowRight') nextSectionStep();
    if (e.key === 'ArrowLeft') prevSectionStep();
  });

});

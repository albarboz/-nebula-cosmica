/* =====================================================
   NEBULA CÓSMICA — main.js
   - Custom cursor
   - Hero canvas mandala + particle field
   - Scroll reveal
   - Bilingual toggle (ES / EN)
   - Contact form handler
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── LANGUAGE DATA ──────────────────────────────────────
  const LANG = {
    es: {
      navAbout:    'Sobre Mí',
      navServices: 'Servicios',
      navEvents:   'Eventos',
      navContact:  'Contacto',
      heroEyebrow: 'Sanación · Presencia · Despertar',
      heroTitle1:  'Nebula',
      heroTitleEm: 'Cósmica',
      heroSub:     'Un espacio sagrado de sanación — donde el alma encuentra su camino de vuelta al amor.',
      heroCta1:    'Explorar',
      heroCta2:    'Reservar',
      aboutLabel:  'Sobre Mí',
      aboutH2a:    'Una Vida al',
      aboutH2b:    'Servicio Sagrado',
      aboutP1:     'Con años de práctica dedicada, he caminado el sendero de la sanación — no como un destino, sino como una relación viva con la inteligencia divina que se mueve en todas las cosas.',
      aboutP2:     'Mi viaje me ha llevado desde las <strong>tradiciones ancestrales</strong> de la medicina energética hasta la ciencia silenciosa del <strong>cuerpo y el alma</strong>. He estudiado con maestros de diversas tradiciones y siempre regreso a la misma verdad: la sanación comienza en el silencio.',
      aboutP3:     'Cada sesión que ofrezco es sostenida en un contenedor de profunda reverencia — por tu historia, la sabiduría de tu cuerpo y el hilo luminoso de tu devenir.',
      aboutQuote:  '"El cuerpo recuerda lo que la mente olvida. Aquí, te damos permiso de soltar."',
      aboutPhone:  'WhatsApp / Llamar',
      servLabel:   'Ofrendas',
      servH2a:     'Caminos Sagrados',
      servH2b:     'de Sanación',
      eventLabel:  'Eventos',
      eventH2a:    'Ceremonias &',
      eventH2b:    'Retiros',
      contactLabel:'Conectar',
      contactH2a:  'Comienza Tu',
      contactH2b:  'Viaje de Sanación',
      contactP:    'Cada camino de sanación comienza con un valiente primer paso. Te recibo exactamente como eres. Escríbeme y encontraremos juntos la puerta correcta.',
      formName:    'Nombre',
      formEmail:   'Correo Electrónico',
      formPhone:   'Teléfono (opcional)',
      formService: 'Servicio de interés',
      formSvcOpt0: 'Selecciona un servicio...',
      formSvcOpt1: 'Ceremonia de Sanación de Aborto',
      formSvcOpt2: 'Renacer Cuántico — Retiro',
      formSvcOpt3: 'Sanación Energética / Reiki',
      formSvcOpt4: 'Meditación y Canto Sanador',
      formSvcOpt5: 'Consulta General',
      formMsg:     'Mensaje',
      formBtn:     'Enviar Mensaje',
      formNote:    'Respuesta en 24–48 horas. Con amor y confidencialidad.',
      formSuccess: '✦ Gracias. Tu mensaje ha sido recibido. Te contactaré pronto. ✦',
      footerCopy:  '© 2025 Nebula Cósmica · Monroe, WA',
    },
    en: {
      navAbout:    'About',
      navServices: 'Services',
      navEvents:   'Events',
      navContact:  'Contact',
      heroEyebrow: 'Healing · Presence · Awakening',
      heroTitle1:  'Nebula',
      heroTitleEm: 'Cosmica',
      heroSub:     'A sacred healing sanctuary — where the soul finds its way back to love.',
      heroCta1:    'Explore',
      heroCta2:    'Book Now',
      aboutLabel:  'About',
      aboutH2a:    'A Lifetime of',
      aboutH2b:    'Sacred Service',
      aboutP1:     'With years of dedicated practice, I have walked the path of healing — not as a destination, but as a living relationship with the divine intelligence that moves through all things.',
      aboutP2:     'My journey has taken me through <strong>ancestral traditions</strong> of energy medicine and the quiet science of <strong>body and soul</strong>. I have learned from teachers of many traditions and always return to the same truth: healing begins in stillness.',
      aboutP3:     'Every session I offer is held in deep reverence — for your story, your body\'s wisdom, and the luminous thread of your becoming.',
      aboutQuote:  '"The body remembers what the mind forgets. Here, you are given permission to let go."',
      aboutPhone:  'WhatsApp / Call',
      servLabel:   'Offerings',
      servH2a:     'Sacred Healing',
      servH2b:     'Pathways',
      eventLabel:  'Events',
      eventH2a:    'Ceremonies &',
      eventH2b:    'Retreats',
      contactLabel:'Connect',
      contactH2a:  'Begin Your',
      contactH2b:  'Healing Journey',
      contactP:    'Every path to healing begins with a single courageous reach. I welcome you exactly as you are. Reach out and we will find the right door together.',
      formName:    'Name',
      formEmail:   'Email',
      formPhone:   'Phone (optional)',
      formService: 'Service of interest',
      formSvcOpt0: 'Select a service...',
      formSvcOpt1: 'Abortion Healing Ceremony',
      formSvcOpt2: 'Quantum Rebirth — Retreat',
      formSvcOpt3: 'Energy Healing / Reiki',
      formSvcOpt4: 'Meditation & Healing Chant',
      formSvcOpt5: 'General Inquiry',
      formMsg:     'Message',
      formBtn:     'Send Message',
      formNote:    'Response within 24–48 hours. With love and confidentiality.',
      formSuccess: '✦ Thank you. Your message has been received. I will be in touch soon. ✦',
      footerCopy:  '© 2025 Nebula Cosmica · Monroe, WA',
    }
  };

  let currentLang = 'es';

  function applyLang(lang) {
    currentLang = lang;
    const d = LANG[lang];
    document.querySelectorAll('[data-lang]').forEach(el => {
      const key = el.dataset.lang;
      if (d[key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = d[key];
        } else if (el.tagName === 'OPTION') {
          el.textContent = d[key];
        } else {
          el.innerHTML = d[key];
        }
      }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.l === lang);
    });
    document.documentElement.lang = lang;
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.l));
  });

  applyLang('es');

  // ── CURSOR ──────────────────────────────────────────────
  const cur     = document.getElementById('cur');
  const curRing = document.getElementById('curRing');
  let mx = 0, my = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left = mx + 'px';
    cur.style.top  = my + 'px';
    curRing.style.left = mx + 'px';
    curRing.style.top  = my + 'px';
  });

  document.querySelectorAll('a, button, .service-card, .event-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cur.style.width = cur.style.height = '18px';
      curRing.style.width = curRing.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
      cur.style.width = cur.style.height = '10px';
      curRing.style.width = curRing.style.height = '34px';
    });
  });

  // ── HERO CANVAS ─────────────────────────────────────────
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, cx, cy, t = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cx = W / 2; cy = H / 2;
  }
  window.addEventListener('resize', resize);
  resize();

  // Particles
  const PARTICLES = Array.from({ length: 220 }, () => ({
    x: Math.random() * 1,
    y: Math.random() * 1,
    r: Math.random() * 1.4 + 0.2,
    speed: Math.random() * 0.00015 + 0.00005,
    opacity: Math.random() * 0.7 + 0.1,
    twinkle: Math.random() * Math.PI * 2,
  }));

  function drawMandala() {
    const R = Math.min(W, H) * 0.38;
    const rings = [1, 0.72, 0.52, 0.35, 0.2];
    const petals = [8, 12, 16, 8, 6];

    rings.forEach((scale, ri) => {
      const r = R * scale;
      const n = petals[ri];
      const alpha = 0.08 + ri * 0.03;
      const pulse = 1 + Math.sin(t * 0.4 + ri * 1.2) * 0.012;

      // Ring
      ctx.beginPath();
      ctx.arc(cx, cy, r * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(212,149,106,${alpha * 1.5})`;
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Petals / spokes
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + t * 0.015 * (ri % 2 === 0 ? 1 : -1);
        const x2 = cx + Math.cos(angle) * r * pulse;
        const y2 = cy + Math.sin(angle) * r * pulse;

        // Spoke to center
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = `rgba(192,96,144,${alpha * 0.6})`;
        ctx.lineWidth = 0.4;
        ctx.stroke();

        // Star point glow
        ctx.beginPath();
        ctx.arc(x2, y2, 1.8 + Math.sin(t * 0.5 + i) * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,197,160,${alpha * 2.5})`;
        ctx.fill();
      }

      // Connecting arc between adjacent points
      for (let i = 0; i < n; i++) {
        const a1 = (i / n) * Math.PI * 2 + t * 0.015 * (ri % 2 === 0 ? 1 : -1);
        const a2 = ((i + 1) / n) * Math.PI * 2 + t * 0.015 * (ri % 2 === 0 ? 1 : -1);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a1) * r * pulse, cy + Math.sin(a1) * r * pulse);
        ctx.lineTo(cx + Math.cos(a2) * r * pulse, cy + Math.sin(a2) * r * pulse);
        ctx.strokeStyle = `rgba(212,149,106,${alpha * 0.7})`;
        ctx.lineWidth = 0.4;
        ctx.stroke();
      }
    });

    // Center glow
    const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.18);
    grd.addColorStop(0, `rgba(255,200,160,${0.25 + Math.sin(t * 0.4) * 0.05})`);
    grd.addColorStop(0.4, `rgba(192,96,144,0.08)`);
    grd.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.18, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    // Outer decorative hexagram
    for (let tri = 0; tri < 2; tri++) {
      const offset = tri * (Math.PI / 3);
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + offset + t * 0.008 * (tri === 0 ? 1 : -1);
        const rx = cx + Math.cos(a) * R * 0.88;
        const ry = cy + Math.sin(a) * R * 0.88;
        i === 0 ? ctx.moveTo(rx, ry) : ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(212,149,106,0.12)`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
  }

  function drawParticles() {
    PARTICLES.forEach(p => {
      p.twinkle += 0.025;
      const opacity = p.opacity * (0.6 + Math.sin(p.twinkle) * 0.4);
      ctx.beginPath();
      ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,197,160,${opacity})`;
      ctx.fill();
    });
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawParticles();
    drawMandala();
    t++;
    requestAnimationFrame(animate);
  }
  animate();

  // ── SCROLL REVEAL ────────────────────────────────────────
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ── CONTACT FORM ─────────────────────────────────────────
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // In production: replace with fetch() to your backend / Formspree / EmailJS
      form.style.display = 'none';
      success.style.display = 'block';
      success.innerHTML = LANG[currentLang].formSuccess;
    });
  }

  // ── SMOOTH NAV HIGHLIGHT ─────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${current}`
        ? 'var(--rose-gold)' : '';
    });
  });

});

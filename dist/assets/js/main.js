(function(){
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const root = document.documentElement;
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  });
})();

(function(){
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn?.addEventListener('click', () => menu?.classList.toggle('hidden'));
})();

(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const lines = [
    'Front-end limpo. Back-end escalável.',
    'Animações suaves + acessibilidade real.',
    'Performance, SEO e design responsivo.'
  ];

  // Se o usuário prefere menos movimento, mostra só a 1ª frase.
  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) { el.textContent = lines[0]; return; }

  // --- Reservar espaço: calcula a maior altura para o width atual ---
  function reserveSpace() {
    // sonda invisível com mesma tipografia/width do elemento
    const s = document.createElement('span');
    const cs = getComputedStyle(el);
    s.style.visibility = 'hidden';
    s.style.position = 'absolute';
    s.style.left = '-9999px';
    s.style.whiteSpace = 'normal';              // permite quebra igual ao real
    s.style.font = `${cs.fontStyle} ${cs.fontVariant} ${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.fontFamily}`;
    s.style.letterSpacing = cs.letterSpacing;
    s.style.wordSpacing = cs.wordSpacing;
    s.style.width = `${el.clientWidth || el.offsetWidth || 0}px`; // mede com mesma largura
    document.body.appendChild(s);

    let maxH = 0;
    for (const t of lines) {
      s.textContent = t;
      maxH = Math.max(maxH, s.getBoundingClientRect().height);
    }
    document.body.removeChild(s);

    el.style.display = 'inline-block';
    el.style.minHeight = Math.ceil(maxH) + 'px'; // altura fixa = maior frase
  }

  reserveSpace();
  // Recalcula ao redimensionar (debounce simples)
  let tId; 
  window.addEventListener('resize', () => { clearTimeout(tId); tId = setTimeout(reserveSpace, 150); });

  // --- Animação de digitação/remoção (igual à sua, só usa o espaço reservado) ---
  let i = 0, j = 0, del = false;
  function tick() {
    const text = lines[i];
    el.textContent = text.slice(0, j);

    if (!del && j < text.length) { j++; }
    else if (del && j > 0) { j--; }
    else if (!del && j === text.length) { del = true; setTimeout(tick, 1200); return; }
    else { del = false; i = (i + 1) % lines.length; }

    setTimeout(tick, del ? 28 : 36);
  }
  tick();
})();

(function(){
  const cards = document.querySelectorAll('.tilt');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width/2;
      const centerY = rect.height/2;
      const rotateX = (y - centerY) / 50;
      const rotateY = (x - centerX) / -50;
      card.style.transform = `translateY(-2px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

document.getElementById('year')?.append(new Date().getFullYear());

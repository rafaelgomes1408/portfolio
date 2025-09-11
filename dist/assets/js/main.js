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

(function(){
  const el = document.getElementById('typewriter');
  if(!el) return;
  const lines = [
    'Front-end limpo. Back-end escalável.',
    'Animações suaves + acessibilidade real.',
    'Performance, SEO e design responsivo.'
  ];
  let i = 0, j = 0, del = false;
  function tick(){
    const text = lines[i];
    el.textContent = text.slice(0, j);
    if(!del && j < text.length){ j++; }
    else if(del && j > 0){ j--; }
    else if(!del && j === text.length){ del = true; setTimeout(tick, 1200); return; }
    else { del = false; i = (i+1)%lines.length; }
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

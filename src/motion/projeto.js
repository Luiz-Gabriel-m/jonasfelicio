// PROJETO (Método): sanfona de 5 fotos que abre no hover, no foco, no clique e no toque.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { rolando } from './rolando.js';

export function projeto() {
  const secao = document.querySelector('.projeto');
  if (!secao) return null;
  const fotos = [...secao.querySelectorAll('.sanfona__foto')];

  function abre(i) {
    fotos.forEach((f, k) => {
      f.classList.toggle('is-aberta', k === i);
      f.setAttribute('aria-pressed', String(k === i));
    });
  }

  fotos.forEach((f, i) => {
    f.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !rolando.on) abre(i); });
    f.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !rolando.on && !f.classList.contains('is-aberta')) abre(i); });
    f.addEventListener('click', () => abre(i));
    f.addEventListener('focus', () => { if (f.matches(':focus-visible')) abre(i); });
    f.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      fotos[(i + d + fotos.length) % fotos.length].focus();
    });
  });

  ScrollTrigger.create({ trigger: secao, start: 'top 65%', once: true, onEnter: () => abre(0) });
  return { secao };
}

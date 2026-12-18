// PROJETO (Método): borda diagonal viva na rolagem + abertura em leque 3D das 5 lâminas da sanfona.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, CELULAR } from './ease.js';
import { rolando } from './rolando.js';

export function projeto() {
  const secao = document.querySelector('.projeto');
  if (!secao) return null;
  const fotos = [...secao.querySelectorAll('.sanfona__foto')];
  const titulo = secao.querySelector('.projeto__titulo');
  const pe = secao.querySelector('.projeto__pe');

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

  if (!REDUZIDO) {
    ScrollTrigger.create({
      trigger: secao,
      start: 'top bottom',
      end: 'top 20%',
      onUpdate: (st) => {
        const max = CELULAR() ? 38 : 76;
        const peVal = 14 + Math.sin(Math.PI * st.progress) * max;
        secao.style.setProperty('--pe', peVal.toFixed(1));
      },
    });

    if (titulo) {
      gsap.from(titulo, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.9,
        ease: 'kr-io',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: secao, start: 'top 84%', once: true },
      });
    }

    if (fotos.length) {
      gsap.from(fotos, {
        scaleY: 0.82,
        rotateY: CELULAR() ? 0 : 18,
        transformOrigin: 'bottom center',
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: secao.querySelector('.sanfona') || secao, start: 'top 86%', once: true },
      });
    }

    if (pe) {
      gsap.from(pe, {
        x: -28,
        opacity: 0,
        duration: 0.68,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: pe, start: 'top 92%', once: true },
      });
    }
  }

  ScrollTrigger.create({ trigger: secao, start: 'top 65%', once: true, onEnter: () => abre(0) });
  return { secao };
}

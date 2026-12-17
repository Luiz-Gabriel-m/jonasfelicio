// PRÉ-LOADER PREMIUM: carrega fontes + foto real da Hero, preenche 00% → 100% com a logo oficial
// e sai por corte diagonal limpo, disparando a entrada escalonada da Hero. Qualquer gesto pula.
import gsap from 'gsap';
import { REDUZIDO } from './ease.js';

export function abertura({ lenis, pronto, onEntra, onFim }) {
  const el = document.getElementById('abre');
  const root = document.documentElement;
  if (!el || !root.classList.contains('abertura')) {
    onEntra?.(true);
    onFim?.();
    return;
  }

  window.__abreRodando = true;
  lenis?.stop();

  const num = el.querySelector('.abre__num');
  const centro = el.querySelector('.abre__centro');
  let saiu = false;
  let carregou = false;
  let tlSaida = null;

  const estado = { p: 0 };
  const pinta = () => {
    el.style.setProperty('--p', estado.p.toFixed(4));
    if (num) num.textContent = `${String(Math.round(estado.p * 100)).padStart(2, '0')}%`;
  };

  function encerra(imediato = false) {
    if (saiu) return;
    saiu = true;
    offPula();
    gsap.killTweensOf(estado);
    tlSaida?.kill();
    root.classList.remove('abertura');
    el.remove();
    lenis?.start();
    if (imediato) onEntra?.(true);
    onFim?.();
  }

  function sair() {
    if (saiu) return;
    estado.p = 1;
    pinta();

    if (REDUZIDO) {
      el.style.transition = 'opacity 0.42s ease';
      el.style.opacity = '0';
      onEntra?.(true);
      setTimeout(() => encerra(false), 440);
      return;
    }

    tlSaida = gsap.timeline({
      onComplete: () => encerra(false),
    })
      .to(centro, { y: -22, opacity: 0, duration: 0.34, ease: 'power2.in' }, 0.08)
      .to(el, { '--corte': 1, duration: 0.72, ease: 'kr-io' }, 0.14)
      .call(() => onEntra?.(false), null, 0.32);
  }

  // qualquer gesto pula o pré-loader imediatamente
  const pula = () => encerra(true);
  const eventos = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  eventos.forEach((ev) => addEventListener(ev, pula, { passive: true, once: true }));
  function offPula() {
    eventos.forEach((ev) => removeEventListener(ev, pula));
  }

  // carrega Hero real + fontes em paralelo enquanto a barra sobe suavemente
  const fotoHero = document.querySelector('.hero-direta__busto');
  const esperaFoto = fotoHero && !fotoHero.complete
    ? new Promise((r) => {
        fotoHero.addEventListener('load', r, { once: true });
        fotoHero.addEventListener('error', r, { once: true });
        setTimeout(r, 900);
      })
    : Promise.resolve();

  const tudoPronto = Promise.all([pronto, esperaFoto]).then(() => { carregou = true; });

  // fase 1: sobe até 86% enquanto prepara; fase 2: fecha 100% e sai por corte diagonal
  gsap.to(estado, {
    p: 0.86,
    duration: 0.92,
    ease: 'power2.out',
    onUpdate: pinta,
    onComplete: () => {
      const fecha = () => {
        if (saiu) return;
        gsap.to(estado, {
          p: 1,
          duration: 0.3,
          ease: 'power2.inOut',
          onUpdate: pinta,
          onComplete: sair,
        });
      };
      if (carregou) fecha();
      else Promise.race([tudoPronto, new Promise((r) => setTimeout(r, 600))]).then(fecha);
    },
  });
}

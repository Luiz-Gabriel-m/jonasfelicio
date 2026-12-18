// HALTERE 3D INTERATIVO NA ROLAGEM: acompanha o visitante por toda a página em curva S suave,
// gira em 3D conforme o scroll, reage à velocidade da rolagem e flutua sutilmente quando parado.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, CELULAR, clamp } from './ease.js';

export function criarHaltere() {
  if (REDUZIDO) return null;
  if (document.querySelector('.haltere-guia')) return null;

  const wrap = document.createElement('div');
  wrap.className = 'haltere-guia';
  wrap.setAttribute('aria-hidden', 'true');

  const palco = document.createElement('div');
  palco.className = 'haltere-guia__palco';

  const img = document.createElement('img');
  img.className = 'haltere-guia__img';
  img.src = './img/obj-haltere.webp';
  img.alt = '';
  img.width = 967;
  img.height = 591;

  palco.append(img);
  wrap.append(palco);
  document.body.append(wrap);

  const mob = CELULAR();
  const baseOp = mob ? 0.54 : 0.88;

  // flutuação contínua suave no filho interno para não brigar com o scroll do pai
  gsap.to(img, {
    y: mob ? -6 : -10,
    rotation: 3.5,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
  });

  // posição inicial sutil na dobra inferior-direita da Hero
  gsap.set(wrap, {
    xPercent: -50,
    yPercent: -50,
    x: () => (CELULAR() ? innerWidth * 0.88 : innerWidth * 0.54),
    y: () => (CELULAR() ? innerHeight * 0.88 : innerHeight * 0.84),
    rotation: -18,
    scale: mob ? 0.68 : 0.82,
    opacity: baseOp,
  });

  // coreografia fluida na margem direita (nunca cruza por cima de títulos ou cards, mas gira 360° e dança com o scroll)
  const pontos = mob
    ? [
        { x: 0.91, y: 0.28, r: 42, s: 0.68, o: baseOp },
        { x: 0.9, y: 0.72, r: 128, s: 0.64, o: baseOp },
        { x: 0.92, y: 0.34, r: 210, s: 0.68, o: baseOp },
        { x: 0.9, y: 0.76, r: 295, s: 0.64, o: baseOp },
        { x: 0.91, y: 0.32, r: 375, s: 0.66, o: baseOp },
        { x: 0.9, y: 0.74, r: 450, s: 0.62, o: baseOp },
        { x: 0.88, y: 0.86, r: 500, s: 0.38, o: 0 },
      ]
    : [
        { x: 0.948, y: 0.3, r: 45, s: 0.9, o: baseOp },
        { x: 0.955, y: 0.72, r: 135, s: 0.84, o: baseOp },
        { x: 0.945, y: 0.28, r: 225, s: 0.9, o: baseOp },
        { x: 0.955, y: 0.74, r: 315, s: 0.84, o: baseOp },
        { x: 0.945, y: 0.3, r: 405, s: 0.88, o: baseOp },
        { x: 0.955, y: 0.72, r: 495, s: 0.84, o: baseOp },
        { x: 0.95, y: 0.88, r: 540, s: 0.4, o: 0 },
      ];

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });

  pontos.forEach((p) => {
    tl.to(wrap, {
      x: () => innerWidth * p.x,
      y: () => innerHeight * p.y,
      rotation: p.r,
      scale: p.s,
      opacity: p.o,
      ease: 'sine.inOut',
      duration: 1,
    });
  });

  // reação física à velocidade da rolagem (inclina o haltere conforme a aceleração)
  let alvoTilt = 0;
  let tilt = 0;
  let ultimoY = scrollY;
  const tick = () => {
    const dy = scrollY - ultimoY;
    ultimoY = scrollY;
    alvoTilt = clamp(dy * 0.45, -24, 24);
    tilt += (alvoTilt - tilt) * 0.12;
    if (Math.abs(tilt) > 0.05) {
      palco.style.transform = `rotate(${tilt.toFixed(2)}deg) rotateY(${(tilt * 0.9).toFixed(2)}deg)`;
    }
  };
  gsap.ticker.add(tick);

  return { wrap, tl };
}

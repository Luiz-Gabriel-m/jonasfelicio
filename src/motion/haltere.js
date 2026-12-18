// HALTERE 3D COMO MOUSE HOVER (somente mouse/desktop): segue o ponteiro com física suave,
// inclina com a velocidade do mouse, acende brilho ciano e cresce ao passar sobre botões, cards e controles.
import gsap from 'gsap';
import { REDUZIDO, TOQUE, clamp } from './ease.js';

const INTERATIVO = [
  'a',
  'button',
  'input',
  'label',
  '.botao',
  '.plano',
  '.modalidade',
  '.app-card',
  '.sanfona__foto',
  '.comparador',
  '.app-ui__item-main',
  '.app-ui__pill',
  '.app-ui__vid',
  '.app-ui__nav-btn',
].join(', ');

export function criarHaltere() {
  if (REDUZIDO || TOQUE) return null;
  if (matchMedia('(pointer: coarse)').matches) return null;
  if (document.querySelector('.haltere-cursor')) return null;

  const wrap = document.createElement('div');
  wrap.className = 'haltere-cursor';
  wrap.setAttribute('aria-hidden', 'true');

  const palco = document.createElement('div');
  palco.className = 'haltere-cursor__palco';

  const img = document.createElement('img');
  img.className = 'haltere-cursor__img';
  img.src = './img/obj-haltere.webp';
  img.alt = '';
  img.width = 967;
  img.height = 591;

  palco.append(img);
  wrap.append(palco);
  document.body.append(wrap);

  let visivel = false;
  let hover = false;
  let clicando = false;
  let ax = innerWidth * 0.5;
  let ay = innerHeight * 0.5;
  let x = ax;
  let y = ay;
  let tilt = -18;
  let giroHover = 0;

  const mostra = (on) => {
    if (visivel === on) return;
    visivel = on;
    wrap.classList.toggle('is-visivel', on);
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    ax = e.clientX;
    ay = e.clientY;
    if (!visivel) {
      x = ax;
      y = ay;
      mostra(true);
    }
    const alvo = e.target instanceof Element ? e.target.closest(INTERATIVO) : null;
    const emHover = Boolean(alvo);
    if (emHover !== hover) {
      hover = emHover;
      wrap.classList.toggle('is-hover', hover);
    }
  }, { passive: true });

  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    clicando = true;
    wrap.classList.add('is-clique');
  }, { passive: true });

  addEventListener('pointerup', () => {
    clicando = false;
    wrap.classList.remove('is-clique');
  }, { passive: true });

  document.addEventListener('mouseleave', () => mostra(false));
  addEventListener('blur', () => mostra(false));

  // loop 60/120fps suave com reação física à velocidade e rotação no hover
  const tick = () => {
    if (!visivel) return;
    const dx = ax - x;
    const dy = ay - y;
    x += dx * 0.16;
    y += dy * 0.16;

    const alvoTilt = clamp(-16 + dx * 0.55, -42, 22);
    tilt += (alvoTilt - tilt) * 0.14;
    const alvoHoverGiro = hover ? 26 : 0;
    giroHover += (alvoHoverGiro - giroHover) * 0.14;
    const rot = tilt + giroHover + (clicando ? -14 : 0);

    wrap.style.transform = `translate3d(${(x + 20).toFixed(1)}px, ${(y + 20).toFixed(1)}px, 0)`;
    palco.style.transform = `rotate(${rot.toFixed(2)}deg)`;
  };

  gsap.ticker.add(tick);
  return { wrap };
}

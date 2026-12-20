// Corredor 3D de imagens em perspectiva (port nativo do ImageStreamHero para vanilla JS/CSS).
// Dois trilhos espelhados correm do ponto de fuga em direção ao leitor usando unidades cqw,
// projeção geométrica de tamanho aparente (escala constante entre cards) e pausa automática fora da tela.
import { CELULAR } from './ease.js';

const IMAGENS = [
  { src: './img/metodo-1.webp', alt: '' },
  { src: './img/esp-feminino.webp', alt: '' },
  { src: './img/metodo-2.webp', alt: '' },
  { src: './img/esp-corrida.webp', alt: '' },
  { src: './img/metodo-3.webp', alt: '' },
  { src: './img/jonas-sobre.webp', alt: '' },
  { src: './img/metodo-4.webp', alt: '' },
  { src: './img/depois-1.webp', alt: '' },
  { src: './img/metodo-5.webp', alt: '' },
];

const PATH_DESKTOP = {
  perspective: 30,
  cardWidth: 18,
  cardHeight: 25,
  cardRadius: 0.45,
  birthHeight: 2.6,
  exitHeight: 46,
  railBirth: -11,
  railExit: 44,
  fan: 3.3,
  turnBirth: 6,
  turnExit: 28,
  stops: 24,
};

const PATH_MOBILE = {
  ...PATH_DESKTOP,
  perspective: 34,
  cardWidth: 26,
  cardHeight: 36,
  cardRadius: 0.8,
  birthHeight: 4.2,
  exitHeight: 62,
  railBirth: -13,
  railExit: 48,
};

function gerarKeyframes(dir, nome, p) {
  const passos = [];
  for (let s = 0; s <= p.stops; s++) {
    const u = s / p.stops;
    const scale = (p.birthHeight / p.cardHeight) * Math.pow(p.exitHeight / p.birthHeight, u);
    const z = p.perspective * (1 - 1 / scale);
    const rail = p.railExit - (p.railExit - p.railBirth) * Math.pow(1 - u, p.fan);
    const turn = p.turnBirth + (p.turnExit - p.turnBirth) * u;
    passos.push(
      `${(u * 100).toFixed(2)}%{transform:translate3d(${(dir * rail).toFixed(2)}cqw,0,${z.toFixed(2)}cqw) rotateY(${(-dir * turn).toFixed(2)}deg)}`,
    );
  }
  return `@keyframes ${nome}{${passos.join('')}}`;
}

export function iniciarCorredor() {
  const raiz = document.querySelector('[data-corredor]');
  if (!raiz) return null;

  const mob = CELULAR();
  const p = mob ? PATH_MOBILE : PATH_DESKTOP;
  const cards = mob ? 8 : 9;
  const speed = mob ? 17 : 20;
  const axis = mob ? 54 : 56;

  const nomeDir = 'corredor-r';
  const nomeEsq = 'corredor-l';

  // Injeta os keyframes exatos da curva 3D uma única vez
  let estilo = document.getElementById('corredor-keyframes');
  if (!estilo) {
    estilo = document.createElement('style');
    estilo.id = 'corredor-keyframes';
    document.head.appendChild(estilo);
  }
  estilo.textContent =
    gerarKeyframes(1, nomeDir, p) +
    gerarKeyframes(-1, nomeEsq, p) +
    `@media(prefers-reduced-motion:reduce){.corredor__card{animation-play-state:paused}}`;

  const palco = document.createElement('div');
  palco.className = 'corredor__palco';
  palco.setAttribute('aria-hidden', 'true');
  palco.style.perspective = `${p.perspective}cqw`;
  palco.style.perspectiveOrigin = `50% ${axis}%`;

  const mundo = document.createElement('div');
  mundo.className = 'corredor__mundo';

  for (const nome of [nomeDir, nomeEsq]) {
    for (let i = 0; i < cards; i++) {
      const dado = IMAGENS[i % IMAGENS.length];
      const card = document.createElement('div');
      card.className = 'corredor__card';
      card.style.left = '50%';
      card.style.top = `${axis}%`;
      card.style.width = `${p.cardWidth}cqw`;
      card.style.height = `${p.cardHeight}cqw`;
      card.style.marginLeft = `${-p.cardWidth / 2}cqw`;
      card.style.marginTop = `${-p.cardHeight / 2}cqw`;
      card.style.borderRadius = `${p.cardRadius}cqw`;
      card.style.animation = `${nome} ${speed}s linear infinite`;
      card.style.animationDelay = `${-(i * speed) / cards}s`;

      const img = document.createElement('img');
      img.src = dado.src;
      img.alt = dado.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;

      card.appendChild(img);
      mundo.appendChild(card);
    }
  }

  palco.appendChild(mundo);
  raiz.prepend(palco);

  // Pausa GPU quando fora da tela para manter a rolagem 100% leve
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (ents) => {
        for (const e of ents) {
          raiz.classList.toggle('is-pausado', !e.isIntersecting);
        }
      },
      { rootMargin: '160px 0px' },
    );
    io.observe(raiz);
  }

  return { raiz };
}

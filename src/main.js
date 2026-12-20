// Ponto de entrada principal: pré-loader premium, rolagem suave, títulos justificados, Hero,
// coreografia de rolagem (ScrollTrigger), comparador Antes & Depois, sanfona, planos, contato e menu.
window.__kromo = true;
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './motion/ease.js';
import { criarScroll } from './motion/smooth.js';
import { criarGuia } from './motion/guia.js';
import { scrollbar } from './motion/scrollbar.js';
import './motion/rolando.js';
import { justa } from './motion/justa.js';
import { criarHero } from './motion/hero.js';
import { abertura } from './motion/abertura.js';
import { criarFrase } from './motion/frase.js';
import { criarHaltere } from './motion/haltere.js';
import { iniciarEspecialidades } from './motion/especialidades.js';
import { iniciarCorredor } from './motion/corredor.js';
import { iniciarAppSim } from './motion/appSim.js';
import { revelar } from './motion/revela.js';
import { projeto } from './motion/projeto.js';
import { comparador } from './motion/comparador.js';
import { planos } from './motion/planos.js';
import { fim } from './motion/fim.js';
import { nav } from './motion/nav.js';
import { menu } from './motion/menu.js';
import { ancoras } from './motion/ancoras.js';

requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('assentou')));

const lenis = criarScroll();
criarGuia({ lenis });
scrollbar({ lenis });

const fonte = Promise.race([
  Promise.all([
    document.fonts.load('900 100px "Big Shoulders Display Variable"'),
    document.fonts.load('800 100px "Big Shoulders Display Variable"'),
    document.fonts.load('400 16px "Hanken Grotesk Variable"'),
  ]),
  new Promise((r) => setTimeout(r, 500)),
]);

const hero = criarHero();
let iniciouCena = false;
function iniciaResto() {
  if (iniciouCena) return;
  iniciouCena = true;
  justa();
  criarFrase();
  iniciarCorredor();
  iniciarAppSim();
  criarHaltere();
  iniciarEspecialidades();
  revelar();
  projeto();
  comparador();
  planos();
  fim();
  const barra = nav();
  const links = ancoras({ lenis });
  menu({ lenis, ondeEstou: links.ondeEstou });

  const faixas = [...document.querySelectorAll('.faixa')];
  if (faixas.length && 'IntersectionObserver' in window) {
    const ioFaixa = new IntersectionObserver((ents) => {
      for (const e of ents) e.target.classList.toggle('is-parada', !e.isIntersecting);
    }, { rootMargin: '120px 0px' });
    faixas.forEach((f) => ioFaixa.observe(f));
  }

  ScrollTrigger.refresh();
  lenis?.resize();
  barra?.atualiza();
  if (REDUZIDO) gsap.globalTimeline.timeScale(1000);
}

abertura({
  lenis,
  pronto: fonte,
  onEntra: (imediato) => hero?.entra(imediato),
  onFim: () => {
    iniciaResto();
    ScrollTrigger.refresh();
  },
});

// garante inicialização mesmo enquanto o pré-loader roda para que a Hero e layout estejam prontos atrás da cortina
fonte.then(iniciaResto);

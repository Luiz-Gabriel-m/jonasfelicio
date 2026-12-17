// Hero direta: entrada coreografada pós pré-loader, assinatura elétrica, paralaxe de cursor e profundidade na rolagem.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, TOQUE, u, clamp } from './ease.js';

export function criarHero() {
  const hero = document.querySelector('.hero-direta');
  if (!hero) return null;

  const letras = hero.querySelector('.hero-direta__letras');
  const retrato = hero.querySelector('.hero-direta__retrato');
  const quadro = hero.querySelector('.hero-direta__quadro');
  const rubrica = hero.querySelector('.hero-direta__rubrica');
  const itensConteudo = [
    hero.querySelector('.hero-direta__tag'),
    hero.querySelector('.hero-direta__titulo'),
    hero.querySelector('.hero-direta__lead'),
    hero.querySelector('.hero-direta__stats'),
    hero.querySelector('.hero-direta__acoes'),
    hero.querySelector('.hero-direta__especialidades'),
  ].filter(Boolean);

  // se houver pré-loader ativo, prepara estado inicial da entrada da Hero
  const temAbre = document.documentElement.classList.contains('abertura');
  if (temAbre && !REDUZIDO) {
    gsap.set(itensConteudo, { autoAlpha: 0, y: 26 });
    if (quadro) gsap.set(quadro, { autoAlpha: 0, y: 30, scale: 1.05 });
    if (rubrica) gsap.set(rubrica, { '--t1': 1.02, '--t2': 1.02 });
  }

  let entrou = false;
  function entra(imediato = false) {
    if (entrou) return;
    entrou = true;

    if (imediato || REDUZIDO) {
      gsap.set(itensConteudo, { autoAlpha: 1, y: 0, clearProps: 'transform,opacity,visibility' });
      if (quadro) gsap.set(quadro, { autoAlpha: 1, y: 0, scale: 1, clearProps: 'transform,opacity,visibility' });
      if (rubrica) gsap.set(rubrica, { '--t1': 0, '--t2': 0 });
      return;
    }

    const tl = gsap.timeline();
    if (temAbre) {
      tl.to(itensConteudo, {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        stagger: 0.075,
        ease: 'kr-out',
        clearProps: 'transform,opacity,visibility',
      }, 0);
      if (quadro) {
        tl.to(quadro, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.92,
          ease: 'kr-out',
          clearProps: 'transform,opacity,visibility',
        }, 0.1);
      }
    }
    if (rubrica) {
      tl.fromTo(rubrica, { '--t1': 1.02 }, { '--t1': 0, duration: 1.15, ease: 'power1.inOut' }, 0.25)
        .fromTo(rubrica, { '--t2': 1.02 }, { '--t2': 0, duration: 0.35, ease: 'power2.out' }, 1.32);
    }
  }

  // profundidade real ligada à rolagem (parallax de saída da Hero sem colidir com a entrada)
  const busto = hero.querySelector('.hero-direta__busto');
  if (!REDUZIDO) {
    if (letras) {
      gsap.to(letras, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }
    if (busto) {
      gsap.fromTo(
        busto,
        { scale: 1.06, yPercent: -2 },
        {
          scale: 1,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
        },
      );
    }
  }

  // paralaxe sutil do mouse somente enquanto a Hero está na tela
  if (!REDUZIDO && !TOQUE && letras && retrato) {
    let ax = 0, ay = 0, x = 0, y = 0, vista = true, rodando = false;
    function segue() {
      x += (ax - x) * 0.07;
      y += (ay - y) * 0.07;
      if (Math.abs(ax - x) < 0.0005 && Math.abs(ay - y) < 0.0005) return;
      const U = u();
      letras.style.setProperty('--lx', `${(-x * 16 * U).toFixed(2)}px`);
      letras.style.setProperty('--ly', `${(-y * 9 * U).toFixed(2)}px`);
      retrato.style.setProperty('--bx', `${(x * 8 * U).toFixed(2)}px`);
      retrato.style.setProperty('--by', `${(y * 4 * U).toFixed(2)}px`);
    }
    const liga = (v) => {
      if (v === rodando) return;
      rodando = v;
      v ? gsap.ticker.add(segue) : gsap.ticker.remove(segue);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { vista = e.isIntersecting; liga(vista); }).observe(hero);
    }
    liga(true);
    addEventListener('pointermove', (e) => {
      if (!vista || e.pointerType !== 'mouse') return;
      ax = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1);
      ay = clamp((e.clientY / innerHeight) * 2 - 1, -1, 1);
    }, { passive: true });
  }

  return { hero, entra };
}

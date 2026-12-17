// Hero direta: entrada coreografada pós pré-loader, assinatura elétrica, paralaxe de cursor e profundidade real na rolagem.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, TOQUE, u, clamp } from './ease.js';

export function criarHero() {
  const hero = document.querySelector('.hero-direta');
  if (!hero) return null;

  const letras = hero.querySelector('.hero-direta__letras');
  const conteudo = hero.querySelector('.hero-direta__conteudo');
  const retrato = hero.querySelector('.hero-direta__retrato');
  const quadro = hero.querySelector('.hero-direta__quadro');
  const busto = hero.querySelector('.hero-direta__busto');
  const rubrica = hero.querySelector('.hero-direta__rubrica');
  const itensConteudo = [
    hero.querySelector('.hero-direta__tag'),
    hero.querySelector('.hero-direta__titulo'),
    hero.querySelector('.hero-direta__lead'),
    hero.querySelector('.hero-direta__stats'),
    hero.querySelector('.hero-direta__acoes'),
    hero.querySelector('.hero-direta__especialidades'),
  ].filter(Boolean);

  const temAbre = document.documentElement.classList.contains('abertura');
  if (temAbre && !REDUZIDO) {
    gsap.set(itensConteudo, { autoAlpha: 0, y: 34 });
    if (quadro) gsap.set(quadro, { autoAlpha: 0, y: 38, scale: 1.07 });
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
        duration: 0.78,
        stagger: 0.08,
        ease: 'kr-out',
        clearProps: 'transform,opacity,visibility',
      }, 0);
      if (quadro) {
        tl.to(quadro, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.98,
          ease: 'kr-out',
          clearProps: 'transform,opacity,visibility',
        }, 0.08);
      }
    }
    if (rubrica) {
      tl.fromTo(rubrica, { '--t1': 1.02 }, { '--t1': 0, duration: 1.18, ease: 'power1.inOut' }, 0.22)
        .fromTo(rubrica, { '--t2': 1.02 }, { '--t2': 0, duration: 0.36, ease: 'power2.out' }, 1.32);
    }
  }

  // profundidade cinematográfica ligada à rolagem (parallax de saída da Hero)
  if (!REDUZIDO) {
    if (letras) {
      gsap.to(letras, {
        yPercent: 26,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
      });
    }
    if (conteudo && !TOQUE) {
      gsap.to(conteudo, {
        y: -52,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
      });
    }
    if (busto) {
      gsap.fromTo(
        busto,
        { scale: 1.09, yPercent: -3 },
        {
          scale: 1,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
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
      letras.style.setProperty('--lx', `${(-x * 18 * U).toFixed(2)}px`);
      letras.style.setProperty('--ly', `${(-y * 10 * U).toFixed(2)}px`);
      retrato.style.setProperty('--bx', `${(x * 10 * U).toFixed(2)}px`);
      retrato.style.setProperty('--by', `${(y * 5 * U).toFixed(2)}px`);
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

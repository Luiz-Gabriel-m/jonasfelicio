// Hero full-bleed: entrada coreografada pós pré-loader, assinatura elétrica, paralaxe sutil e profundidade na rolagem.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, TOQUE, u, clamp } from './ease.js';

export function criarHero() {
  const hero = document.querySelector('.hero-direta');
  if (!hero) return null;

  const eco = hero.querySelector('.hero-direta__eco');
  const bg = hero.querySelector('.hero-direta__bg');
  const conteudo = hero.querySelector('.hero-direta__conteudo');
  const busto = hero.querySelector('.hero-direta__busto');
  const rubrica = hero.querySelector('.hero-direta__rubrica');
  const itensConteudo = [
    hero.querySelector('.hero-direta__tag'),
    hero.querySelector('.hero-direta__titulo'),
    hero.querySelector('.hero-direta__lead'),
    hero.querySelector('.hero-direta__acoes'),
  ].filter(Boolean);

  const temAbre = document.documentElement.classList.contains('abertura');
  if (temAbre && !REDUZIDO) {
    gsap.set(itensConteudo, { autoAlpha: 0, y: 34 });
    if (busto) gsap.set(busto, { scale: 1.07 });
    if (rubrica) gsap.set(rubrica, { '--t1': 1.02, '--t2': 1.02 });
  }

  let entrou = false;
  function entra(imediato = false) {
    if (entrou) return;
    entrou = true;

    if (imediato || REDUZIDO) {
      gsap.set(itensConteudo, { autoAlpha: 1, y: 0, clearProps: 'transform,opacity,visibility' });
      if (busto) gsap.set(busto, { scale: 1, clearProps: 'transform' });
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
      if (busto) {
        tl.to(busto, {
          scale: 1,
          duration: 1.15,
          ease: 'kr-out',
          clearProps: 'transform',
        }, 0);
      }
    }
    if (rubrica) {
      tl.fromTo(rubrica, { '--t1': 1.02 }, { '--t1': 0, duration: 1.18, ease: 'power1.inOut' }, 0.22)
        .fromTo(rubrica, { '--t2': 1.02 }, { '--t2': 0, duration: 0.36, ease: 'power2.out' }, 1.32);
    }
  }

  // profundidade cinematográfica ligada à rolagem
  if (!REDUZIDO) {
    if (eco) {
      gsap.to(eco, {
        yPercent: 22,
        xPercent: 4,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
      });
    }
    if (conteudo && !TOQUE) {
      gsap.to(conteudo, {
        y: -52,
        opacity: 0.32,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
      });
    }
    if (busto && !TOQUE) {
      gsap.fromTo(
        busto,
        { scale: 1.02, yPercent: 0 },
        {
          scale: 1.08,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 },
        },
      );
    }
  }

  // paralaxe sutil do mouse no retrato de fundo
  if (!REDUZIDO && !TOQUE && bg) {
    let ax = 0, ay = 0, x = 0, y = 0, vista = true, rodando = false;
    function segue() {
      x += (ax - x) * 0.06;
      y += (ay - y) * 0.06;
      if (Math.abs(ax - x) < 0.0005 && Math.abs(ay - y) < 0.0005) return;
      const U = u();
      bg.style.setProperty('--bx', `${(x * 8 * U).toFixed(2)}px`);
      bg.style.setProperty('--by', `${(y * 4 * U).toFixed(2)}px`);
      if (eco) {
        eco.style.setProperty('--lx', `${(-x * 16 * U).toFixed(2)}px`);
        eco.style.setProperty('--ly', `${(-y * 9 * U).toFixed(2)}px`);
      }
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

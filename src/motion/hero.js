// Hero direta: paralaxe sutil sob o cursor (somente enquanto visível) e desenho imediato da assinatura.
import gsap from 'gsap';
import { REDUZIDO, TOQUE, u, clamp } from './ease.js';

export function criarHero() {
  const hero = document.querySelector('.hero-direta');
  if (!hero) return null;
  const letras = hero.querySelector('.hero-direta__letras');
  const retrato = hero.querySelector('.hero-direta__retrato');
  const rubrica = hero.querySelector('.hero-direta__rubrica');

  // assinatura se desenha suavemente na entrada sem bloquear nem esconder nenhum conteúdo
  if (rubrica && !REDUZIDO) {
    gsap.timeline({ delay: 0.15 })
      .fromTo(rubrica, { '--t1': 1.02 }, { '--t1': 0, duration: 1.25, ease: 'power1.inOut' }, 0)
      .fromTo(rubrica, { '--t2': 1.02 }, { '--t2': 0, duration: 0.35, ease: 'power2.out' }, 1.2);
  }

  // paralaxe sutil do mouse somente enquanto a Hero está na tela
  if (!REDUZIDO && !TOQUE && letras && retrato) {
    let ax = 0, ay = 0, x = 0, y = 0, vista = true, rodando = false;
    function segue() {
      x += (ax - x) * 0.07;
      y += (ay - y) * 0.07;
      if (Math.abs(ax - x) < 0.0005 && Math.abs(ay - y) < 0.0005) return;
      const U = u();
      letras.style.setProperty('--lx', `${(-x * 14 * U).toFixed(2)}px`);
      letras.style.setProperty('--ly', `${(-y * 8 * U).toFixed(2)}px`);
      retrato.style.setProperty('--bx', `${(x * 7 * U).toFixed(2)}px`);
      retrato.style.setProperty('--by', `${(y * 3 * U).toFixed(2)}px`);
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

  return { hero };
}

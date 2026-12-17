// COREOGRAFIA COMPLETA DE ROLAGEM (GSAP ScrollTrigger):
// - Barra laser ciano no topo acompanhando 0% -> 100% da página
// - Bordas diagonais das seções respirando vivas com a rolagem
// - Paralaxes contínuas em fotos, títulos gigantes, tênis 3D e smartphone do App
// - Manifesto acendendo letra por letra ligado à rolagem
// - Contadores numéricos animados (+10, 5 anos, 60->72kg, 75% do App)
// - Demonstração ao vivo da barra Antes & Depois + entradas escalonadas em todas as seções
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, CELULAR } from './ease.js';

export function revelar() {
  if (REDUZIDO) return;

  const mob = CELULAR();

  /* 00. BARRA LASER CIANO DE PROGRESSO DA ROLAGEM NO TOPO */
  if (!document.querySelector('.scroll-luz')) {
    const luz = document.createElement('div');
    luz.className = 'scroll-luz';
    luz.setAttribute('aria-hidden', 'true');
    document.body.append(luz);
    gsap.to(luz, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15,
      },
    });
  }

  /* Helper de entrada limpa: desliga CSS transition durante o tween e devolve controle ao CSS no fim */
  const entra = (els, vars = {}, trigger) => {
    const lista = gsap.utils.toArray(els);
    if (!lista.length) return;
    gsap.from(lista, {
      y: 48,
      opacity: 0,
      duration: 0.82,
      stagger: 0.09,
      ease: 'kr-out',
      onStart: () => { lista.forEach((el) => { el.style.transition = 'none'; }); },
      clearProps: 'transform,opacity,transition',
      ...vars,
      scrollTrigger: {
        trigger: trigger || lista[0],
        start: 'top 90%',
        once: true,
        ...(vars.scrollTrigger || {}),
      },
    });
  };

  /* Helper para animar a borda inclinada (--pe) das seções na rolagem */
  const bordaViva = (el, base = 18, amp = 64) => {
    if (!el) return;
    const f = mob ? 0.55 : 1;
    ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'top 16%',
      onUpdate: (st) => {
        const val = base * f + Math.sin(Math.PI * st.progress) * amp * f;
        el.style.setProperty('--pe', val.toFixed(1));
      },
    });
  };

  /* 01. RESULTADOS REAIS & MANIFESTO */
  const resultados = document.querySelector('#assinadas');
  if (resultados) {
    bordaViva(resultados, 16, 62);

    const titulo = resultados.querySelector('.resultados__titulo');
    const carrossel = resultados.querySelector('.carrossel-ad');
    const manifesto = resultados.querySelector('.manifesto');
    const frase = manifesto?.querySelector('.manifesto__frase');

    entra(resultados.querySelectorAll('.resultados__topo > *'), { y: 40, stagger: 0.1 }, resultados);

    if (titulo && !mob) {
      gsap.fromTo(
        titulo,
        { xPercent: -5.5 },
        {
          xPercent: 5.5,
          ease: 'none',
          scrollTrigger: { trigger: resultados, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }

    if (carrossel) {
      entra(carrossel, { y: 68, scale: 0.92, duration: 0.92 }, carrossel);

      // demonstração ao vivo única da barra Antes & Depois ao entrar na tela
      const primeiroComp = carrossel.querySelector('.carrossel-ad__item.is-ativo .comparador');
      const primeiroRange = primeiroComp?.querySelector('.comparador__range');
      if (primeiroComp && primeiroRange) {
        let tocou = false;
        let demoTl = null;
        const paraDemo = () => {
          tocou = true;
          demoTl?.kill();
        };
        primeiroRange.addEventListener('pointerdown', paraDemo, { passive: true, once: true });
        primeiroRange.addEventListener('input', paraDemo, { passive: true, once: true });

        ScrollTrigger.create({
          trigger: carrossel,
          start: 'top 74%',
          once: true,
          onEnter: () => {
            if (tocou) return;
            const estado = { v: 50 };
            const aplica = () => {
              if (tocou) return;
              primeiroComp.style.setProperty('--pos', `${estado.v.toFixed(1)}%`);
              primeiroRange.value = String(estado.v.toFixed(1));
            };
            demoTl = gsap.timeline({ delay: 0.3 })
              .to(estado, { v: 22, duration: 0.65, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 76, duration: 0.82, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 50, duration: 0.55, ease: 'power2.out', onUpdate: aplica });
          },
        });
      }
    }

    // Manifesto acende progressivamente da esquerda para a direita ligado à rolagem
    if (frase) {
      frase.style.setProperty('--mx', '0%');
      gsap.fromTo(
        frase,
        { '--mx': '0%' },
        {
          '--mx': '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: manifesto,
            start: 'top 86%',
            end: 'top 38%',
            scrub: 0.35,
          },
        },
      );
    }
    if (manifesto) {
      entra(manifesto.querySelectorAll('.manifesto__sub'), { y: 32 }, manifesto);
    }
  }

  /* 02. SOBRE MIM (com contadores numéricos + paralaxe profunda da foto) */
  const sobre = document.querySelector('#sobre');
  if (sobre) {
    const quadro = sobre.querySelector('.sobre__quadro');
    const foto = sobre.querySelector('.sobre__foto');
    const nums = sobre.querySelectorAll('.sobre__numeros dt');

    if (quadro) entra(quadro, { y: 60, scale: 0.93, duration: 0.94 }, quadro);
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { yPercent: -9, scale: 1.08 },
        {
          yPercent: 9,
          scale: 1.0,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        },
      );
    }

    // contadores vivos (+10, 5 anos, 60->72kg)
    if (nums.length >= 3) {
      ScrollTrigger.create({
        trigger: sobre.querySelector('.sobre__numeros'),
        start: 'top 88%',
        once: true,
        onEnter: () => {
          const c = { a: 0, b: 0, kg: 60 };
          gsap.to(c, {
            a: 10,
            b: 5,
            kg: 72,
            duration: 1.35,
            ease: 'power2.out',
            onUpdate: () => {
              nums[0].textContent = `+${Math.round(c.a)}`;
              nums[1].textContent = `${Math.round(c.b)} anos`;
              nums[2].textContent = '';
              nums[2].append(`60→${Math.round(c.kg)}`);
              const sm = document.createElement('small');
              sm.textContent = 'kg';
              nums[2].append(sm);
            },
          });
        },
      });
    }

    entra(sobre.querySelectorAll('.sobre__curta, .sobre__numeros > div'), { y: 34, stagger: 0.09 }, sobre.querySelector('.sobre__curta'));
    entra(sobre.querySelectorAll('.sobre__conteudo > .secao-tag, .sobre__titulo, .sobre__historia > p, .sobre__lema'), { y: 42, stagger: 0.09 }, sobre.querySelector('.sobre__conteudo'));
    entra(sobre.querySelectorAll('.sobre__cursos li'), { x: -24, y: 18, stagger: 0.055, duration: 0.65 }, sobre.querySelector('.sobre__cursos'));
    entra(sobre.querySelectorAll('.sobre__cta'), { y: 26 }, sobre.querySelector('.sobre__cta'));
  }

  /* 03. ESPECIALIDADES (TREINO FEMININO & CORRIDA) */
  document.querySelectorAll('.esp').forEach((sec) => {
    if (sec.classList.contains('esp--corrida')) bordaViva(sec, 20, 68);

    const quadro = sec.querySelector('.esp__quadro');
    const foto = sec.querySelector('.esp__foto');
    const tenis = sec.querySelector('.esp__tenis');

    if (quadro) entra(quadro, { y: 64, scale: 0.92, duration: 0.94 }, quadro);
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { yPercent: -8, scale: 1.12 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        },
      );
    }
    if (tenis) {
      gsap.fromTo(
        tenis,
        { y: 74, x: -20, rotation: -14, scale: 0.92 },
        {
          y: -68,
          x: 18,
          rotation: 12,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }

    entra(sec.querySelectorAll('.esp__conteudo > .secao-tag, .esp__titulo, .esp__lead'), { y: 44, stagger: 0.1 }, sec);
    entra(sec.querySelectorAll('.esp__pilares li'), { x: mob ? 0 : -44, y: 24, stagger: 0.12, duration: 0.72 }, sec.querySelector('.esp__pilares'));
    entra(sec.querySelectorAll('.esp__cta'), { y: 26, scale: 0.95 }, sec.querySelector('.esp__cta'));
  });

  /* 04. APLICATIVO EXCLUSIVO (smartphone com inclinação 3D + barra e contador 0%->75% + cards convergentes) */
  const app = document.querySelector('#app');
  if (app) {
    bordaViva(app, 18, 62);
    entra(app.querySelectorAll('.app-sec__topo > *'), { y: 42, scale: 0.96, stagger: 0.11 }, app);

    const phoneWrap = app.querySelector('.app-sec__mockup-wrap');
    const phone = app.querySelector('.app-phone');
    const barra = app.querySelector('.app-ui__progresso span');
    const pctEl = app.querySelector('.app-ui__hero-meta strong');
    const itensApp = app.querySelectorAll('.app-ui__item, .app-ui__feedback');

    if (phone) {
      entra(phone, { y: 66, scale: 0.9, duration: 0.96 }, phone);
    }
    if (phoneWrap && !mob) {
      gsap.fromTo(
        phoneWrap,
        { y: 54, rotationY: -7, rotationX: 4 },
        {
          y: -54,
          rotationY: 7,
          rotationX: -4,
          ease: 'none',
          scrollTrigger: { trigger: app.querySelector('.app-sec__palco'), start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
    }

    if (barra) {
      gsap.fromTo(
        barra,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.35,
          delay: 0.2,
          ease: 'kr-io',
          scrollTrigger: { trigger: phone || app, start: 'top 78%', once: true },
        },
      );
    }
    if (pctEl) {
      ScrollTrigger.create({
        trigger: phone || app,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: 75,
            duration: 1.35,
            delay: 0.2,
            ease: 'power2.out',
            onUpdate: () => { pctEl.textContent = `${Math.round(obj.v)}%`; },
          });
        },
      });
    }

    if (itensApp.length) {
      entra(itensApp, { y: 20, stagger: 0.1, duration: 0.62 }, phone || app);
    }

    entra(app.querySelectorAll('.app-sec__col--esq .app-card'), { x: mob ? 0 : -64, y: 30, stagger: 0.15 }, app.querySelector('.app-sec__palco'));
    entra(app.querySelectorAll('.app-sec__col--dir .app-card'), { x: mob ? 0 : 64, y: 30, stagger: 0.15 }, app.querySelector('.app-sec__palco'));
    entra(app.querySelectorAll('.app-sec__acoes > *'), { y: 28, stagger: 0.11 }, app.querySelector('.app-sec__acoes'));
  }

  /* 05. PLANOS & MODALIDADES (formação em leque dos cards) */
  const planos = document.querySelector('#planos');
  if (planos) {
    entra(planos.querySelectorAll('.planos__topo > *'), { y: 40, stagger: 0.11 }, planos);
    entra(planos.querySelectorAll('.modalidade'), { y: 68, scale: 0.93, stagger: 0.13, duration: 0.86 }, planos.querySelector('.modalidades'));
    entra(planos.querySelectorAll('.planos__subbloco-topo > *, .planos__abas'), { y: 34, stagger: 0.1 }, planos.querySelector('.planos__subbloco'));

    const cardsPlano = mob
      ? [...planos.querySelectorAll('.plano.is-ativo')]
      : [...planos.querySelectorAll('.plano')];

    cardsPlano.forEach((card, idx) => {
      const dx = mob ? 0 : (idx === 0 ? -34 : idx === 2 ? 34 : 0);
      entra(card, { x: dx, y: 68, scale: 0.94, delay: idx * 0.12, duration: 0.88 }, planos.querySelector('.planos__grade'));
    });
  }
}

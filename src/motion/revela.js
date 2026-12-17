// COREOGRAFIA DE ROLAGEM: animações fluidas de GSAP ScrollTrigger em todas as seções do site
// (entradas, paralaxe contínua ligada à rolagem, demonstração ao vivo do Antes & Depois e barra viva do App).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, CELULAR } from './ease.js';

export function revelar() {
  if (REDUZIDO) return;

  const entra = (els, vars = {}, trigger) => {
    const lista = gsap.utils.toArray(els);
    if (!lista.length) return;
    gsap.from(lista, {
      y: 32,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'kr-out',
      onStart: () => { lista.forEach((el) => { el.style.transition = 'none'; }); },
      clearProps: 'transform,opacity,transition',
      ...vars,
      scrollTrigger: {
        trigger: trigger || lista[0],
        start: 'top 88%',
        once: true,
        ...(vars.scrollTrigger || {}),
      },
    });
  };

  /* 01. RESULTADOS REAIS & MANIFESTO */
  const resultados = document.querySelector('#assinadas');
  if (resultados) {
    const titulo = resultados.querySelector('.resultados__titulo');
    const carrossel = resultados.querySelector('.carrossel-ad');
    const manifesto = resultados.querySelector('.manifesto');

    entra(resultados.querySelectorAll('.resultados__topo > *'), { y: 28, stagger: 0.09 }, resultados);

    if (titulo && !CELULAR()) {
      gsap.fromTo(
        titulo,
        { xPercent: -2.2 },
        {
          xPercent: 2.2,
          ease: 'none',
          scrollTrigger: { trigger: resultados, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }

    if (carrossel) {
      entra(carrossel, { y: 38, scale: 0.97, duration: 0.85 }, carrossel);

      // demonstração viva única da barra Antes & Depois ao entrar na tela (cancela se o usuário tocar)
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
          start: 'top 72%',
          once: true,
          onEnter: () => {
            if (tocou) return;
            const estado = { v: 50 };
            const aplica = () => {
              if (tocou) return;
              primeiroComp.style.setProperty('--pos', `${estado.v.toFixed(1)}%`);
              primeiroRange.value = String(estado.v.toFixed(1));
            };
            demoTl = gsap.timeline({ delay: 0.35 })
              .to(estado, { v: 26, duration: 0.65, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 70, duration: 0.8, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 50, duration: 0.55, ease: 'power2.out', onUpdate: aplica });
          },
        });
      }
    }

    if (manifesto) {
      entra(manifesto.querySelectorAll('.manifesto__frase, .manifesto__sub'), { y: 30, stagger: 0.14 }, manifesto);
    }
  }

  /* 02. SOBRE MIM */
  const sobre = document.querySelector('#sobre');
  if (sobre) {
    const quadro = sobre.querySelector('.sobre__quadro');
    const foto = sobre.querySelector('.sobre__foto');
    if (quadro) entra(quadro, { y: 36, scale: 0.97, duration: 0.88 }, quadro);
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }
    entra(sobre.querySelectorAll('.sobre__curta, .sobre__numeros > div'), { y: 24, stagger: 0.08 }, sobre.querySelector('.sobre__curta'));
    entra(sobre.querySelectorAll('.sobre__conteudo > .secao-tag, .sobre__titulo, .sobre__historia > p, .sobre__lema'), { y: 28, stagger: 0.08 }, sobre.querySelector('.sobre__conteudo'));
    entra(sobre.querySelectorAll('.sobre__cursos li'), { y: 18, stagger: 0.045, duration: 0.58 }, sobre.querySelector('.sobre__cursos'));
  }

  /* 03. ESPECIALIDADES (TREINO FEMININO & CORRIDA) */
  document.querySelectorAll('.esp').forEach((sec) => {
    const quadro = sec.querySelector('.esp__quadro');
    const foto = sec.querySelector('.esp__foto');
    const tenis = sec.querySelector('.esp__tenis');

    if (quadro) entra(quadro, { y: 36, scale: 0.96, duration: 0.86 }, quadro);
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }
    if (tenis) {
      gsap.fromTo(
        tenis,
        { y: 34, rotation: -6 },
        {
          y: -32,
          rotation: 6,
          ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }

    entra(sec.querySelectorAll('.esp__conteudo > .secao-tag, .esp__titulo, .esp__lead'), { y: 28, stagger: 0.08 }, sec);
    entra(sec.querySelectorAll('.esp__pilares li'), { x: -18, y: 18, stagger: 0.1, duration: 0.65 }, sec.querySelector('.esp__pilares'));
    entra(sec.querySelectorAll('.esp__cta'), { y: 20, duration: 0.6 }, sec.querySelector('.esp__cta'));
  });

  /* 04. APLICATIVO EXCLUSIVO */
  const app = document.querySelector('#app');
  if (app) {
    entra(app.querySelectorAll('.app-sec__topo > *'), { y: 28, stagger: 0.1 }, app);

    const phoneWrap = app.querySelector('.app-sec__mockup-wrap');
    const phone = app.querySelector('.app-phone');
    const barra = app.querySelector('.app-ui__progresso span');
    const itensApp = app.querySelectorAll('.app-ui__item, .app-ui__feedback');

    if (phone) {
      entra(phone, { y: 42, scale: 0.94, duration: 0.9 }, phone);
    }
    if (phoneWrap && !CELULAR()) {
      gsap.fromTo(
        phoneWrap,
        { y: 26 },
        {
          y: -26,
          ease: 'none',
          scrollTrigger: { trigger: app.querySelector('.app-sec__palco'), start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }

    if (barra) {
      gsap.fromTo(
        barra,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.15,
          delay: 0.25,
          ease: 'kr-io',
          scrollTrigger: { trigger: phone || app, start: 'top 76%', once: true },
        },
      );
    }

    if (itensApp.length) {
      entra(itensApp, { y: 14, stagger: 0.08, duration: 0.55 }, phone || app);
    }

    const mob = CELULAR();
    entra(app.querySelectorAll('.app-sec__col--esq .app-card'), { x: mob ? 0 : -34, y: 24, stagger: 0.14 }, app.querySelector('.app-sec__palco'));
    entra(app.querySelectorAll('.app-sec__col--dir .app-card'), { x: mob ? 0 : 34, y: 24, stagger: 0.14 }, app.querySelector('.app-sec__palco'));
    entra(app.querySelectorAll('.app-sec__acoes > *'), { y: 20, stagger: 0.1 }, app.querySelector('.app-sec__acoes'));
  }

  /* 05. PLANOS & MODALIDADES */
  const planos = document.querySelector('#planos');
  if (planos) {
    entra(planos.querySelectorAll('.planos__topo > *'), { y: 28, stagger: 0.1 }, planos);
    entra(planos.querySelectorAll('.modalidade'), { y: 38, stagger: 0.11, duration: 0.78 }, planos.querySelector('.modalidades'));
    entra(planos.querySelectorAll('.planos__subbloco-topo > *, .planos__abas'), { y: 24, stagger: 0.09 }, planos.querySelector('.planos__subbloco'));

    // no celular apenas o plano ativo é exibido; anima os visíveis sem brigar com o display
    const cardsPlano = CELULAR()
      ? planos.querySelectorAll('.plano.is-ativo')
      : planos.querySelectorAll('.plano');
    entra(cardsPlano, { y: 42, stagger: 0.12, duration: 0.8 }, planos.querySelector('.planos__grade'));
  }
}

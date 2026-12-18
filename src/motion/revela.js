// COREOGRAFIA ASSINADA POR SEÇÃO (GSAP ScrollTrigger + Micro-interações):
// Cada seção tem sua própria personalidade visual (zero fade-up repetitivo):
// - Resultados: abertura em íris + slider ao vivo + título horizontal
// - Sobre: cortina diagonal na foto + contadores animados + zíper alternado nos cursos
// - Treino Feminino: cortina horizontal da esquerda + inclinação sutil no scroll
// - Corrida: arrancada cinética com skew + tênis 3D em arco + cortina da direita
// - App: smartphone 3D levitando + cards expandindo DE DENTRO do celular + luz no mouse
// - Planos: abertura em leque a partir do centro + spotlight seguindo o cursor + botões magnéticos
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, TOQUE, CELULAR, clamp } from './ease.js';

export function revelar() {
  if (REDUZIDO) return;
  const mob = CELULAR();

  const semTransicao = (lista) => lista.forEach((el) => { el.style.transition = 'none'; });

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

  /* 01. RESULTADOS REAIS — abertura em íris + slider ao vivo + paralaxe horizontal */
  const resultados = document.querySelector('#assinadas');
  if (resultados) {
    bordaViva(resultados, 16, 62);
    const titulo = resultados.querySelector('.resultados__titulo');
    const carrossel = resultados.querySelector('.carrossel-ad');
    const palco = carrossel?.querySelector('.carrossel-ad__palco');

    if (titulo && !mob) {
      gsap.fromTo(
        titulo,
        { xPercent: -6, letterSpacing: '0.04em' },
        {
          xPercent: 6,
          letterSpacing: '0.002em',
          ease: 'none',
          scrollTrigger: { trigger: resultados, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }

    if (palco) {
      gsap.fromTo(
        palco,
        { clipPath: 'inset(10% 14% 10% 14%)', scale: 0.94, opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: 'kr-io',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: { trigger: carrossel, start: 'top 86%', once: true },
        },
      );
    }

    if (carrossel) {
      const primeiroComp = carrossel.querySelector('.carrossel-ad__item.is-ativo .comparador');
      const primeiroRange = primeiroComp?.querySelector('.comparador__range');
      if (primeiroComp && primeiroRange) {
        let tocou = false;
        let demoTl = null;
        const paraDemo = () => { tocou = true; demoTl?.kill(); };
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
            demoTl = gsap.timeline({ delay: 0.35 })
              .to(estado, { v: 22, duration: 0.65, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 76, duration: 0.82, ease: 'power2.inOut', onUpdate: aplica })
              .to(estado, { v: 50, duration: 0.55, ease: 'power2.out', onUpdate: aplica });
          },
        });
      }
    }
  }

  /* 02. SOBRE MIM — revelação vertical na foto + contadores + lema com skew + zíper nos 8 cursos */
  const sobre = document.querySelector('#sobre');
  if (sobre) {
    const quadro = sobre.querySelector('.sobre__quadro');
    const foto = sobre.querySelector('.sobre__foto');
    const nums = sobre.querySelectorAll('.sobre__numeros dt');
    const lema = sobre.querySelector('.sobre__lema');
    const cursos = [...sobre.querySelectorAll('.sobre__cursos li')];

    if (quadro) {
      gsap.from(quadro, {
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
        duration: 1.05,
        ease: 'kr-io',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: quadro, start: 'top 86%', once: true },
      });
    }
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { yPercent: -10, scale: 1.15 },
        {
          yPercent: 10,
          scale: 1.0,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
        },
      );
    }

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

    if (lema) {
      gsap.from(lema, {
        x: -54,
        skewX: -12,
        opacity: 0,
        duration: 0.85,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: lema, start: 'top 88%', once: true },
      });
    }

    // cursos entram em efeito zíper alternado (pares da esquerda, ímpares da direita)
    if (cursos.length) {
      cursos.forEach((li, i) => {
        gsap.from(li, {
          x: mob ? -20 : (i % 2 === 0 ? -36 : 36),
          opacity: 0,
          duration: 0.65,
          delay: i * 0.045,
          ease: 'kr-out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: sobre.querySelector('.sobre__cursos'), start: 'top 88%', once: true },
        });
      });
    }
  }

  /* 03. TREINO FEMININO — cortina horizontal da esquerda + inclinação orgânica na rolagem */
  const fem = document.querySelector('#treino-feminino');
  if (fem) {
    const quadro = fem.querySelector('.esp__quadro');
    const foto = fem.querySelector('.esp__foto');
    const titulo = fem.querySelector('.esp__titulo');
    const pilares = [...fem.querySelectorAll('.esp__pilares li')];

    if (quadro) {
      gsap.from(quadro, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.0,
        ease: 'kr-io',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: quadro, start: 'top 85%', once: true },
      });
      if (!mob) {
        gsap.fromTo(
          quadro,
          { rotation: -2.2 },
          {
            rotation: 1.6,
            ease: 'none',
            scrollTrigger: { trigger: fem, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        );
      }
    }
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { scale: 1.16, yPercent: -7 },
        {
          scale: 1.02,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }
    if (titulo) {
      gsap.from(titulo, {
        x: 48,
        opacity: 0,
        duration: 0.85,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: fem, start: 'top 84%', once: true },
      });
    }
    if (pilares.length) {
      gsap.from(pilares, {
        x: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: fem.querySelector('.esp__pilares'), start: 'top 86%', once: true },
      });
    }
  }

  /* 04. CORRIDA & FORÇA — arrancada cinética (skewX) + arco do tênis 3D + cortina pela direita */
  const corrida = document.querySelector('#corrida');
  if (corrida) {
    bordaViva(corrida, 20, 72);
    const quadro = corrida.querySelector('.esp__quadro');
    const foto = corrida.querySelector('.esp__foto');
    const tenis = corrida.querySelector('.esp__tenis');
    const titulo = corrida.querySelector('.esp__titulo');
    const pilares = [...corrida.querySelectorAll('.esp__pilares li')];

    if (titulo) {
      gsap.from(titulo, {
        x: -72,
        skewX: -14,
        opacity: 0,
        duration: 0.85,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: corrida, start: 'top 84%', once: true },
      });
    }
    if (pilares.length) {
      gsap.from(pilares, {
        x: -44,
        skewX: -6,
        opacity: 0,
        duration: 0.68,
        stagger: 0.11,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: corrida.querySelector('.esp__pilares'), start: 'top 86%', once: true },
      });
    }
    if (quadro) {
      gsap.from(quadro, {
        clipPath: 'inset(0 0 0 100%)',
        duration: 1.0,
        ease: 'kr-io',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: quadro, start: 'top 85%', once: true },
      });
    }
    if (foto && quadro) {
      gsap.fromTo(
        foto,
        { scale: 1.15, yPercent: -8 },
        {
          scale: 1.02,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }
    if (tenis) {
      gsap.fromTo(
        tenis,
        { y: 84, x: -28, rotation: -18, scale: 0.88 },
        {
          y: -74,
          x: 22,
          rotation: 14,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: { trigger: corrida, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }
  }

  /* 05. APLICATIVO EXCLUSIVO — celular levitando em 3D + cards EXPANDINDO de dentro do smartphone */
  const app = document.querySelector('#app');
  if (app) {
    bordaViva(app, 18, 66);
    const phoneWrap = app.querySelector('.app-sec__mockup-wrap');
    const phone = app.querySelector('.app-phone');
    const barra = app.querySelector('.app-ui__progresso span');
    const cardsEsq = [...app.querySelectorAll('.app-sec__col--esq .app-card')];
    const cardsDir = [...app.querySelectorAll('.app-sec__col--dir .app-card')];

    if (phone) {
      gsap.from(phone, {
        y: 72,
        scale: 0.84,
        rotateX: 16,
        opacity: 0,
        duration: 1.0,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: phone, start: 'top 88%', once: true },
      });
    }
    if (phoneWrap && !mob) {
      gsap.fromTo(
        phoneWrap,
        { y: 46, rotationY: -7, rotationX: 3 },
        {
          y: -46,
          rotationY: 7,
          rotationX: -3,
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
          duration: 1.1,
          delay: 0.25,
          ease: 'kr-io',
          clearProps: 'transform',
          scrollTrigger: { trigger: phone || app, start: 'top 78%', once: true },
        },
      );
    }

    // cards laterais saem DE TRÁS do smartphone para fora no desktop (efeito explosão orbital!)
    if (cardsEsq.length) {
      gsap.from(cardsEsq, {
        x: mob ? 0 : 96,
        y: mob ? 28 : 16,
        scale: 0.9,
        opacity: 0,
        duration: 0.88,
        stagger: 0.14,
        ease: 'kr-out',
        onStart: () => semTransicao(cardsEsq),
        clearProps: 'transform,opacity,transition',
        scrollTrigger: { trigger: app.querySelector('.app-sec__palco'), start: 'top 80%', once: true },
      });
    }
    if (cardsDir.length) {
      gsap.from(cardsDir, {
        x: mob ? 0 : -96,
        y: mob ? 28 : 16,
        scale: 0.9,
        opacity: 0,
        duration: 0.88,
        stagger: 0.14,
        ease: 'kr-out',
        onStart: () => semTransicao(cardsDir),
        clearProps: 'transform,opacity,transition',
        scrollTrigger: { trigger: app.querySelector('.app-sec__palco'), start: 'top 80%', once: true },
      });
    }
  }

  /* 06. PLANOS & MODALIDADES — placas 3D + abertura em LEQUE de cartas a partir do centro */
  const planos = document.querySelector('#planos');
  if (planos) {
    const mods = [...planos.querySelectorAll('.modalidade')];
    if (mods.length) {
      gsap.from(mods, {
        y: 58,
        rotateX: mob ? 0 : 12,
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'kr-out',
        onStart: () => semTransicao(mods),
        clearProps: 'transform,opacity,transition',
        scrollTrigger: { trigger: planos.querySelector('.modalidades'), start: 'top 86%', once: true },
      });
    }

    const cardsPlano = mob
      ? [...planos.querySelectorAll('.plano.is-ativo')]
      : [...planos.querySelectorAll('.plano')];

    // abertura em leque: Bronze sai do centro para a esquerda, Prata cresce no eixo, Ouro sai do centro para a direita
    cardsPlano.forEach((card, idx) => {
      const fromX = mob ? 0 : (idx === 0 ? 78 : idx === 2 ? -78 : 0);
      const fromRot = mob ? 0 : (idx === 0 ? 3.5 : idx === 2 ? -3.5 : 0);
      gsap.from(card, {
        x: fromX,
        y: 52,
        rotation: fromRot,
        scale: 0.9,
        opacity: 0,
        duration: 0.92,
        delay: idx === 1 ? 0 : 0.14,
        ease: 'kr-out',
        onStart: () => semTransicao([card]),
        clearProps: 'transform,opacity,transition',
        scrollTrigger: { trigger: planos.querySelector('.planos__grade'), start: 'top 86%', once: true },
      });
    });
  }

  /* 07. MICRO-EFEITOS DE LUZ & MAGNETISMO (somente mouse/desktop) */
  if (!TOQUE) {
    // Spotlight ciano seguindo o cursor dentro dos cards escuros
    document.querySelectorAll('.modalidade, .plano, .app-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--gx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--gy', `${(e.clientY - r.top).toFixed(1)}px`);
      }, { passive: true });
    });

    // Botões principais com leve atração magnética ao ponteiro
    document.querySelectorAll('.botao--brilho, .botao--escuro').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = btn.getBoundingClientRect();
        const mx = clamp(((e.clientX - r.left) / r.width - 0.5) * 14, -7, 7);
        const my = clamp(((e.clientY - r.top) / r.height - 0.5) * 10, -5, 5);
        btn.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
}

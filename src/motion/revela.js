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
  // Filtros interativos das 8 especializações em #sobre (funcionam mesmo com movimento reduzido)
  const sobreSec = document.querySelector('#sobre');
  if (sobreSec) {
    const botoesFiltro = [...sobreSec.querySelectorAll('.sobre__filtro')];
    const itensCurso = [...sobreSec.querySelectorAll('.sobre__cursos li')];
    const rubricaSobre = sobreSec.querySelector('.sobre__rubrica');
    if (REDUZIDO && rubricaSobre) {
      rubricaSobre.style.setProperty('--t1', '0');
      rubricaSobre.style.setProperty('--t2', '0');
    }
    if (botoesFiltro.length && itensCurso.length) {
      botoesFiltro.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.filtro || 'todas';
          botoesFiltro.forEach((b) => {
            const ativo = b === btn;
            b.classList.toggle('is-ativo', ativo);
            b.setAttribute('aria-selected', ativo ? 'true' : 'false');
          });
          const visiveis = [];
          itensCurso.forEach((li) => {
            const mostra = cat === 'todas' || li.dataset.cat === cat;
            li.hidden = !mostra;
            if (mostra) visiveis.push(li);
          });
          if (!REDUZIDO && visiveis.length) {
            gsap.fromTo(
              visiveis,
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: 'kr-out', clearProps: 'transform,opacity' },
            );
          }
          ScrollTrigger.refresh();
        });
      });
    }
  }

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

  /* 02. SOBRE MIM — revelação vertical na foto + assinatura + barra 60→72 kg + contadores + lema com skew + zíper nos 8 cursos */
  const sobre = document.querySelector('#sobre');
  if (sobre) {
    const eco = sobre.querySelector('.sobre__eco');
    const quadro = sobre.querySelector('.sobre__quadro');
    const foto = sobre.querySelector('.sobre__foto');
    const rubrica = sobre.querySelector('.sobre__rubrica');
    const barraEvo = sobre.querySelector('.sobre__evolucao-enche');
    const nums = sobre.querySelectorAll('.sobre__numeros dt');
    const lema = sobre.querySelector('.sobre__lema');
    const cursos = [...sobre.querySelectorAll('.sobre__cursos li')];

    if (eco && !mob) {
      gsap.fromTo(
        eco,
        { yPercent: -10 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: sobre, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
    }

    if (quadro) {
      gsap.fromTo(
        quadro,
        { y: 28, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: 'kr-out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: quadro, start: 'top 88%', once: true },
        },
      );
    }
    if (rubrica) {
      ScrollTrigger.create({
        trigger: quadro || sobre,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          gsap.timeline({ delay: 0.25 })
            .to(rubrica, { '--t1': 0, duration: 0.9, ease: 'power2.inOut' })
            .to(rubrica, { '--t2': 0, duration: 0.42, ease: 'power2.out' }, '-=0.14');
        },
      });
    }
    if (barraEvo) {
      gsap.fromTo(
        barraEvo,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.25,
          ease: 'kr-io',
          clearProps: 'transform',
          scrollTrigger: { trigger: barraEvo, start: 'top 90%', once: true },
        },
      );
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
    const camadas = fem.querySelector('.esp__camadas') || fem.querySelector('.esp__foto');
    const titulo = fem.querySelector('.esp__titulo');
    const pilares = [...fem.querySelectorAll('.esp__pilares li')];

    if (quadro) {
      gsap.fromTo(
        quadro,
        { x: mob ? 0 : -34, y: mob ? 22 : 0, scale: 0.96, opacity: 0 },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'kr-out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: quadro, start: 'top 90%', once: true },
        },
      );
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
    if (camadas && quadro) {
      gsap.fromTo(
        camadas,
        { scale: 1.16, yPercent: -6 },
        {
          scale: 1.04,
          yPercent: 6,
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

  /* 04. CORRIDA & FORÇA — arrancada cinética (skewX) + entrada lateral + vídeo com paralaxe */
  const corrida = document.querySelector('#corrida');
  if (corrida) {
    bordaViva(corrida, 20, 72);
    const quadro = corrida.querySelector('.esp__quadro');
    const camadas = corrida.querySelector('.esp__camadas') || corrida.querySelector('.esp__foto');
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
      gsap.fromTo(
        quadro,
        { x: mob ? 0 : 34, y: mob ? 22 : 0, scale: 0.96, opacity: 0 },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'kr-out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: quadro, start: 'top 90%', once: true },
        },
      );
    }
    if (camadas && quadro) {
      gsap.fromTo(
        camadas,
        { scale: 1.15, yPercent: -6 },
        {
          scale: 1.04,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: quadro, start: 'top bottom', end: 'bottom top', scrub: 0.45 },
        },
      );
    }
  }

  /* 04B. CONSULTORIA & PLANILHA ONLINE — borda viva + corredor 3D + passos lineares + split clean */
  const consultoria = document.querySelector('#consultoria');
  if (consultoria) {
    bordaViva(consultoria, 18, 66);
    const passos = [...consultoria.querySelectorAll('.consultoria__passo')];
    const paineis = [...consultoria.querySelectorAll('.consultoria__painel')];
    const cta = consultoria.querySelector('.consultoria__cta');

    if (passos.length) {
      gsap.from(passos, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: consultoria.querySelector('.consultoria__passos'), start: 'top 88%', once: true },
      });
    }

    if (paineis.length) {
      gsap.from(paineis, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'kr-out',
        onStart: () => semTransicao(paineis),
        clearProps: 'transform,opacity,transition',
        scrollTrigger: { trigger: consultoria.querySelector('.consultoria__split'), start: 'top 86%', once: true },
      });
    }

    if (cta) {
      gsap.from(cta, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: cta, start: 'top 92%', once: true },
      });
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

  /* 06. PLANOS — VerticalCutReveal no título + TimelineContent (blur-to-sharp) + count-in dos ciclos (03/06/12) */
  const planos = document.querySelector('#planos');
  if (planos) {
    const palavras = [...planos.querySelectorAll('.vcut > span')];
    const sub = planos.querySelector('.planos__sub');
    const sw = planos.querySelector('.planos__switch-wrap');
    const bandeja = planos.querySelector('.planos__bandeja');
    const cardsPlano = [...planos.querySelectorAll('.plano')];
    const nums = [...planos.querySelectorAll('[data-plano-num]')];

    if (palavras.length) {
      gsap.from(palavras, {
        yPercent: -108,
        opacity: 0,
        duration: 0.72,
        stagger: 0.11,
        ease: 'kr-out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: planos, start: 'top 84%', once: true },
      });
    }

    const cabecaItens = [sub, sw].filter(Boolean);
    if (cabecaItens.length) {
      gsap.from(cabecaItens, {
        y: -16,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.65,
        stagger: 0.14,
        ease: 'kr-out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: planos, start: 'top 82%', once: true },
      });
    }

    if (bandeja) {
      gsap.from(bandeja, {
        y: -14,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.7,
        ease: 'kr-out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: bandeja, start: 'top 86%', once: true },
      });
    }

    if (cardsPlano.length) {
      gsap.from(cardsPlano, {
        y: -18,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 0.68,
        stagger: 0.14,
        delay: 0.1,
        ease: 'kr-out',
        onStart: () => semTransicao(cardsPlano),
        clearProps: 'transform,opacity,filter,transition',
        scrollTrigger: { trigger: bandeja || planos, start: 'top 84%', once: true },
      });
    }

    if (nums.length) {
      ScrollTrigger.create({
        trigger: bandeja || planos,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          nums.forEach((el) => {
            const alvo = Number(el.dataset.planoNum) || 0;
            const obj = { v: 1 };
            gsap.to(obj, {
              v: alvo,
              duration: 0.9,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = String(Math.round(obj.v)).padStart(2, '0');
              },
            });
          });
        },
      });
    }
  }

  /* 07. MICRO-EFEITOS DE LUZ & MAGNETISMO (somente mouse/desktop) */
  if (!TOQUE) {
    // Spotlight ciano seguindo o cursor dentro dos cards escuros
    document.querySelectorAll('.plano, .app-card, .sobre__cursos li, .consultoria__painel').forEach((card) => {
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

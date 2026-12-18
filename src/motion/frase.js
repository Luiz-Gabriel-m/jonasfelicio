// A FRASE (Manifesto): versão em pontos (canvas de retícula atrás das linhas) que chega grande pela rolagem
// e enche linha a linha por uma borda inclinada num marco fixo, revelando aspas e texto de apoio.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO, CELULAR } from './ease.js';

export function criarFrase() {
  const cena = document.querySelector('.manifesto-cena');
  const el = cena?.querySelector('.frase');
  if (!cena || !el) return null;

  const bloco = el.querySelector('.frase__bloco');
  const canvas = el.querySelector('.frase__pontos');
  const linhas = [...el.querySelectorAll(CELULAR() ? '.frase__parte' : '.frase__linha')];
  let tl = null;
  let cheia = false;

  function pontilha() {
    const w = bloco.offsetWidth;
    const h = bloco.offsetHeight;
    if (!w || !h) return;
    const esc = Math.min(2.6, 2800 / w);
    canvas.width = Math.round(w * esc);
    canvas.height = Math.round(h * esc);
    const ctx = canvas.getContext('2d');
    const cs = getComputedStyle(linhas[0]);
    const corpo = parseFloat(cs.fontSize);
    ctx.setTransform(esc, 0, 0, esc, 0, 0);
    ctx.font = `${cs.fontWeight} ${corpo}px ${cs.fontFamily}`;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(56, 212, 255, 0.42)';

    for (const l of linhas) {
      const texto = l.textContent.trim().replace(/\s+/g, ' ').toUpperCase();
      const m = ctx.measureText(texto);
      const sobe = m.fontBoundingBoxAscent;
      const desce = m.fontBoundingBoxDescent;
      const base = l.offsetTop + (l.offsetHeight - (sobe + desce)) / 2 + sobe;
      ctx.fillText(texto, l.offsetLeft + parseFloat(cs.paddingLeft || 0), base);
    }

    const passo = Math.max(4, Math.round(corpo * 0.042 * esc));
    const ladrilho = document.createElement('canvas');
    ladrilho.width = ladrilho.height = passo;
    const t = ladrilho.getContext('2d');
    t.beginPath();
    t.arc(passo / 2, passo / 2, passo * 0.32, 0, Math.PI * 2);
    t.fill();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = ctx.createPattern(ladrilho, 'repeat');
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';
  }

  function enche() {
    if (cheia) return;
    cheia = true;
    tl?.kill();
    tl = gsap.timeline()
      .to(linhas, { '--x': 1, duration: 0.72, ease: 'kr-io', stagger: 0.14 })
      .to(el, { '--fim-op': 1, duration: 0.75, ease: 'power2.out' }, 0.36)
      .to(canvas, { opacity: 0, duration: 0.3, ease: 'none' }, '>-0.2');
  }

  function esvazia() {
    if (!cheia) return;
    cheia = false;
    tl?.kill();
    tl = gsap.timeline()
      .set(canvas, { opacity: 1 })
      .to(linhas, { '--x': 0, duration: 0.36, ease: 'power2.in', stagger: { each: 0.04, from: 'end' } })
      .to(el, { '--fim-op': 0, duration: 0.25, ease: 'power1.in' }, 0);
  }

  pontilha();
  let espera = 0;
  addEventListener('resize', () => {
    clearTimeout(espera);
    espera = setTimeout(pontilha, 200);
  });

  if (REDUZIDO) {
    gsap.set(linhas, { '--x': 1 });
    gsap.set(el, { '--fim-op': 1 });
    gsap.set(canvas, { opacity: 0 });
    return { enche, esvazia, pontilha };
  }

  // entrada cinemática em escala ligada à rolagem (chega maior da direita e assenta no centro)
  gsap.fromTo(
    bloco,
    { '--fs': CELULAR() ? 1.35 : 1.72, '--fx': CELULAR() ? '8vw' : '14vw' },
    {
      '--fs': 1,
      '--fx': '0vw',
      ease: 'none',
      scrollTrigger: {
        trigger: cena,
        start: 'top 95%',
        end: 'top 32%',
        scrub: 0.45,
      },
    },
  );

  // marco por tempo: ao assentar na tela, enche linha por linha pela borda inclinada
  ScrollTrigger.create({
    trigger: cena,
    start: 'top 58%',
    onEnter: enche,
    onLeaveBack: esvazia,
  });

  return { enche, esvazia, pontilha };
}

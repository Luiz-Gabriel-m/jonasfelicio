// A cena presa: a rolagem conduz o painel escuro que sobe em diagonal, o voo da cópia do hero,
// a entrada do carrossel central de Antes e Depois em Resultados Reais, a frase em pontos e a pilha de bastidores.
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { alturaTela, u, lerp, clamp, faixa, suave, saida, CELULAR } from './ease.js';

export const T = {
  sobe: [0, 0.95], // o painel cobre o hero e a cópia voa
  segura: [0.95, 2.35], // o carrossel de Antes e Depois fica no centro pronto para interação
  frase: [2.2, 3.15], // a frase chega da direita, encolhendo
  enche: 2.8, // marco: a frase enche de cor
  pilha: 3.55, // as fotos de bastidor sobem
  fim: 4.95, // a cena solta
};
export const TC = {
  sobe: [0, 0.9],
  segura: [0.9, 1.9],
  frase: [1.8, 2.55],
  enche: 2.25,
  pilha: 2.85,
  fim: 4.15,
};
const VOLTA = 360;
const REPOUSO = [-8, 12, 2];

export function criarPalco({ hero, frase }) {
  const secao = document.querySelector('.palco');
  const painel = secao.querySelector('.painel');
  const carrossel = secao.querySelector('.carrossel-ad');
  const regua = secao.querySelector('.regua');
  const voa = secao.querySelector('.copia--voa');
  const fraseEl = secao.querySelector('.frase');
  const bloco = secao.querySelector('.frase__bloco');
  const pilha = [...secao.querySelectorAll('.insta')].map((el) => ({ el, giro: parseFloat(el.style.getPropertyValue('--giro')) || 0 }));
  const celular = CELULAR();
  const t = celular ? TC : T;
  secao.style.setProperty('--palco-telas', (t.fim + 1).toFixed(2));

  let W = 0, H = 0, U = 1, vx0 = 0, vy0 = 0, vk0 = 0.6, cheia = false;
  const estado = { ye: 1e5, yd: 1e5, s: 0 };

  function mede() {
    W = innerWidth; H = alturaTela(); U = u();
    if (celular) {
      vk0 = 0.72;
      vx0 = -4 * U;
      const box = voa.querySelector('.copia__objeto-wrap, .copia__papel');
      vy0 = H - 24 * U - (box?.offsetHeight || 160) * vk0 - voa.offsetTop;
    } else {
      vk0 = 0.88;
      vx0 = 36 * U - (W / 2 - 170 * U);
      vy0 = 266 * U;
    }
  }

  function quadro() {
    const s = clamp(-secao.getBoundingClientRect().top / H, 0, t.fim + 1);
    estado.s = s;

    // o painel escuro sobe em diagonal
    const w = faixa(s, t.sobe[0], t.sobe[1]);
    const yd = H * (1 - clamp(w / 0.75)), ye = H * (1 - clamp((w - 0.25) / 0.75));
    estado.ye = ye; estado.yd = yd;
    painel.style.setProperty('--ye', `${ye.toFixed(1)}px`);
    painel.style.setProperty('--yd', `${yd.toFixed(1)}px`);
    painel.style.visibility = w > 0 ? 'visible' : 'hidden';
    hero.hero.style.visibility = w < 1 ? 'visible' : 'hidden';
    hero.vivo(w < 1);

    const q = faixa(s, t.frase[0], t.frase[1]);
    const e = suave(faixa(w, 0.04, 0.94));
    const someAd = faixa(s, t.frase[0] - 0.16, t.frase[0] + 0.34);
    const entraAd = saida(faixa(w, 0.55, 1), 2);
    const opAd = entraAd * (1 - someAd);

    if (carrossel) {
      const yAd = lerp(42 * U, 0, entraAd) - someAd * 0.26 * H;
      carrossel.style.setProperty('--ad-y', `${yAd.toFixed(1)}px`);
      carrossel.style.opacity = opAd.toFixed(3);
      carrossel.style.visibility = opAd > 0.01 ? 'visible' : 'hidden';
      carrossel.style.pointerEvents = opAd > 0.6 ? 'auto' : 'none';
    }

    if (regua) {
      const regX = -faixa(s, t.sobe[0], t.frase[0]) * 420 * U;
      regua.style.setProperty('--regua-x', `${regX.toFixed(1)}px`);
    }

    painel.style.setProperty('--titulo-op', (1 - someAd).toFixed(3));

    // a cópia do hero dá uma volta de 360° enquanto o painel sobe e passa o bastão para o comparador central
    const voaSome = faixa(w, 0.68, 0.96);
    const destinoX = celular ? 0 : 45 * U;
    const destinoY = celular ? -30 * U : 40 * U;
    voa.style.setProperty('--vx', `${lerp(vx0, destinoX, e).toFixed(1)}px`);
    voa.style.setProperty('--vy', `${(lerp(vy0, destinoY, e) - Math.sin(Math.PI * e) * (celular ? 28 : 44) * U).toFixed(1)}px`);
    voa.style.setProperty('--vk', lerp(vk0, celular ? 0.92 : 1.05, e).toFixed(4));
    voa.style.setProperty('--volta', `${(VOLTA * e).toFixed(2)}deg`);
    voa.classList.toggle('is-costas', Math.cos((VOLTA * e * Math.PI) / 180) < 0);
    voa.style.setProperty('--leg', '0');
    voa.style.setProperty('--some', voaSome.toFixed(3));
    voa.style.visibility = voaSome < 0.99 ? 'visible' : 'hidden';
    voa.style.pointerEvents = voaSome < 0.2 ? 'auto' : 'none';

    // a frase chega da direita encolhendo
    if (celular) {
      bloco.style.setProperty('--fs', lerp(2.4, 1, saida(q, 2.2)).toFixed(4));
      bloco.style.setProperty('--fx', '0px');
      fraseEl.style.opacity = saida(q, 1.4).toFixed(3);
    } else {
      bloco.style.setProperty('--fs', lerp(4.6, 1, saida(q, 2.4)).toFixed(4));
      bloco.style.setProperty('--fx', `${lerp(1.9 * W, 0, saida(q, 1.7)).toFixed(1)}px`);
    }
    fraseEl.style.visibility = q > 0 ? 'visible' : 'hidden';

    // o fundo tinge devagar para a frase e volta com a pilha
    const tinge = suave(faixa(s, t.frase[0] + 0.05, t.frase[1] + 0.1));
    const volta = suave(faixa(s, t.pilha + 0.1, Math.min(t.pilha + 1.35, t.fim - 0.08)));
    painel.style.setProperty('--tinta-op', (tinge * (1 - volta)).toFixed(3));
    if (s >= t.enche && !cheia) { cheia = true; frase.enche(); }
    else if (s < t.enche - 0.5 && cheia) { cheia = false; frase.esvazia(); }

    // a pilha de bastidores sobe por cima da frase
    const passo = celular ? 0.36 : 0.42, dura = celular ? 0.5 : 0.56;
    pilha.forEach(({ el, giro }, k) => {
      const p = faixa(s, t.pilha + k * passo, t.pilha + k * passo + dura);
      const a = saida(p, 1.7);
      el.style.setProperty('--iy', `${lerp(H / 2 + (celular ? 220 : 300) * U, REPOUSO[k] * U, a).toFixed(1)}px`);
      el.style.setProperty('--ir', `${lerp(giro * 2.6, giro, a).toFixed(2)}deg`);
      el.style.visibility = p > 0 ? 'visible' : 'hidden';
    });
  }

  mede();
  ScrollTrigger.create({ trigger: secao, start: 'top bottom', end: 'bottom top', onUpdate: quadro, onRefresh: () => { mede(); quadro(); } });
  quadro();

  return {
    estado,
    atualiza: quadro,
    posicao: (tempo) => secao.offsetTop + tempo * H,
    ancora: { assinadas: t.sobe[1] + 0.2, manifesto: t.frase[1] + 0.05 },
  };
}

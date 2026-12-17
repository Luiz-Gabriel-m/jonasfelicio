// O hero: a paralaxe do cursor (o nome gigante anda para um lado, o retrato para o outro), a assinatura que se
// desenha e o parágrafo da direita, que entra palavra por palavra no ritmo dela.
import gsap from 'gsap';
import { REDUZIDO, TOQUE, u, clamp } from './ease.js';

export function criarHero({ rolo }) {
  const hero = document.querySelector('.hero');
  const letras = hero.querySelector('.hero__letras');
  const camera = hero.querySelector('.hero__camera');
  const rubrica = hero.querySelector('.hero__rubrica');
  const texto = hero.querySelector('.hero__texto');
  const legenda = hero.querySelector('.hero__legenda');
  const cta = hero.querySelector('.hero__cta');
  const tela = hero.querySelector('.lente__tela');
  const busto = hero.querySelector('.hero__busto');
  if (busto) {
    const marcaPronta = () => camera.classList.add('is-pronta');
    if (busto.complete && busto.naturalWidth > 0) marcaPronta();
    else busto.addEventListener('load', marcaPronta, { once: true });
  }

  // a lente: opcional (quando o retrato usa lente/janela)
  let lente = { liga() {}, desliga() {}, de() {}, fixa() {}, get indice() { return 0; } };
  if (tela) {
    const lado = innerWidth <= 760 ? 512 : 1024;
    tela.width = lado;
    tela.height = Math.round((lado * tela.offsetHeight) / (tela.offsetWidth || 1)) || lado;
    lente = rolo.lente(tela);
  }

  // o parágrafo vira palavras (cada uma com a própria opacidade) sem mudar o que o leitor de tela lê
  const frase = texto.textContent.trim();
  texto.setAttribute('aria-label', frase);
  const frag = document.createDocumentFragment();
  const partes = frase.split(/\s+/);
  partes.forEach((p, idx) => {
    const sp = document.createElement('span');
    sp.className = 'p';
    sp.setAttribute('aria-hidden', 'true');
    sp.textContent = p;
    frag.appendChild(sp);
    if (idx < partes.length - 1) frag.appendChild(document.createTextNode(' '));
  });
  texto.replaceChildren(frag);
  const palavras = [...texto.querySelectorAll('.p')];

  // paralaxe: o alvo segue o cursor; o relógio do GSAP só roda enquanto o hero está à vista
  let ax = 0, ay = 0, x = 0, y = 0, ativa = false, rodando = false;
  function segue() {
    x += (ax - x) * 0.07;
    y += (ay - y) * 0.07;
    if (Math.abs(ax - x) < 0.0005 && Math.abs(ay - y) < 0.0005) return;
    const U = u();
    letras.style.setProperty('--lx', `${(-x * 16 * U).toFixed(2)}px`);
    letras.style.setProperty('--ly', `${(-y * 9 * U).toFixed(2)}px`);
    camera.style.setProperty('--bx', `${(x * 8 * U).toFixed(2)}px`);
    camera.style.setProperty('--by', `${(y * 4 * U).toFixed(2)}px`);
  }
  const ligaParalaxe = (v) => {
    if (REDUZIDO || TOQUE || v === rodando) return;
    rodando = v;
    v ? gsap.ticker.add(segue) : gsap.ticker.remove(segue);
  };
  if (!REDUZIDO && !TOQUE) {
    addEventListener('pointermove', (e) => {
      if (!ativa || e.pointerType !== 'mouse') return;
      ax = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1);
      ay = clamp((e.clientY / innerHeight) * 2 - 1, -1, 1);
    }, { passive: true });
  }

  /** a assinatura se desenha e o parágrafo entra junto, palavra por palavra */
  function assina(tl, em = 0) {
    tl.fromTo(rubrica, { '--t1': 1.02 }, { '--t1': 0, duration: 1.45, ease: 'power1.inOut' }, em)
      .fromTo(rubrica, { '--t2': 1.02 }, { '--t2': 0, duration: 0.4, ease: 'power2.out' }, em + 1.4)
      .fromTo(palavras, { '--o': 0 }, { '--o': 1, duration: 0.3, ease: 'none', stagger: 1.7 / palavras.length }, em + 0.1);
    if (cta) tl.fromTo(cta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'kr-out', clearProps: 'opacity,transform' }, em + 1.15);
    return tl;
  }

  /** estado de antes da entrada: sem assinatura, sem textos (a abertura parte daqui) */
  function esconde() {
    gsap.set(rubrica, { '--t1': 1.02, '--t2': 1.02 });
    gsap.set(palavras, { '--o': 0 });
    gsap.set(legenda, { opacity: 0 });
    gsap.set(letras, { opacity: 0 });
    if (cta) gsap.set(cta, { opacity: 0 });
  }

  return {
    hero, camera, letras, legenda, tela, lente, assina, esconde,
    /** liga e desliga o que só importa com o hero à vista (a lente tocando e a paralaxe) */
    vivo(v) { ativa = v; ligaParalaxe(v); if (REDUZIDO) return; v ? lente.liga() : lente.desliga(); },
  };
}

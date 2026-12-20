// Links internos (#secao) com rolagem direta e fluida para todas as seções da página.
import { alturaTela, CELULAR } from './ease.js';

const ORDEM = ['assinadas', 'sobre', 'treino-feminino', 'corrida', 'projeto', 'consultoria', 'app', 'planos', 'contato'];

export function ancoras({ lenis }) {
  function destino(id) {
    if (!id || id === 'inicio') return 0;
    const alvo = document.getElementById(id);
    if (!alvo) return null;
    if (id === 'contato' && !CELULAR()) return document.documentElement.scrollHeight - innerHeight;
    return alvo.getBoundingClientRect().top + scrollY;
  }

  function ondeEstou() {
    const y = scrollY + 2;
    let atual = 'inicio';
    for (const id of ORDEM) {
      const d = destino(id);
      if (d !== null && y >= d - alturaTela() * 0.45) atual = id;
    }
    return atual;
  }

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const d = destino(id);
    if (d === null) return;
    e.preventDefault();
    if (!lenis) {
      scrollTo({ top: d, behavior: 'smooth' });
      return;
    }
    lenis.scrollTo(d, { duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 3), force: true });
  });

  return { ondeEstou };
}

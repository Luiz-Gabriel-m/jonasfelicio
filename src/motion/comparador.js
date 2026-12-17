// Comparador Antes & Depois + Carrossel com flechas em Resultados Reais.
// Atualiza --pos em 120fps (GPU clip-path) e troca os casos pelas setas/pontos/teclado.
export function comparador() {
  const blocos = [...document.querySelectorAll('.comparador')];
  for (const el of blocos) {
    const input = el.querySelector('.comparador__range');
    if (!input) continue;

    const atualiza = () => {
      const val = Math.min(100, Math.max(0, parseFloat(input.value) || 50));
      el.style.setProperty('--pos', `${val.toFixed(1)}%`);
    };

    input.addEventListener('input', atualiza, { passive: true });
    input.addEventListener('pointerdown', () => el.classList.add('is-arrastando'), { passive: true });
    const solta = () => el.classList.remove('is-arrastando');
    input.addEventListener('pointerup', solta, { passive: true });
    input.addEventListener('pointercancel', solta, { passive: true });
    input.addEventListener('blur', solta, { passive: true });
    atualiza();
  }

  // Carrossel de Antes e Depois dentro de Resultados Reais
  const carrossel = document.querySelector('.carrossel-ad');
  if (!carrossel) return;

  const itens = [...carrossel.querySelectorAll('.carrossel-ad__item')];
  const pontos = [...carrossel.querySelectorAll('.carrossel-ad__ponto')];
  const antBtns = [...carrossel.querySelectorAll('.carrossel-ad__seta--esq')];
  const proxBtns = [...carrossel.querySelectorAll('.carrossel-ad__seta--dir')];
  if (itens.length < 2) return;

  let atual = 0;
  function vai(idx) {
    atual = ((idx % itens.length) + itens.length) % itens.length;
    itens.forEach((item, i) => {
      const ativo = i === atual;
      item.classList.toggle('is-ativo', ativo);
      item.hidden = !ativo;
    });
    pontos.forEach((btn, i) => {
      const ativo = i === atual;
      btn.classList.toggle('is-ativo', ativo);
      btn.setAttribute('aria-selected', String(ativo));
    });
  }

  antBtns.forEach((b) => b.addEventListener('click', () => vai(atual - 1)));
  proxBtns.forEach((b) => b.addEventListener('click', () => vai(atual + 1)));
  pontos.forEach((b) => b.addEventListener('click', () => vai(Number(b.dataset.ad) || 0)));
}

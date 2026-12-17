// Abas dos planos Bronze (Trimestral), Prata (Semestral) e Ouro (Anual).
// No desktop destaca o plano selecionado; no celular alterna a aba visível.
export function planos() {
  const secao = document.querySelector('.planos');
  if (!secao) return;

  const abas = [...secao.querySelectorAll('.planos__aba')];
  const cards = [...secao.querySelectorAll('.plano')];
  if (!abas.length || !cards.length) return;

  function seleciona(id) {
    abas.forEach((btn) => {
      const ativo = btn.dataset.plano === id;
      btn.classList.toggle('is-ativa', ativo);
      btn.setAttribute('aria-selected', String(ativo));
    });
    cards.forEach((card) => {
      card.classList.toggle('is-ativo', card.dataset.plano === id);
    });
  }

  abas.forEach((btn, idx) => {
    btn.addEventListener('click', () => seleciona(btn.dataset.plano));
    btn.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const prox = abas[(idx + d + abas.length) % abas.length];
      prox.focus();
      seleciona(prox.dataset.plano);
    });
  });

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('a')) return;
      seleciona(card.dataset.plano);
    });
  });
}

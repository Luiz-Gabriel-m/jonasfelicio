// Seletor direto de foco/modalidade (Personal, Treino Feminino, Corrida, Emagrecimento)
// + abas de ciclo (Bronze, Prata, Ouro). Ao trocar a modalidade, todos os planos atualizam
// seus links e foco automaticamente para levar o aluno direto para a opção escolhida.
const MODOS = {
  personal: {
    rotulo: 'Personal',
    query: 'modalidade=personal',
    resumo: 'Periodização individual (presencial ou online) com biomecânica aplicada e foco em hipertrofia e força.',
    bronze: 'Treino sob medida de Personal no aplicativo próprio',
    prata: 'Periodização semestral de Personal dividida por fases',
    ouro: 'Macrociclo anual de Personal com semanas de deload',
  },
  feminino: {
    rotulo: 'Treino Feminino',
    query: 'modalidade=personal&objetivo=feminino',
    resumo: 'Ênfase em glúteos, pernas, definição e postura firme — respeitando seu ritmo e articulações.',
    bronze: 'Treino Feminino sob medida (glúteos, pernas e definição)',
    prata: 'Periodização feminina semestral com correção biomecânica',
    ouro: 'Planejamento anual feminino com progressão segura e deload',
  },
  corrida: {
    rotulo: 'Corrida & Força',
    query: 'modalidade=corrida&objetivo=corrida',
    resumo: 'Musculação integrada à corrida para baixar pace, ganhar economia de movimento e blindar joelhos e tornozelos.',
    bronze: 'Fortalecimento preventivo + planilha alinhada à sua corrida',
    prata: 'Periodização semestral de força e pace (5 km às provas longas)',
    ouro: 'Macrociclo anual para provas, força unilateral e zero lesões',
  },
  emagrecimento: {
    rotulo: 'Emagrecimento',
    query: 'modalidade=emagrecimento&objetivo=emagrecimento',
    resumo: 'Recomposição corporal real: redução de gordura preservando massa magra e tônus muscular, sem extremismos.',
    bronze: 'Treino estratégico para queima calórica preservando massa magra',
    prata: 'Periodização semestral de emagrecimento e definição sustentável',
    ouro: 'Acompanhamento anual de recomposição corporal e manutenção',
  },
};

export function planos() {
  const secao = document.querySelector('.planos');
  if (!secao) return;

  const modosBtns = [...secao.querySelectorAll('.planos__modo')];
  const resumoEl = secao.querySelector('[data-modo-resumo]');
  const abas = [...secao.querySelectorAll('.planos__aba')];
  const cards = [...secao.querySelectorAll('.plano')];
  const notas = [...secao.querySelectorAll('[data-plano-nota]')];
  const ctas = [...secao.querySelectorAll('[data-plano-cta]')];

  function aplicaModo(chave) {
    const id = MODOS[chave] ? chave : 'personal';
    const m = MODOS[id];

    modosBtns.forEach((btn) => {
      const ativo = btn.dataset.modo === id;
      btn.classList.toggle('is-ativo', ativo);
      btn.setAttribute('aria-checked', String(ativo));
    });

    if (resumoEl) resumoEl.textContent = m.resumo;

    for (const ciclo of ['bronze', 'prata', 'ouro']) {
      const focoLi = secao.querySelector(`[data-plano-foco="${ciclo}"]`);
      if (focoLi) focoLi.textContent = m[ciclo];
    }

    notas.forEach((el) => {
      el.textContent = `Foco: ${m.rotulo} · Valores no WhatsApp`;
    });

    ctas.forEach((a) => {
      const ciclo = a.dataset.planoCta || 'prata';
      a.setAttribute('href', `./avaliacao.html?plano=${ciclo}&${m.query}`);
    });
  }

  modosBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => aplicaModo(btn.dataset.modo));
    btn.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const prox = modosBtns[(idx + d + modosBtns.length) % modosBtns.length];
      prox.focus();
      aplicaModo(prox.dataset.modo);
    });
  });

  // Se vier ?modo=corrida (ou feminino / emagrecimento) na URL, já pré-seleciona
  const modoUrl = new URLSearchParams(location.search).get('modo')?.toLowerCase();
  aplicaModo(modoUrl || 'personal');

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

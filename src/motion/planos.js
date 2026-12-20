// Seletor pílula com indicador deslizante (estilo PricingSwitch) para o foco do plano:
// Personal, Feminino, Corrida e Emagrecimento. Atualiza os textos e links de Bronze, Prata e Gold.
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

  const switchBox = secao.querySelector('[data-switch]');
  const indicador = secao.querySelector('[data-switch-ind]');
  const modosBtns = [...secao.querySelectorAll('.planos__modo')];
  const resumoEl = secao.querySelector('[data-modo-resumo]');
  const notas = [...secao.querySelectorAll('[data-plano-nota]')];
  const ctas = [...secao.querySelectorAll('[data-plano-cta]')];

  function posicionaIndicador(btn) {
    if (!switchBox || !indicador || !btn) return;
    const x = btn.offsetLeft;
    const w = btn.offsetWidth;
    if (!w) return;
    indicador.style.width = `${w}px`;
    indicador.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  function aplicaModo(chave) {
    const id = MODOS[chave] ? chave : 'personal';
    const m = MODOS[id];
    let btnAtivo = modosBtns[0];

    modosBtns.forEach((btn) => {
      const ativo = btn.dataset.modo === id;
      btn.classList.toggle('is-ativo', ativo);
      btn.setAttribute('aria-checked', String(ativo));
      if (ativo) btnAtivo = btn;
    });

    posicionaIndicador(btnAtivo);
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

  const modoUrl = new URLSearchParams(location.search).get('modo')?.toLowerCase();
  aplicaModo(modoUrl || 'personal');

  // Reposiciona o indicador após carregamento de fontes e redimensionamento
  const reposiciona = () => {
    const ativo = secao.querySelector('.planos__modo.is-ativo');
    if (ativo) posicionaIndicador(ativo);
  };
  requestAnimationFrame(reposiciona);
  document.fonts?.ready?.then(reposiciona);
  addEventListener('resize', reposiciona, { passive: true });
}

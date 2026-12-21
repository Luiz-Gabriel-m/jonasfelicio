// Seletor das 4 categorias de planos do Jonas Felicio + Simulador interativo de aulas e valores:
// 1. Personal (mensal) | 2. Personal (pacote trimestral / 3 meses)
// 3. Consultoria — Musculação | 4. Consultoria — Planilha de treino (corrida + fortalecimento)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDUZIDO } from './ease.js';

const WHATS = '5511956086851';

const RESUMOS = {
  'personal-mensal': 'Acompanhamento presencial individual com frequência semanal flexível. Escolha quantas vezes por semana quer treinar.',
  'personal-trimestral': 'Pacotes presenciais de 3 meses com mais regularidade, evolução consolidada e condições especiais de 10% e 15% off.',
  'consultoria-musculacao': 'Treino personalizado de musculação online no aplicativo exclusivo — com vídeos, cargas e ajustes contínuos do Jonas.',
  'consultoria-planilha': 'Planilha semanal de corrida + fortalecimento preventivo com zonas, pace, feedback pós-treino e até 20% de desconto.',
};

const ALIASES = {
  personal: 'personal-mensal',
  mensal: 'personal-mensal',
  trimestral: 'personal-trimestral',
  musculacao: 'consultoria-musculacao',
  feminino: 'consultoria-musculacao',
  emagrecimento: 'consultoria-musculacao',
  corrida: 'consultoria-planilha',
  planilha: 'consultoria-planilha',
};

const PERSONAL_MENSAL = {
  2: { aulas: 8, total: 240 },
  3: { aulas: 12, total: 360 },
  4: { aulas: 16, total: 400 },
  5: { aulas: 20, total: 460 },
};

const PERSONAL_TRIMESTRAL = {
  2: { aulas: 24, base: 600, off10: 540, off15: 510 },
  3: { aulas: 36, base: 900, off10: 810, off15: 765 },
  4: { aulas: 48, base: 1200, off10: 1080, off15: 1020 },
  5: { aulas: 60, base: 1500, off10: 1350, off15: 1275 },
};

const CONSULTORIA_MUSC = {
  3: { total: 160, nome: 'Bronze · 3 meses', semanas: 12 },
  6: { total: 320, nome: 'Prata · 6 meses', semanas: 24 },
  12: { total: 640, nome: 'Gold · 12 meses', semanas: 48 },
};

const CONSULTORIA_PLANILHA = {
  1: { total: 50, mensal: 50, desc: '', semanas: 4 },
  3: { total: 150, mensal: 50, desc: '', semanas: 12 },
  6: { total: 270, mensal: 45, desc: '10% de desconto', semanas: 24 },
  12: { total: 480, mensal: 40, desc: '20% de desconto', semanas: 48 },
};

const fmtInt = (n) => Math.round(n).toLocaleString('pt-BR');
const fmtMoeda = (n) =>
  `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function iniciarSimulador(secao) {
  const sim = secao.querySelector('[data-simulador]');
  if (!sim) return;

  const formatoBtns = [...sim.querySelectorAll('[data-sim-formato]')];
  const freqBtns = [...sim.querySelectorAll('[data-sim-freq]')];
  const descBtns = [...sim.querySelectorAll('[data-sim-desc]')];
  const muscBtns = [...sim.querySelectorAll('[data-sim-musc]')];
  const planBtns = [...sim.querySelectorAll('[data-sim-planilha]')];

  const blocoFreq = sim.querySelector('[data-sim-bloco-freq]');
  const blocoDesc = sim.querySelector('[data-sim-bloco-desc]');
  const blocoMusc = sim.querySelector('[data-sim-bloco-musc]');
  const blocoPlan = sim.querySelector('[data-sim-bloco-planilha]');

  const tagEl = sim.querySelector('[data-sim-tag]');
  const badgeEl = sim.querySelector('[data-sim-badge]');
  const valorEl = sim.querySelector('[data-sim-valor]');
  const periodoEl = sim.querySelector('[data-sim-periodo]');
  const kpi1Lbl = sim.querySelector('[data-sim-kpi1-label]');
  const kpi1Val = sim.querySelector('[data-sim-kpi1-val]');
  const kpi2Lbl = sim.querySelector('[data-sim-kpi2-label]');
  const kpi2Val = sim.querySelector('[data-sim-kpi2-val]');
  const faixasBox = sim.querySelector('[data-sim-faixas]');
  const off10El = sim.querySelector('[data-sim-off10]');
  const off15El = sim.querySelector('[data-sim-off15]');
  const detalheEl = sim.querySelector('[data-sim-detalhe]');
  const ctaEl = sim.querySelector('[data-sim-cta]');

  const estado = {
    formato: 'personal-mensal',
    freq: 3,
    desc: 0,
    musc: 6,
    planilha: 6,
  };

  function marcaGrupo(lista, attr, valorAtual) {
    lista.forEach((btn) => {
      const ativo = String(btn.dataset[attr]) === String(valorAtual);
      btn.classList.toggle('is-ativo', ativo);
      btn.setAttribute('aria-checked', String(ativo));
    });
  }

  function render(animar = false) {
    const f = estado.formato;
    const isPersonal = f === 'personal-mensal' || f === 'personal-trimestral';
    const isTrimestral = f === 'personal-trimestral';
    const isMusc = f === 'consultoria-musculacao';
    const isPlan = f === 'consultoria-planilha';

    if (blocoFreq) blocoFreq.hidden = !isPersonal;
    if (blocoDesc) blocoDesc.hidden = !isTrimestral;
    if (blocoMusc) blocoMusc.hidden = !isMusc;
    if (blocoPlan) blocoPlan.hidden = !isPlan;
    if (faixasBox) faixasBox.hidden = !isTrimestral;

    let tag = '';
    let badge = '';
    let valorStr = '';
    let periodo = '';
    let k1Label = 'Total no período';
    let k1Val = '';
    let k2Label = 'Valor médio / aula';
    let k2Val = '';
    let detalhe = '';
    let msgWhats = '';

    if (f === 'personal-mensal') {
      const d = PERSONAL_MENSAL[estado.freq];
      const media = d.total / d.aulas;
      tag = 'Personal · Mensal (4 semanas)';
      badge = `${estado.freq}x/semana`;
      valorStr = fmtInt(d.total);
      periodo = '/mês';
      k1Label = 'Total de aulas';
      k1Val = `${d.aulas} aulas/mês`;
      k2Label = 'Valor médio / aula';
      k2Val = fmtMoeda(media);
      detalhe = `${estado.freq}x/semana × 4 semanas = ${d.aulas} aulas presenciais no mês. Plano alinhado conforme dias e horários disponíveis.`;
      msgWhats = [
        'Olá, Jonas! Fiz uma simulação no site e quero fechar:',
        '',
        '• Modalidade: Personal (Mensal · 4 semanas)',
        `• Frequência: ${estado.freq}x por semana`,
        `• Total de aulas: ${d.aulas} aulas no período`,
        `• Valor: R$ ${fmtInt(d.total)} (média de ${fmtMoeda(media)}/aula)`,
      ].join('\n');
    } else if (isTrimestral) {
      const d = PERSONAL_TRIMESTRAL[estado.freq];
      const valorEscolhido = estado.desc === 15 ? d.off15 : estado.desc === 10 ? d.off10 : d.base;
      const media = valorEscolhido / d.aulas;
      const rotuloDesc = estado.desc === 15 ? '15% off' : estado.desc === 10 ? '10% off' : 'Base R$ 25/aula';
      tag = 'Personal · Trimestral (3 meses / 12 sem)';
      badge = `${estado.freq}x/sem · ${rotuloDesc}`;
      valorStr = fmtInt(valorEscolhido);
      periodo = '/3 meses';
      k1Label = 'Total de aulas';
      k1Val = `${d.aulas} aulas`;
      k2Label = 'Valor médio / aula';
      k2Val = fmtMoeda(media);
      if (off10El) off10El.textContent = `R$ ${fmtInt(d.off10)}`;
      if (off15El) off15El.textContent = `R$ ${fmtInt(d.off15)}`;
      detalhe = `${estado.freq}x/semana × 12 semanas = ${d.aulas} aulas. Base trimestral de R$ 25,00/aula (R$ ${fmtInt(d.base)}), com faixas de 10% off (R$ ${fmtInt(d.off10)}) e 15% off (R$ ${fmtInt(d.off15)}).`;
      msgWhats = [
        'Olá, Jonas! Fiz uma simulação no site e quero fechar:',
        '',
        '• Modalidade: Personal (Pacote Trimestral · 3 meses / 12 semanas)',
        `• Frequência: ${estado.freq}x por semana`,
        `• Total de aulas: ${d.aulas} aulas no período`,
        `• Condição simulada: ${rotuloDesc} — R$ ${fmtInt(valorEscolhido)} (média de ${fmtMoeda(media)}/aula)`,
        `• Referência tabela: Base R$ ${fmtInt(d.base)} | 10% off: R$ ${fmtInt(d.off10)} | 15% off: R$ ${fmtInt(d.off15)}`,
      ].join('\n');
    } else if (isMusc) {
      const d = CONSULTORIA_MUSC[estado.musc];
      const mediaMes = d.total / estado.musc;
      tag = 'Consultoria Online · Musculação';
      badge = d.nome;
      valorStr = fmtInt(d.total);
      periodo = `/${estado.musc} meses`;
      k1Label = 'Duração no app';
      k1Val = `${d.semanas} semanas`;
      k2Label = 'Média mensal';
      k2Val = fmtMoeda(mediaMes);
      detalhe = `Consultoria de musculação (${estado.musc} meses) no aplicativo exclusivo com avaliação inicial, vídeos e ajustes contínuos.`;
      msgWhats = [
        'Olá, Jonas! Fiz uma simulação no site e quero fechar:',
        '',
        '• Modalidade: Consultoria — Musculação (App exclusivo)',
        `• Ciclo: ${estado.musc} meses (${d.semanas} semanas)`,
        `• Valor total: R$ ${fmtInt(d.total)} (média de ${fmtMoeda(mediaMes)}/mês)`,
      ].join('\n');
    } else if (isPlan) {
      const d = CONSULTORIA_PLANILHA[estado.planilha];
      const rotMes = estado.planilha === 1 ? '1 mês' : `${estado.planilha} meses`;
      tag = 'Consultoria · Corrida + Fortalecimento';
      badge = d.desc ? `${rotMes} · ${d.desc}` : rotMes;
      valorStr = fmtInt(d.total);
      periodo = estado.planilha === 1 ? '/mês' : `/${estado.planilha} meses`;
      k1Label = 'Periodização';
      k1Val = `${d.semanas} semanas`;
      k2Label = 'Valor por mês';
      k2Val = `R$ ${fmtInt(d.mensal)}/mês`;
      detalhe = d.desc
        ? `Planilha de corrida + fortalecimento por ${rotMes} (${d.semanas} semanas) com ${d.desc} — sai a R$ ${fmtInt(d.mensal)}/mês.`
        : `Planilha semanal de corrida + fortalecimento por ${rotMes} (${d.semanas} semanas) — R$ ${fmtInt(d.mensal)}/mês.`;
      msgWhats = [
        'Olá, Jonas! Fiz uma simulação no site e quero fechar:',
        '',
        '• Modalidade: Consultoria — Planilha de Treino (Corrida + Fortalecimento)',
        `• Ciclo: ${rotMes} (${d.semanas} semanas)`,
        `• Valor total: R$ ${fmtInt(d.total)} (R$ ${fmtInt(d.mensal)}/mês${d.desc ? ` — ${d.desc}` : ''})`,
      ].join('\n');
    }

    if (tagEl) tagEl.textContent = tag;
    if (badgeEl) badgeEl.textContent = badge;
    if (valorEl) valorEl.textContent = valorStr;
    if (periodoEl) periodoEl.textContent = periodo;
    if (kpi1Lbl) kpi1Lbl.textContent = k1Label;
    if (kpi1Val) kpi1Val.textContent = k1Val;
    if (kpi2Lbl) kpi2Lbl.textContent = k2Label;
    if (kpi2Val) kpi2Val.textContent = k2Val;
    if (detalheEl) detalheEl.textContent = detalhe;
    if (ctaEl) ctaEl.setAttribute('href', `https://wa.me/${WHATS}?text=${encodeURIComponent(msgWhats)}`);

    if (animar && valorEl && !REDUZIDO) {
      gsap.fromTo(valorEl, { y: 8, opacity: 0.45 }, { y: 0, opacity: 1, duration: 0.3, ease: 'kr-out', clearProps: 'transform,opacity' });
    }
  }

  formatoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.formato = btn.dataset.simFormato;
      marcaGrupo(formatoBtns, 'simFormato', estado.formato);
      render(true);
    });
  });

  freqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.freq = Number(btn.dataset.simFreq) || 3;
      marcaGrupo(freqBtns, 'simFreq', estado.freq);
      render(true);
    });
  });

  descBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.desc = Number(btn.dataset.simDesc) || 0;
      marcaGrupo(descBtns, 'simDesc', estado.desc);
      render(true);
    });
  });

  muscBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.musc = Number(btn.dataset.simMusc) || 6;
      marcaGrupo(muscBtns, 'simMusc', estado.musc);
      render(true);
    });
  });

  planBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estado.planilha = Number(btn.dataset.simPlanilha) || 6;
      marcaGrupo(planBtns, 'simPlanilha', estado.planilha);
      render(true);
    });
  });

  render(false);
}

export function planos() {
  const secao = document.querySelector('.planos');
  if (!secao) return;

  const indicador = secao.querySelector('[data-switch-ind]');
  const botoes = [...secao.querySelectorAll('.planos__modo[data-cat]')];
  const paineis = [...secao.querySelectorAll('.planos__painel[data-painel]')];
  const resumoEl = secao.querySelector('[data-cat-resumo]');

  if (botoes.length && paineis.length) {
    function posicionaIndicador(btn) {
      if (!indicador || !btn) return;
      if (getComputedStyle(indicador).display === 'none') return;
      const x = btn.offsetLeft;
      const w = btn.offsetWidth;
      if (!w) return;
      indicador.style.width = `${w}px`;
      indicador.style.transform = `translate3d(${x}px, 0, 0)`;
    }

    function ativaCategoria(chave, animar = false) {
      const normalizada = RESUMOS[chave] ? chave : (ALIASES[chave] || 'personal-mensal');
      let btnAtivo = botoes[0];

      botoes.forEach((btn) => {
        const ativo = btn.dataset.cat === normalizada;
        btn.classList.toggle('is-ativo', ativo);
        btn.setAttribute('aria-selected', String(ativo));
        if (ativo) btnAtivo = btn;
      });

      posicionaIndicador(btnAtivo);

      if (resumoEl && RESUMOS[normalizada]) {
        resumoEl.textContent = RESUMOS[normalizada];
      }

      let painelAtivo = null;
      paineis.forEach((p) => {
        const ativo = p.dataset.painel === normalizada;
        p.hidden = !ativo;
        p.classList.toggle('is-ativo', ativo);
        if (ativo) painelAtivo = p;
      });

      if (animar && painelAtivo && !REDUZIDO) {
        const cards = [...painelAtivo.querySelectorAll('.plano')];
        gsap.fromTo(
          cards,
          { y: 18, opacity: 0, filter: 'blur(6px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.46,
            stagger: 0.06,
            ease: 'kr-out',
            clearProps: 'transform,opacity,filter',
          },
        );
      }

      ScrollTrigger.refresh();
    }

    botoes.forEach((btn, idx) => {
      btn.addEventListener('click', () => ativaCategoria(btn.dataset.cat, true));
      btn.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const prox = botoes[(idx + d + botoes.length) % botoes.length];
        prox.focus();
        ativaCategoria(prox.dataset.cat, true);
      });
    });

    const modoUrl = new URLSearchParams(location.search).get('modo')?.toLowerCase();
    ativaCategoria(modoUrl || 'personal-mensal', false);

    const reposiciona = () => {
      const ativo = secao.querySelector('.planos__modo.is-ativo');
      if (ativo) posicionaIndicador(ativo);
    };
    requestAnimationFrame(reposiciona);
    document.fonts?.ready?.then(reposiciona);
    addEventListener('resize', reposiciona, { passive: true });
  }

  iniciarSimulador(secao);
}

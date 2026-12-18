// Página de diagnóstico rápido para fechamento dos planos (Bronze, Prata, Ouro) no WhatsApp.
const WHATS = '5511956086851';

const PLANOS = {
  bronze: {
    titulo: 'Plano Bronze',
    ciclo: 'Trimestral · 3 meses',
    rotulo: 'Bronze (Trimestral · 3 meses)',
    desc: 'Ideal para sair das fichas genéricas, ajustar técnica e engrenar no Personal, Corrida ou Emagrecimento.',
    itens: [
      'Avaliação física e anamnese individual',
      'Treino sob medida (Personal, Corrida ou Emagrecimento) no app próprio',
      'Vídeos demonstrativos de cada exercício',
      'Ajuste mensal de periodização e suporte no WhatsApp',
    ],
  },
  prata: {
    titulo: 'Plano Prata',
    ciclo: 'Semestral · 6 meses · Mais escolhido',
    rotulo: 'Prata (Semestral · 6 meses)',
    desc: 'Equilíbrio ideal entre evolução visível, correção biomecânica por vídeo e progressão consistente.',
    itens: [
      'Avaliação física e treino sob medida no app próprio do Jonas',
      'Periodização semestral por fases (força, definição, corrida ou emagrecimento)',
      'Análise de execução por vídeo (biomecânica aplicada)',
      'Ajustes quinzenais + suporte direto no WhatsApp',
    ],
  },
  ouro: {
    titulo: 'Plano Ouro',
    ciclo: 'Anual · 12 meses · Melhor condição',
    rotulo: 'Ouro (Anual · 12 meses)',
    desc: 'Planejamento completo o ano todo para construir resultado definitivo e blindar articulações.',
    itens: [
      'Macrociclo anual completo com semanas de deload',
      'Prioridade máxima no suporte pelo WhatsApp',
      'Revisões contínuas de postura, mobilidade e prevenção',
      'Melhor custo-benefício mensal do acompanhamento',
    ],
  },
};

const body = document.body;
const form = document.getElementById('form-avaliacao');
const cicloEl = document.getElementById('resumo-ciclo');
const nomePlanoEl = document.getElementById('resumo-nome');
const descEl = document.getElementById('resumo-desc');
const listaEl = document.getElementById('resumo-lista');
const erroEl = document.getElementById('aval-erro');
const okBox = document.getElementById('aval-ok');
const okLink = document.getElementById('aval-ok-link');

function aplicaPlano(chave) {
  const id = PLANOS[chave] ? chave : 'prata';
  const dados = PLANOS[id];
  body.dataset.plano = id;
  if (cicloEl) cicloEl.textContent = dados.ciclo;
  if (nomePlanoEl) nomePlanoEl.textContent = dados.titulo;
  if (descEl) descEl.textContent = dados.desc;
  if (listaEl) {
    const frag = document.createDocumentFragment();
    for (const item of dados.itens) {
      const li = document.createElement('li');
      li.textContent = item;
      frag.appendChild(li);
    }
    listaEl.replaceChildren(frag);
  }
  const radio = form?.querySelector(`input[name="plano"][value="${id}"]`);
  if (radio) radio.checked = true;
}

const params = new URLSearchParams(location.search);
aplicaPlano((params.get('plano') || 'prata').toLowerCase());

const modParam = (params.get('modalidade') || '').toLowerCase();
if (modParam === 'emagrecimento') {
  const r = form?.querySelector('input[name="modalidade"][value*="Emagrecimento"]');
  if (r) r.checked = true;
} else if (modParam === 'corrida') {
  const r = form?.querySelector('input[name="modalidade"][value*="Corrida"]');
  if (r) r.checked = true;
} else if (modParam === 'personal') {
  const r = form?.querySelector('input[name="modalidade"][value*="Personal"]');
  if (r) r.checked = true;
}

const objParam = (params.get('objetivo') || '').toLowerCase();
if (objParam === 'corrida') {
  const r = form?.querySelector('input[name="objetivo"][value*="Corrida"]');
  if (r) r.checked = true;
} else if (objParam === 'feminino') {
  const r = form?.querySelector('input[name="objetivo"][value*="Feminino"]');
  if (r) r.checked = true;
} else if (objParam === 'emagrecimento') {
  const r = form?.querySelector('input[name="objetivo"][value*="Emagrecimento"]');
  if (r) r.checked = true;
}

form?.querySelectorAll('input[name="plano"]').forEach((input) => {
  input.addEventListener('change', () => aplicaPlano(input.value));
});

let ultimoEnvio = 0;
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (erroEl) erroEl.textContent = '';

  const agora = Date.now();
  if (agora - ultimoEnvio < 1200) return;

  const fd = new FormData(form);
  const limpa = (v, max) => String(v || '').replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, max);
  const nome = limpa(fd.get('nome'), 80);
  if (nome.length < 2) {
    if (erroEl) erroEl.textContent = 'Informe seu nome para eu montar seu atendimento no WhatsApp.';
    document.getElementById('campo-nome')?.focus();
    return;
  }

  ultimoEnvio = agora;
  const planoKey = String(fd.get('plano') || 'prata');
  const plano = PLANOS[planoKey] || PLANOS.prata;
  const modalidade = limpa(fd.get('modalidade') || 'Consultoria Online', 60);
  const objetivo = limpa(fd.get('objetivo') || 'Hipertrofia', 80);
  const nivel = limpa(fd.get('nivel') || 'Intermediário', 60);
  const frequencia = limpa(fd.get('frequencia') || '4 dias por semana', 60);
  const idadeNum = parseInt(String(fd.get('idade') || '').trim(), 10);
  const idade = Number.isFinite(idadeNum) && idadeNum >= 14 && idadeNum <= 90 ? `${idadeNum} anos` : 'Não informada';
  const obs = limpa(fd.get('obs'), 360) || 'Nenhuma observação adicional';

  const linhas = [
    'Olá, Jonas! Vim pelo seu site e quero fechar meu acompanhamento:',
    '',
    `*Plano:* ${plano.rotulo}`,
    `*Modalidade:* ${modalidade}`,
    `*Nome:* ${nome}`,
    `*Idade:* ${idade}`,
    `*Objetivo:* ${objetivo}`,
    `*Nível atual:* ${nivel}`,
    `*Frequência:* ${frequencia}`,
    `*Observações:* ${obs}`,
    '',
    'Quero saber os valores e os próximos passos para começar!',
  ];

  const url = `https://wa.me/${WHATS}?text=${encodeURIComponent(linhas.join('\n'))}`;
  if (okLink) okLink.href = url;
  if (okBox) okBox.hidden = false;

  const abriu = window.open(url, '_blank', 'noopener,noreferrer');
  if (!abriu) location.href = url;
});

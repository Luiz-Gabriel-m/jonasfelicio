// SIMULADOR INTERATIVO DO APP DO JONAS (#app):
// Permite trocar entre Treino A / Corrida / 30 Min, marcar exercícios feitos com barra e % vivos,
// abrir dicas técnicas em vídeo e navegar entre as abas Treinos, Evolução e Coach (criação segura de nós DOM).
export function iniciarAppSim() {
  const raiz = document.querySelector('[data-app-sim]');
  if (!raiz) return null;

  const TREINOS = {
    a: {
      rotulo: 'Treino A',
      titulo: 'Inferiores, Glúteos & Core',
      itens: [
        { nome: 'Agachamento Búlgaro', sub: '4 × 10 · 60s · 16 kg', feito: true, dica: 'Tronco levemente inclinado à frente, joelho alinhado à ponta do pé e descida controlada em 3s.' },
        { nome: 'Elevação Pélvica Barra', sub: '4 × 12 · 90s · Controle', feito: true, dica: 'Pausa de 1s no topo contraindo glúteos, queixo próximo ao peito sem hiperestender a lombar.' },
        { nome: 'Stiff com Halteres', sub: '3 × 12 · 60s · Biomecânica', feito: false, dica: 'Quadril para trás mantendo coluna neutra e halteres rentes às pernas durante todo o trajeto.' },
        { nome: 'Core Anti-Rotação', sub: '3 × 40s · Estabilidade', feito: false, dica: 'Ative o abdômen antes de empurrar o cabo e evite girar o tronco. Respiração constante.' },
      ],
    },
    corrida: {
      rotulo: 'Corrida',
      titulo: 'Força Preventiva & Pace',
      itens: [
        { nome: 'Step-Up Unilateral', sub: '3 × 10 · Estabilidade', feito: true, dica: 'Subida firme empurrando o calcanhar inteiro na caixa, mantendo o quadril alinhado.' },
        { nome: 'Panturrilha Sóleo', sub: '4 × 15 · Proteção tendão', feito: true, dica: 'Amplitude completa embaixo e pico de contração em cima para absorver o impacto da corrida.' },
        { nome: 'Ponte Glúteo Unilateral', sub: '3 × 12 · Quadril firme', feito: false, dica: 'Mantenha a pelve nivelada sem cair para o lado livre. Foco em economia de passada.' },
        { nome: 'Prancha Dinâmica', sub: '3 × 35s · Core corredor', feito: false, dica: 'Glúteos contraídos e ombros ativos longe das orelhas para postura firme nos km finais.' },
      ],
    },
    emagrecer: {
      rotulo: 'Emagrecimento',
      titulo: 'Queima & Definição Muscular',
      itens: [
        { nome: 'Agachamento Goblet', sub: '4 × 12 · 45s · Ritmo alto', feito: true, dica: 'Peito aberto, descida firme e subida controlada mantendo alto gasto calórico com técnica limpa.' },
        { nome: 'Remada Curvada', sub: '3 × 12 · 45s · Postura', feito: false, dica: 'Puxe os cotovelos em direção ao quadril fechando as escápulas sem balançar a lombar.' },
        { nome: 'Afundo Alternado', sub: '3 × 12 · 45s · Metabólico', feito: false, dica: 'Passada estável, tronco firme e transição fluida para elevar o metabolismo preservando massa magra.' },
        { nome: 'Bloco Core + Cardio', sub: '3 voltas · Alta densidade', feito: false, dica: 'Prancha + escalador controlado para fechar o treino acelerando a queima sem sobrecarregar articulações.' },
      ],
    },
  };

  let atual = 'a';
  const listaEl = raiz.querySelector('[data-app-lista]');
  const cardEl = raiz.querySelector('[data-app-card]');
  const statusEl = raiz.querySelector('[data-app-status]');
  const pctEl = raiz.querySelector('[data-app-pct]');
  const tituloEl = raiz.querySelector('[data-app-titulo]');
  const barraEl = raiz.querySelector('[data-app-barra]');
  const contagemEl = raiz.querySelector('[data-app-contagem]');
  const videoSheet = raiz.querySelector('[data-app-video]');
  const videoNome = raiz.querySelector('[data-app-video-nome]');
  const videoDica = raiz.querySelector('[data-app-video-dica]');
  const videoFechar = raiz.querySelector('[data-app-fechar]');
  const pills = [...raiz.querySelectorAll('[data-treino]')];
  const navBtns = [...raiz.querySelectorAll('[data-nav]')];
  const views = [...raiz.querySelectorAll('[data-view]')];
  const chatEl = raiz.querySelector('[data-app-chat]');
  const respBtns = [...raiz.querySelectorAll('[data-msg]')];

  function atualizaResumo() {
    const t = TREINOS[atual];
    const feitos = t.itens.filter((i) => i.feito).length;
    const total = t.itens.length;
    const pct = Math.round((feitos / total) * 100);
    if (tituloEl) tituloEl.textContent = t.titulo;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barraEl) barraEl.style.width = `${pct}%`;
    if (contagemEl) contagemEl.textContent = `${feitos} de ${total} feitos`;
    if (statusEl) {
      statusEl.textContent = pct === 100
        ? `${t.rotulo} · Concluído +0,1% ✓`
        : `${t.rotulo} · Em andamento`;
    }
    cardEl?.classList.toggle('is-completo', pct === 100);
  }

  function abreVideo(item) {
    if (!videoSheet || !videoNome || !videoDica) return;
    videoNome.textContent = item.nome;
    videoDica.textContent = item.dica;
    videoSheet.hidden = false;
  }

  function fechaVideo() {
    if (videoSheet) videoSheet.hidden = true;
  }

  function renderLista() {
    if (!listaEl) return;
    const t = TREINOS[atual];
    listaEl.textContent = '';

    const primeiroPendente = t.itens.findIndex((i) => !i.feito);

    t.itens.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'app-ui__item';
      if (item.feito) row.classList.add('is-feito');
      else if (idx === primeiroPendente) row.classList.add('is-atual');

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'app-ui__item-main';
      toggleBtn.setAttribute('aria-pressed', String(item.feito));

      const ico = document.createElement('span');
      ico.setAttribute('aria-hidden', 'true');
      if (item.feito) {
        ico.className = 'app-ui__check';
        ico.textContent = '✓';
      } else if (idx === primeiroPendente) {
        ico.className = 'app-ui__play';
        ico.textContent = '▶';
      } else {
        ico.className = 'app-ui__dot';
        ico.textContent = String(idx + 1).padStart(2, '0');
      }

      const info = document.createElement('span');
      info.className = 'app-ui__item-info';
      const strong = document.createElement('strong');
      strong.textContent = item.nome;
      const sub = document.createElement('span');
      sub.textContent = item.sub;
      info.append(strong, sub);

      toggleBtn.append(ico, info);
      toggleBtn.addEventListener('click', () => {
        item.feito = !item.feito;
        renderLista();
      });

      const vidBtn = document.createElement('button');
      vidBtn.type = 'button';
      vidBtn.className = idx === primeiroPendente ? 'app-ui__vid is-ativo' : 'app-ui__vid';
      vidBtn.textContent = idx === primeiroPendente ? 'HD' : 'Vídeo';
      vidBtn.setAttribute('aria-label', `Ver orientação em vídeo de ${item.nome}`);
      vidBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        abreVideo(item);
      });

      row.append(toggleBtn, vidBtn);
      listaEl.append(row);
    });

    atualizaResumo();
  }

  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.treino;
      if (!k || !TREINOS[k]) return;
      atual = k;
      pills.forEach((p) => {
        const on = p === btn;
        p.classList.toggle('is-ativo', on);
        p.setAttribute('aria-selected', String(on));
      });
      fechaVideo();
      renderLista();
    });
  });

  videoFechar?.addEventListener('click', fechaVideo);

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const alvo = btn.dataset.nav;
      navBtns.forEach((b) => b.classList.toggle('is-ativo', b === btn));
      views.forEach((v) => {
        const on = v.dataset.view === alvo;
        v.hidden = !on;
        v.classList.toggle('is-ativa', on);
      });
      fechaVideo();
    });
  });

  // mini chat interativo na aba Coach
  respBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!chatEl) return;
      const texto = btn.dataset.msg;
      if (!texto) return;
      btn.disabled = true;

      const userMsg = document.createElement('div');
      userMsg.className = 'app-ui__msg app-ui__msg--aluno';
      const pUser = document.createElement('p');
      pUser.textContent = texto;
      userMsg.append(pUser);
      chatEl.append(userMsg);

      setTimeout(() => {
        const reply = document.createElement('div');
        reply.className = 'app-ui__msg app-ui__msg--jonas';
        const tag = document.createElement('span');
        tag.className = 'app-ui__fb-tag';
        tag.textContent = 'Jonas · Agora';
        const pRep = document.createElement('p');
        pRep.textContent = texto.includes('vídeo')
          ? 'Manda sim! Já analiso tua biomecânica e te retorno no WhatsApp.'
          : 'Boa!! Constância paga caro. 0,1% melhor todo santo dia.';
        reply.append(tag, pRep);
        chatEl.append(reply);
        chatEl.scrollTop = chatEl.scrollHeight;
      }, 320);
    });
  });

  renderLista();
  return { raiz };
}

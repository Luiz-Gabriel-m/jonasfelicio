// Sequências animadas reais de Treino Feminino (agachamento búlgaro em cadência 3-1-1)
// e Corrida & Força (dinâmica de passada voo ↔ contato com telemetria).
// Só anima enquanto a seção está visível na tela (IntersectionObserver) e respeita prefers-reduced-motion.
import { REDUZIDO } from './ease.js';

export function iniciarEspecialidades() {
  const quadros = [...document.querySelectorAll('.esp__quadro[data-seq]')];
  if (!quadros.length || REDUZIDO) return;

  quadros.forEach((quadro) => {
    const tipo = quadro.dataset.seq;
    const frames = [...quadro.querySelectorAll('.esp__frame')];
    const camadas = quadro.querySelector('.esp__camadas');
    const faseEl = quadro.querySelector('[data-hud-fase]');
    const repEl = quadro.querySelector('[data-hud-rep]');
    const barraEl = quadro.querySelector('[data-hud-barra]');
    const toggleBtn = quadro.querySelector('.esp__toggle');
    const toggleIco = toggleBtn?.querySelector('.esp__toggle-ico');

    if (frames.length < 2) return;

    // Sequência de passos (índice do frame, duração ms, texto de fase, barra 0..1, micro-movimento)
    const etapas = tipo === 'feminino'
      ? [
          { f: 0, ms: 680, fase: 'Controle · Topo', barra: 0.14, y: 0, x: 0, somaRep: false },
          { f: 1, ms: 420, fase: 'Excêntrica · Descida', barra: 0.56, y: 3, x: 0, somaRep: false },
          { f: 2, ms: 920, fase: 'Isometria · Pico Glúteo', barra: 1.0, y: 6, x: 0, somaRep: false },
          { f: 1, ms: 340, fase: 'Concêntrica · Subida', barra: 0.52, y: 2, x: 0, somaRep: false },
          { f: 0, ms: 520, fase: 'Extensão · Completa', barra: 0.14, y: 0, x: 0, somaRep: true },
        ]
      : [
          { f: 0, ms: 340, fase: 'Voo · Impulsão', barra: 0.92, y: -4, x: 3, somaRep: false },
          { f: 1, ms: 340, fase: 'Contato · Absorção', barra: 0.42, y: 3, x: -2, somaRep: false },
        ];

    let idx = 0;
    let rep = 1;
    let timer = null;
    let visivel = false;
    let pausadoManual = false;

    const aplicaEtapa = (etapa) => {
      frames.forEach((img, i) => img.classList.toggle('is-visivel', i === etapa.f));
      if (faseEl) faseEl.textContent = etapa.fase;
      if (barraEl) barraEl.style.transform = `scaleX(${etapa.barra})`;
      if (camadas) {
        camadas.style.setProperty('--seq-x', `${etapa.x}px`);
        camadas.style.setProperty('--seq-y', `${etapa.y}px`);
      }
      if (etapa.somaRep && repEl) {
        rep = (rep % 12) + 1;
        repEl.textContent = `REP ${String(rep).padStart(2, '0')}`;
      }
    };

    const agenda = () => {
      clearTimeout(timer);
      if (!visivel || pausadoManual) return;
      const etapa = etapas[idx];
      aplicaEtapa(etapa);
      idx = (idx + 1) % etapas.length;
      timer = setTimeout(agenda, etapa.ms);
    };

    const atualizaEstado = () => {
      const ativo = visivel && !pausadoManual;
      quadro.classList.toggle('is-pausado', !ativo);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', pausadoManual ? 'true' : 'false');
        toggleBtn.setAttribute(
          'aria-label',
          pausadoManual
            ? `Retomar animação de ${tipo === 'feminino' ? 'treino feminino' : 'corrida'}`
            : `Pausar animação de ${tipo === 'feminino' ? 'treino feminino' : 'corrida'}`,
        );
      }
      if (toggleIco) toggleIco.textContent = pausadoManual ? '▶' : '❚❚';
      if (ativo) agenda();
      else clearTimeout(timer);
    };

    toggleBtn?.addEventListener('click', () => {
      pausadoManual = !pausadoManual;
      atualizaEstado();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (ents) => {
          for (const e of ents) {
            visivel = e.isIntersecting;
            atualizaEstado();
          }
        },
        { rootMargin: '80px 0px', threshold: 0.12 },
      );
      io.observe(quadro);
    } else {
      visivel = true;
      atualizaEstado();
    }
  });
}

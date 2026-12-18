// Controlador leve dos vídeos em loop de Treino Feminino e Corrida & Força:
// reproduz automaticamente apenas enquanto visível na tela (IntersectionObserver),
// sincroniza a barra de progresso com o tempo real do vídeo e respeita prefers-reduced-motion.
import { REDUZIDO } from './ease.js';

export function iniciarEspecialidades() {
  const quadros = [...document.querySelectorAll('.esp__quadro[data-vid-box]')];
  if (!quadros.length) return;

  quadros.forEach((quadro) => {
    const tipo = quadro.dataset.vidBox;
    const video = quadro.querySelector('.esp__video');
    const barraEl = quadro.querySelector('[data-hud-barra]');
    const toggleBtn = quadro.querySelector('.esp__toggle');
    const toggleIco = toggleBtn?.querySelector('.esp__toggle-ico');
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    if (REDUZIDO) {
      video.pause();
      quadro.classList.add('is-pausado');
      return;
    }

    let visivel = false;
    let pausadoManual = false;
    let rafId = 0;

    const atualizaBarra = () => {
      if (barraEl && video.duration > 0) {
        const p = Math.min(1, Math.max(0.04, video.currentTime / video.duration));
        barraEl.style.transform = `scaleX(${p.toFixed(3)})`;
      }
      if (!video.paused && visivel && !pausadoManual) {
        rafId = requestAnimationFrame(atualizaBarra);
      }
    };

    const sincroniza = () => {
      const deveRodar = visivel && !pausadoManual;
      quadro.classList.toggle('is-pausado', !deveRodar);

      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', pausadoManual ? 'true' : 'false');
        toggleBtn.setAttribute(
          'aria-label',
          pausadoManual
            ? `Retomar vídeo de ${tipo === 'feminino' ? 'treino feminino' : 'corrida'}`
            : `Pausar vídeo de ${tipo === 'feminino' ? 'treino feminino' : 'corrida'}`,
        );
      }
      if (toggleIco) toggleIco.textContent = pausadoManual ? '▶' : '❚❚';

      cancelAnimationFrame(rafId);
      if (deveRodar) {
        const prom = video.play();
        if (prom && typeof prom.catch === 'function') prom.catch(() => {});
        rafId = requestAnimationFrame(atualizaBarra);
      } else {
        video.pause();
      }
    };

    toggleBtn?.addEventListener('click', () => {
      pausadoManual = !pausadoManual;
      sincroniza();
    });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (ents) => {
          for (const e of ents) {
            visivel = e.isIntersecting;
            sincroniza();
          }
        },
        { rootMargin: '120px 0px', threshold: 0.08 },
      );
      io.observe(quadro);
    } else {
      visivel = true;
      sincroniza();
    }
  });
}

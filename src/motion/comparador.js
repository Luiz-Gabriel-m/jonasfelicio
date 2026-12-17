// Comparador Antes & Depois: atualiza a posição da divisória diretamente em --pos (GPU clip-path, 120fps).
export function comparador() {
  const blocos = [...document.querySelectorAll('.comparador')];
  if (!blocos.length) return;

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
}

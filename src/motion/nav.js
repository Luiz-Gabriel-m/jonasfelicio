// Nav fixa no tema all-black: aplica fundo translúcido sutil ao rolar além do topo.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function nav() {
  const el = document.querySelector('.nav');
  if (!el) return null;

  function quadro() {
    el.classList.toggle('nav--rolou', scrollY > 40);
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: quadro, onRefresh: quadro });
  quadro();
  return { atualiza: quadro };
}

// Nav fixa no tema all-black: sempre em branco cromado com ponto ciano.
// O nome central ("Jonas Felicio · Personal Trainer") aparece apenas no topo (Hero) e some ao rolar.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function nav() {
  const el = document.querySelector('.nav');
  const hero = document.querySelector('.hero-direta');
  if (!el) return null;

  function quadro() {
    const noTopo = hero ? hero.getBoundingClientRect().bottom > innerHeight * 0.45 : scrollY < 180;
    el.classList.add('nav--esq-clara', 'nav--dir-clara');
    el.classList.toggle('nav--sem-nome', !noTopo);
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: quadro, onRefresh: quadro });
  quadro();
  return { atualiza: quadro };
}

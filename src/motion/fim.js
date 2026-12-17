// CONTATO: entrada limpa da assinatura, chamada com preenchimento diagonal, botão e elevação suave do retrato.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { alturaTela, u, CELULAR } from './ease.js';

export function fim() {
  const contato = document.querySelector('.contato');
  if (!contato) return;

  const rubrica = contato.querySelector('.contato__rubrica');
  const enche = [...contato.querySelectorAll('.enche')];
  const botao = contato.querySelector('.contato__botao');
  const perfil = contato.querySelector('.contato__perfil');
  const painel = contato.querySelector('.rodape');
  enche.forEach((el) => el.setAttribute('data-t', el.textContent.trim()));

  gsap.set(rubrica, { '--t1': 1.02, '--t2': 1.02 });
  gsap.set(enche, { '--x': 0 });
  gsap.set(botao, { autoAlpha: 0, scale: 0.88 });
  gsap.set(painel, { autoAlpha: 0, x: () => (CELULAR() ? 0 : -26 * u()) });

  const tl = gsap.timeline({ paused: true })
    .to(painel, { autoAlpha: 1, x: 0, duration: 0.75, ease: 'kr-out' }, 0)
    .to(rubrica, { '--t1': 0, duration: 1.05, ease: 'power1.inOut' }, 0.08)
    .to(rubrica, { '--t2': 0, duration: 0.35, ease: 'power2.out' }, 1.05)
    .to(enche, { '--x': 1, duration: 0.8, ease: 'kr-io', stagger: 0.14 }, 0.35)
    .to(botao, { autoAlpha: 1, scale: 1, duration: 0.65, ease: 'back.out(1.6)' }, 0.8);

  const inicioContato = CELULAR() ? 'top 78%' : 'top 56%';
  ScrollTrigger.create({
    trigger: contato,
    start: inicioContato,
    once: true,
    onEnter: () => tl.play(),
  });

  if (perfil) {
    ScrollTrigger.create({
      trigger: contato,
      start: 'top bottom',
      end: 'top top',
      onUpdate: (st) => perfil.style.setProperty('--perfil-y', `${((1 - st.progress) * 0.14 * alturaTela()).toFixed(1)}px`),
    });
  }
}

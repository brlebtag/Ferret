/* Ferret — o tema da página: Escuro (o padrão), Claro ou Do sistema (segue o Windows, o macOS ou o Linux).
   O index.html já põe o data-theme no <html> antes de pintar, para a tela não piscar; aqui ficam a troca pelo
   menu Exibir › Tema e a escolha guardada neste navegador. Só a moldura muda: a folha de conferência e as cores
   dos instrumentos são as mesmas nos dois temas (é o que o Claude vê, e os testes conferem os pixels dela). */
(function (F) {
  'use strict';
  const KEY = 'ferret.theme', PREFS = ['dark', 'light', 'system'];
  const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: light)') : null;
  let pref = 'dark';
  try { const p = localStorage.getItem(KEY); if (PREFS.includes(p)) pref = p; } catch (e) { /* sem armazenamento: fica o Escuro */ }
  const subs = [];
  const current = () => (pref === 'system' ? (mq && mq.matches ? 'light' : 'dark') : pref);
  function apply() {
    const t = current();
    if (document.documentElement.dataset.theme !== t) document.documentElement.dataset.theme = t;
    for (const fn of subs) fn(t);
  }
  const follow = () => { if (pref === 'system') apply(); };
  if (mq) { if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow); }
  F.theme = {
    // a escolha do menu ('dark', 'light' ou 'system') e o tema que vale agora ('dark' ou 'light')
    pref: () => pref,
    current,
    set(p) {
      if (!PREFS.includes(p)) return;
      pref = p;
      try { localStorage.setItem(KEY, p); } catch (e) { /* sem armazenamento: vale só até fechar */ }
      apply();
    },
    on(fn) { subs.push(fn); },
  };
  apply();
})(globalThis.Ferret = globalThis.Ferret || {});

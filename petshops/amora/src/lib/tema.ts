export type Tema = 'claro' | 'escuro';
export const CHAVE_TEMA = 'amora-tema';

export function temaAtual(): Tema {
  return document.documentElement.classList.contains('dark') ? 'escuro' : 'claro';
}

export function aplicarTema(tema: Tema) {
  document.documentElement.classList.toggle('dark', tema === 'escuro');
  try {
    window.localStorage.setItem(CHAVE_TEMA, tema);
  } catch {
    // sem armazenamento: o tema vale só nesta visita
  }
  document.dispatchEvent(new CustomEvent('amora:tema', { detail: tema }));
}

// Valores monetários são guardados em centavos (inteiros) para evitar erros de ponto flutuante.
const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarBRL(centavos: number): string {
  return formatador.format(centavos / 100);
}

export function multiplicar(centavos: number, quantidade: number): number {
  return Math.round(centavos * quantidade);
}

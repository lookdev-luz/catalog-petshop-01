import { reactive, computed } from 'vue';
import { produtos, type Produto } from '../data/produtos';
import { multiplicar } from './dinheiro';

export const QUANTIDADE_MAXIMA = 20;
const CHAVE_STORAGE = 'amora-sacola-v1';

export interface ItemSacola {
  id: string;
  quantidade: number;
}

// Estado compartilhado entre todas as ilhas Vue da página.
// Persiste apenas produtos e quantidades (nenhum dado pessoal).
export const estadoSacola = reactive({
  itens: [] as ItemSacola[],
  aberta: false,
  carregada: false,
});

const mapaProdutos = new Map<string, Produto>(produtos.map((p) => [p.id, p]));

function carregarDoStorage(): ItemSacola[] {
  try {
    const bruto = window.localStorage.getItem(CHAVE_STORAGE);
    if (!bruto) return [];
    const dados: unknown = JSON.parse(bruto);
    if (!Array.isArray(dados)) return [];
    const vistos = new Set<string>();
    const itens: ItemSacola[] = [];
    for (const item of dados) {
      if (typeof item !== 'object' || item === null) continue;
      const { id, quantidade } = item as Record<string, unknown>;
      if (typeof id !== 'string' || typeof quantidade !== 'number') continue;
      if (!mapaProdutos.has(id) || vistos.has(id)) continue;
      const qtd = Math.min(Math.max(Math.trunc(quantidade), 1), QUANTIDADE_MAXIMA);
      vistos.add(id);
      itens.push({ id, quantidade: qtd });
    }
    return itens;
  } catch {
    return [];
  }
}

function salvarNoStorage() {
  try {
    window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estadoSacola.itens));
  } catch {
    // Armazenamento indisponível (modo privado, por exemplo): a sacola funciona só na sessão.
  }
}

export function inicializarSacola() {
  if (estadoSacola.carregada || typeof window === 'undefined') return;
  estadoSacola.itens = carregarDoStorage();
  estadoSacola.carregada = true;
}

function clamp(q: number) {
  return Math.min(Math.max(Math.trunc(q), 1), QUANTIDADE_MAXIMA);
}

export function adicionarItem(id: string, quantidade = 1) {
  if (!mapaProdutos.has(id)) return;
  const existente = estadoSacola.itens.find((i) => i.id === id);
  if (existente) {
    existente.quantidade = clamp(existente.quantidade + quantidade);
  } else {
    estadoSacola.itens.push({ id, quantidade: clamp(quantidade) });
  }
  salvarNoStorage();
}

export function definirQuantidade(id: string, quantidade: number) {
  const item = estadoSacola.itens.find((i) => i.id === id);
  if (!item) return;
  item.quantidade = clamp(quantidade);
  salvarNoStorage();
}

export function removerItem(id: string) {
  estadoSacola.itens = estadoSacola.itens.filter((i) => i.id !== id);
  salvarNoStorage();
}

export function esvaziarSacola() {
  estadoSacola.itens = [];
  salvarNoStorage();
}

export const linhasSacola = computed(() =>
  estadoSacola.itens
    .map((item) => {
      const produto = mapaProdutos.get(item.id);
      if (!produto) return null;
      return {
        id: item.id,
        quantidade: item.quantidade,
        produto,
        subtotalCentavos: multiplicar(produto.precoCentavos, item.quantidade),
      };
    })
    .filter((linha): linha is NonNullable<typeof linha> => linha !== null),
);

export const totalItens = computed(() =>
  estadoSacola.itens.reduce((soma, i) => soma + i.quantidade, 0),
);

export const totalCentavos = computed(() =>
  linhasSacola.value.reduce((soma, l) => soma + l.subtotalCentavos, 0),
);

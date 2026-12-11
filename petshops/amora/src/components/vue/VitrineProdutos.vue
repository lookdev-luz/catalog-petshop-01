<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { Search, Minus, Plus, ShoppingBag, Check, X } from 'lucide-vue-next';
import { produtos, categorias, type CategoriaId } from '../../data/produtos';
import { formatarBRL } from '../../lib/dinheiro';
import { adicionarItem, inicializarSacola, estadoSacola, QUANTIDADE_MAXIMA } from '../../lib/sacola';

type Ordenacao = 'destaque' | 'menor' | 'maior' | 'nome';

const categoriaAtiva = ref<CategoriaId | 'todas'>('todas');
const termo = ref('');
const ordenacao = ref<Ordenacao>('destaque');
const quantidades = reactive<Record<string, number>>({});
const adicionadoRecente = ref<string | null>(null);

onMounted(() => {
  inicializarSacola();
});

const termoNormalizado = computed(() =>
  termo.value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, ''),
);

const resultados = computed(() => {
  const texto = termoNormalizado.value;
  const filtrados = produtos.filter((p) => {
    if (categoriaAtiva.value !== 'todas' && p.categoria !== categoriaAtiva.value) return false;
    if (!texto) return true;
    const alvo = `${p.nome} ${p.marca} ${p.descricao}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
    return alvo.includes(texto);
  });
  const copia = [...filtrados];
  switch (ordenacao.value) {
    case 'menor':
      return copia.sort((a, b) => a.precoCentavos - b.precoCentavos);
    case 'maior':
      return copia.sort((a, b) => b.precoCentavos - a.precoCentavos);
    case 'nome':
      return copia.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    default:
      return copia.sort((a, b) => Number(b.destaque ?? false) - Number(a.destaque ?? false));
  }
});

const contagemPorCategoria = computed(() => {
  const mapa: Record<string, number> = { todas: produtos.length };
  for (const c of categorias) mapa[c.id] = produtos.filter((p) => p.categoria === c.id).length;
  return mapa;
});

function quantidadeDe(id: string) {
  return quantidades[id] ?? 1;
}

function ajustar(id: string, delta: number) {
  const atual = quantidadeDe(id);
  quantidades[id] = Math.min(Math.max(atual + delta, 1), QUANTIDADE_MAXIMA);
}

function definir(id: string, valor: string) {
  const n = Number(valor);
  if (!Number.isFinite(n)) return;
  quantidades[id] = Math.min(Math.max(Math.trunc(n), 1), QUANTIDADE_MAXIMA);
}

function adicionar(id: string) {
  adicionarItem(id, quantidadeDe(id));
  adicionadoRecente.value = id;
  setTimeout(() => {
    if (adicionadoRecente.value === id) adicionadoRecente.value = null;
  }, 1800);
}

function limparFiltros() {
  categoriaAtiva.value = 'todas';
  termo.value = '';
}

function nomeCategoria(id: CategoriaId) {
  return categorias.find((c) => c.id === id)?.nome ?? id;
}

function abrirSacola() {
  estadoSacola.aberta = true;
}
</script>

<template>
  <div>
    <div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div role="group" aria-label="Filtrar por categoria" class="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
        <button
          type="button"
          class="shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
          :class="categoriaAtiva === 'todas' ? 'border-primaria bg-primaria text-primaria-texto' : 'border-borda hover:border-primaria'"
          :aria-pressed="categoriaAtiva === 'todas'"
          @click="categoriaAtiva = 'todas'"
        >
          Todos ({{ contagemPorCategoria.todas }})
        </button>
        <button
          v-for="cat in categorias"
          :key="cat.id"
          type="button"
          class="shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors"
          :class="categoriaAtiva === cat.id ? 'border-primaria bg-primaria text-primaria-texto' : 'border-borda hover:border-primaria'"
          :aria-pressed="categoriaAtiva === cat.id"
          @click="categoriaAtiva = cat.id"
        >
          {{ cat.nome }} ({{ contagemPorCategoria[cat.id] }})
        </button>
      </div>

      <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div class="relative">
          <label for="busca-produtos" class="sr-only">Pesquisar produtos</label>
          <Search :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-texto-suave" aria-hidden="true" />
          <input
            id="busca-produtos"
            v-model="termo"
            type="search"
            class="campo py-2.5 pl-11 pr-4"
            placeholder="Buscar ração, brinquedo, marca…"
            autocomplete="off"
          />
        </div>
        <div>
          <label for="ordenacao-produtos" class="sr-only">Ordenar produtos</label>
          <select id="ordenacao-produtos" v-model="ordenacao" class="campo py-2.5 pr-10">
            <option value="destaque">Destaques</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome (A–Z)</option>
          </select>
        </div>
      </div>
    </div>

    <p class="mt-6 text-sm text-texto-suave" aria-live="polite">
      {{ resultados.length }} {{ resultados.length === 1 ? 'produto encontrado' : 'produtos encontrados' }}
      <span v-if="categoriaAtiva !== 'todas'"> em {{ nomeCategoria(categoriaAtiva) }}</span>
    </p>

    <div
      v-if="resultados.length === 0"
      class="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-borda px-6 py-14 text-center"
    >
      <p class="font-display text-2xl">Nenhum produto encontrado</p>
      <p class="max-w-md text-texto-suave">Tente outro termo ou remova os filtros para ver todo o catálogo.</p>
      <button type="button" class="botao-secundario" @click="limparFiltros">
        <X :size="16" aria-hidden="true" /> Limpar filtros
      </button>
    </div>

    <ul v-else class="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
      <li v-for="produto in resultados" :key="produto.id" class="flex flex-col">
        <div class="relative overflow-hidden rounded-[1.75rem] bg-fundo-alt">
          <img
            :src="produto.imagem"
            :alt="produto.imagemAlt"
            width="600"
            height="600"
            loading="lazy"
            decoding="async"
            class="aspect-square w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
          <span v-if="produto.destaque" class="absolute left-4 top-4 rounded-full bg-superficie px-3 py-1 text-xs font-semibold text-texto">
            Destaque
          </span>
        </div>

        <div class="flex flex-1 flex-col gap-3 pt-5">
          <div class="flex items-center justify-between gap-3 text-sm">
            <span class="font-semibold text-destaque">{{ nomeCategoria(produto.categoria) }}</span>
            <span class="text-texto-suave">{{ produto.marca }}</span>
          </div>
          <h3 class="text-xl leading-snug">{{ produto.nome }}</h3>
          <p class="text-texto-suave">{{ produto.descricao }}</p>
          <p class="mt-auto font-display text-2xl">{{ formatarBRL(produto.precoCentavos) }}</p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <div class="inline-flex items-center rounded-full border border-borda">
              <button
                type="button"
                class="inline-flex h-10 w-10 items-center justify-center rounded-full hover:text-primaria disabled:opacity-40"
                :disabled="quantidadeDe(produto.id) <= 1"
                :aria-label="`Diminuir quantidade de ${produto.nome}`"
                @click="ajustar(produto.id, -1)"
              >
                <Minus :size="16" aria-hidden="true" />
              </button>
              <label class="sr-only" :for="`qtd-produto-${produto.id}`">Quantidade de {{ produto.nome }}</label>
              <input
                :id="`qtd-produto-${produto.id}`"
                type="number"
                inputmode="numeric"
                min="1"
                :max="QUANTIDADE_MAXIMA"
                :value="quantidadeDe(produto.id)"
                class="h-10 w-12 bg-transparent text-center font-semibold focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                @change="definir(produto.id, ($event.target as HTMLInputElement).value)"
              />
              <button
                type="button"
                class="inline-flex h-10 w-10 items-center justify-center rounded-full hover:text-primaria disabled:opacity-40"
                :disabled="quantidadeDe(produto.id) >= QUANTIDADE_MAXIMA"
                :aria-label="`Aumentar quantidade de ${produto.nome}`"
                @click="ajustar(produto.id, 1)"
              >
                <Plus :size="16" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              class="botao-primario flex-1 px-5 py-2.5 text-sm sm:flex-none"
              @click="adicionar(produto.id)"
            >
              <Check v-if="adicionadoRecente === produto.id" :size="16" aria-hidden="true" />
              <ShoppingBag v-else :size="16" aria-hidden="true" />
              {{ adicionadoRecente === produto.id ? 'Adicionado' : 'Adicionar à sacola' }}
            </button>
          </div>
          <button
            v-if="adicionadoRecente === produto.id"
            type="button"
            class="self-start text-sm font-semibold text-primaria underline underline-offset-4"
            @click="abrirSacola"
          >
            Ver sacola
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

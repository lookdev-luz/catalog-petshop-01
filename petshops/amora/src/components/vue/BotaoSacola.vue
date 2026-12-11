<script setup lang="ts">
import { onMounted } from 'vue';
import { ShoppingBag } from 'lucide-vue-next';
import { estadoSacola, inicializarSacola, totalItens } from '../../lib/sacola';

onMounted(() => {
  inicializarSacola();
});

function abrir() {
  estadoSacola.aberta = true;
}
</script>

<template>
  <button
    type="button"
    class="relative inline-flex h-11 items-center gap-2 rounded-full border border-borda px-4 text-sm font-semibold text-texto transition-colors hover:border-primaria hover:text-primaria"
    aria-haspopup="dialog"
    :aria-expanded="estadoSacola.aberta"
    :aria-label="`Abrir sacola, ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`"
    @click="abrir"
  >
    <ShoppingBag :size="18" aria-hidden="true" />
    <span class="hidden sm:inline">Sacola</span>
    <span
      v-if="totalItens > 0"
      class="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primaria px-1 text-xs font-bold text-primaria-texto"
      aria-hidden="true"
    >{{ totalItens }}</span>
  </button>
</template>

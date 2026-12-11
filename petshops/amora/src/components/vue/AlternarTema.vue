<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Sun, Moon } from 'lucide-vue-next';
import { aplicarTema, temaAtual, type Tema } from '../../lib/tema';

const tema = ref<Tema>('claro');

onMounted(() => {
  tema.value = temaAtual();
});

function alternar() {
  tema.value = tema.value === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(tema.value);
}
</script>

<template>
  <button
    type="button"
    class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-borda text-texto transition-colors hover:border-primaria hover:text-primaria"
    :aria-label="tema === 'escuro' ? 'Ativar tema claro' : 'Ativar tema escuro'"
    :title="tema === 'escuro' ? 'Tema claro' : 'Tema escuro'"
    @click="alternar"
  >
    <Sun v-if="tema === 'escuro'" :size="20" aria-hidden="true" />
    <Moon v-else :size="20" aria-hidden="true" />
  </button>
</template>

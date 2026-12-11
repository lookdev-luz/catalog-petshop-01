<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue';
import { Menu, X } from 'lucide-vue-next';
import { navegacao } from '../../data/negocio';

const aberto = ref(false);

function fechar() {
  aberto.value = false;
}

function aoTeclar(evento: KeyboardEvent) {
  if (evento.key === 'Escape') fechar();
}

watch(aberto, (valor) => {
  document.body.style.overflow = valor ? 'hidden' : '';
  if (valor) document.addEventListener('keydown', aoTeclar);
  else document.removeEventListener('keydown', aoTeclar);
});

onBeforeUnmount(() => {
  document.body.style.overflow = '';
  document.removeEventListener('keydown', aoTeclar);
});
</script>

<template>
  <div class="lg:hidden">
    <button
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-borda text-texto"
      :aria-expanded="aberto"
      aria-controls="menu-mobile"
      aria-label="Abrir menu"
      @click="aberto = !aberto"
    >
      <X v-if="aberto" :size="20" aria-hidden="true" />
      <Menu v-else :size="20" aria-hidden="true" />
    </button>

    <div
      v-show="aberto"
      id="menu-mobile"
      class="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto bg-fundo px-6 pb-10 pt-6"
    >
      <nav aria-label="Menu principal mobile">
        <ul class="flex flex-col divide-y divide-borda">
          <li v-for="item in navegacao" :key="item.href">
            <a
              :href="item.href"
              class="block py-4 font-display text-2xl text-texto hover:text-primaria"
              @click="fechar"
            >{{ item.rotulo }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

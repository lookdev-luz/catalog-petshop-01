<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue';
import { X, Minus, Plus, Trash2, MessageCircle, Copy, Check, ShoppingBag } from 'lucide-vue-next';
import {
  estadoSacola,
  inicializarSacola,
  linhasSacola,
  totalCentavos,
  totalItens,
  definirQuantidade,
  removerItem,
  esvaziarSacola,
  QUANTIDADE_MAXIMA,
} from '../../lib/sacola';
import { formatarBRL } from '../../lib/dinheiro';
import { montarResumoSacola, linkWhatsApp } from '../../lib/mensagens';
import { copiarTexto } from '../../lib/copiar';
import { negocio } from '../../data/negocio';

const painel = ref<HTMLElement | null>(null);
const tituloPainel = ref<HTMLElement | null>(null);
const mensagemCopia = ref('');
const copiado = ref(false);
const mostrarPrevia = ref(false);
const montado = ref(false);

const temWhatsApp = computed(() => negocio.whatsapp.length > 0);
const resumo = computed(() => montarResumoSacola(linhasSacola.value, totalCentavos.value));
const linkEnvio = computed(() => (temWhatsApp.value ? linkWhatsApp(negocio.whatsapp, resumo.value) : ''));

function fechar() {
  estadoSacola.aberta = false;
}

function aoTeclar(evento: KeyboardEvent) {
  if (!estadoSacola.aberta) return;
  if (evento.key === 'Escape') {
    fechar();
    return;
  }
  if (evento.key === 'Tab' && painel.value) {
    const focaveis = Array.from(
      painel.value.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, textarea, select'),
    );
    if (focaveis.length === 0) return;
    const primeiro = focaveis[0]!;
    const ultimo = focaveis[focaveis.length - 1]!;
    if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }
}

watch(
  () => estadoSacola.aberta,
  async (aberta) => {
    document.body.style.overflow = aberta ? 'hidden' : '';
    if (aberta) {
      mensagemCopia.value = '';
      await nextTick();
      tituloPainel.value?.focus();
    }
  },
);

function aoAlterarQuantidade(id: string, valor: string) {
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return;
  definirQuantidade(id, numero);
}

async function copiarResumo() {
  const ok = await copiarTexto(resumo.value);
  copiado.value = ok;
  mensagemCopia.value = ok
    ? 'Mensagem copiada. Cole no seu aplicativo de conversa.'
    : 'Não foi possível copiar automaticamente. Selecione o texto da prévia e copie manualmente.';
  if (ok) setTimeout(() => (copiado.value = false), 2500);
}

function limparSacola() {
  if (window.confirm('Remover todos os produtos da sacola?')) {
    esvaziarSacola();
  }
}

onMounted(() => {
  inicializarSacola();
  document.addEventListener('keydown', aoTeclar);
  // O Teleport só existe no navegador; renderizar após a montagem evita divergência de hidratação.
  montado.value = true;
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', aoTeclar);
  document.body.style.overflow = '';
});

const maximo = QUANTIDADE_MAXIMA;
</script>

<template>
  <Teleport v-if="montado" to="body">
    <div v-if="estadoSacola.aberta" class="fixed inset-0 z-50">
      <div class="absolute inset-0 bg-texto/40" aria-hidden="true" @click="fechar" />
      <aside
        ref="painel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-sacola"
        class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-superficie shadow-2xl"
      >
        <header class="flex items-center justify-between border-b border-borda px-6 py-5">
          <div>
            <h2 id="titulo-sacola" ref="tituloPainel" tabindex="-1" class="text-2xl outline-none">
              Sua sacola
            </h2>
            <p class="text-sm text-texto-suave">
              {{ totalItens }} {{ totalItens === 1 ? 'item' : 'itens' }}
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-borda hover:border-primaria"
            aria-label="Fechar sacola"
            @click="fechar"
          >
            <X :size="20" aria-hidden="true" />
          </button>
        </header>

        <div class="flex-1 overflow-y-auto px-6 py-4">
          <div v-if="linhasSacola.length === 0" class="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
            <ShoppingBag :size="40" class="text-destaque" aria-hidden="true" />
            <p class="font-display text-xl">Sua sacola está vazia</p>
            <p class="max-w-xs text-texto-suave">Escolha produtos na vitrine e eles aparecerão aqui, com o total calculado automaticamente.</p>
            <a href="#produtos" class="botao-secundario mt-2" @click="fechar">Ver produtos</a>
          </div>

          <ul v-else class="divide-y divide-borda">
            <li v-for="linha in linhasSacola" :key="linha.id" class="flex gap-4 py-5">
              <img :src="linha.produto.imagem" alt="" width="72" height="72" class="h-18 w-18 shrink-0 rounded-xl bg-fundo-alt object-cover" />
              <div class="flex min-w-0 flex-1 flex-col gap-2">
                <div class="flex items-start justify-between gap-3">
                  <p class="font-semibold leading-snug">{{ linha.produto.nome }}</p>
                  <button
                    type="button"
                    class="shrink-0 rounded-full p-2 text-texto-suave hover:text-primaria"
                    :aria-label="`Remover ${linha.produto.nome} da sacola`"
                    @click="removerItem(linha.id)"
                  >
                    <Trash2 :size="18" aria-hidden="true" />
                  </button>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div class="inline-flex items-center rounded-full border border-borda">
                    <button
                      type="button"
                      class="inline-flex h-9 w-9 items-center justify-center rounded-full hover:text-primaria disabled:opacity-40"
                      :disabled="linha.quantidade <= 1"
                      :aria-label="`Diminuir quantidade de ${linha.produto.nome}`"
                      @click="definirQuantidade(linha.id, linha.quantidade - 1)"
                    >
                      <Minus :size="16" aria-hidden="true" />
                    </button>
                    <label class="sr-only" :for="`qtd-${linha.id}`">Quantidade de {{ linha.produto.nome }}</label>
                    <input
                      :id="`qtd-${linha.id}`"
                      type="number"
                      inputmode="numeric"
                      min="1"
                      :max="maximo"
                      :value="linha.quantidade"
                      class="h-9 w-12 bg-transparent text-center font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      @change="aoAlterarQuantidade(linha.id, ($event.target as HTMLInputElement).value)"
                    />
                    <button
                      type="button"
                      class="inline-flex h-9 w-9 items-center justify-center rounded-full hover:text-primaria disabled:opacity-40"
                      :disabled="linha.quantidade >= maximo"
                      :aria-label="`Aumentar quantidade de ${linha.produto.nome}`"
                      @click="definirQuantidade(linha.id, linha.quantidade + 1)"
                    >
                      <Plus :size="16" aria-hidden="true" />
                    </button>
                  </div>
                  <p class="font-semibold">{{ formatarBRL(linha.subtotalCentavos) }}</p>
                </div>
              </div>
            </li>
          </ul>

          <div v-if="linhasSacola.length > 0" class="mt-6 space-y-4">
            <button
              type="button"
              class="text-sm font-semibold text-texto-suave underline underline-offset-4 hover:text-primaria"
              @click="limparSacola"
            >
              Esvaziar sacola
            </button>

            <div>
              <button
                type="button"
                class="text-sm font-semibold text-primaria underline underline-offset-4"
                :aria-expanded="mostrarPrevia"
                aria-controls="previa-resumo"
                @click="mostrarPrevia = !mostrarPrevia"
              >
                {{ mostrarPrevia ? 'Ocultar' : 'Visualizar' }} mensagem de resumo
              </button>
              <pre
                v-if="mostrarPrevia"
                id="previa-resumo"
                class="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl bg-fundo-alt p-4 text-sm leading-relaxed"
              >{{ resumo }}</pre>
            </div>
          </div>
        </div>

        <footer v-if="linhasSacola.length > 0" class="space-y-4 border-t border-borda px-6 py-5">
          <div class="flex items-baseline justify-between">
            <span class="text-texto-suave">Total estimado</span>
            <span class="font-display text-3xl">{{ formatarBRL(totalCentavos) }}</span>
          </div>
          <p class="text-xs leading-relaxed text-texto-suave">{{ negocio.avisoDemonstracao }}</p>

          <a
            v-if="temWhatsApp"
            :href="linkEnvio"
            target="_blank"
            rel="noopener noreferrer"
            class="botao-primario w-full"
          >
            <MessageCircle :size="18" aria-hidden="true" />
            Enviar resumo pelo WhatsApp
          </a>
          <button v-else type="button" class="botao-primario w-full" @click="copiarResumo">
            <Check v-if="copiado" :size="18" aria-hidden="true" />
            <Copy v-else :size="18" aria-hidden="true" />
            {{ copiado ? 'Mensagem copiada' : 'Copiar mensagem de resumo' }}
          </button>
          <p v-if="!temWhatsApp" class="text-xs text-texto-suave">
            O WhatsApp da loja não está configurado nesta demonstração, então a mensagem pode ser apenas copiada.
          </p>
          <p v-if="mensagemCopia" role="status" class="text-sm text-destaque">{{ mensagemCopia }}</p>
        </footer>
      </aside>
    </div>
  </Teleport>
</template>

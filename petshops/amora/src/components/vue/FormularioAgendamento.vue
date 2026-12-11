<script setup lang="ts">
import { reactive, ref, computed, onMounted } from 'vue';
import { Copy, Check, MessageCircle, Send } from 'lucide-vue-next';
import { servicos, portes, periodos, especies } from '../../data/servicos';
import { negocio } from '../../data/negocio';
import {
  montarMensagemAgendamento,
  validarAgendamento,
  linkWhatsApp,
  type DadosAgendamento,
  type ErrosAgendamento,
} from '../../lib/mensagens';
import { copiarTexto } from '../../lib/copiar';
import { formatarBRL } from '../../lib/dinheiro';

const dados = reactive<DadosAgendamento>({
  tutor: '',
  animal: '',
  especie: '',
  porte: '',
  servicoId: '',
  data: '',
  periodo: '',
  telefone: '',
  observacoes: '',
});

const erros = reactive<ErrosAgendamento>({});
const tocados = reactive<Record<string, boolean>>({});
const dataMinima = ref('');
const mensagemGerada = ref('');
const enviadoParaRevisao = ref(false);
const statusCopia = ref('');
const copiado = ref(false);

const temWhatsApp = computed(() => negocio.whatsapp.length > 0);
const servicoSelecionado = computed(() => servicos.find((s) => s.id === dados.servicoId));

function hojeLocal(): string {
  const agora = new Date();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${agora.getFullYear()}-${mes}-${dia}`;
}

onMounted(() => {
  dataMinima.value = hojeLocal();
});

function revalidar() {
  const novos = validarAgendamento(dados);
  for (const chave of Object.keys(erros) as (keyof DadosAgendamento)[]) {
    delete erros[chave];
  }
  Object.assign(erros, novos);
}

function marcarTocado(campo: string) {
  tocados[campo] = true;
  revalidar();
}

function erroVisivel(campo: keyof DadosAgendamento) {
  return (tocados[campo] || enviadoParaRevisao.value) && erros[campo] ? erros[campo] : '';
}

function enviar() {
  enviadoParaRevisao.value = true;
  revalidar();
  if (Object.keys(erros).length > 0) {
    const primeiro = document.querySelector<HTMLElement>('[aria-invalid="true"]');
    primeiro?.focus();
    return;
  }
  mensagemGerada.value = montarMensagemAgendamento(dados);
  statusCopia.value = '';
  copiado.value = false;
}

async function copiar() {
  const ok = await copiarTexto(mensagemGerada.value);
  copiado.value = ok;
  statusCopia.value = ok
    ? 'Mensagem copiada. Ela ainda precisa ser enviada para a loja.'
    : 'Não foi possível copiar automaticamente. Selecione o texto da prévia e copie manualmente.';
}

const linkEnvio = computed(() =>
  temWhatsApp.value ? linkWhatsApp(negocio.whatsapp, mensagemGerada.value) : '',
);

function limpar() {
  Object.assign(dados, {
    tutor: '', animal: '', especie: '', porte: '', servicoId: '', data: '', periodo: '', telefone: '', observacoes: '',
  });
  for (const chave of Object.keys(erros) as (keyof DadosAgendamento)[]) delete erros[chave];
  for (const chave of Object.keys(tocados)) delete tocados[chave];
  enviadoParaRevisao.value = false;
  mensagemGerada.value = '';
  statusCopia.value = '';
}

const classeErro = (campo: keyof DadosAgendamento) =>
  erroVisivel(campo) ? 'border-red-700 dark:border-red-400' : '';
</script>

<template>
  <div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
    <div class="space-y-6">
      <h2 class="text-4xl sm:text-5xl">Agende o banho e a tosa</h2>
      <p class="text-lg text-texto-suave">
        Envie os dados do seu pet e nós retornamos para confirmar um horário disponível.
        Este formulário é uma <strong class="font-semibold text-texto">solicitação</strong>: ele não reserva nem confirma o atendimento.
      </p>
      <ul class="space-y-3 text-texto-suave">
        <li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primaria" aria-hidden="true"></span>Os dados ficam apenas nesta página e não são salvos no navegador.</li>
        <li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primaria" aria-hidden="true"></span>Você revisa a mensagem antes de enviá-la.</li>
        <li class="flex gap-3"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primaria" aria-hidden="true"></span>Datas anteriores a hoje não podem ser escolhidas.</li>
      </ul>
      <p class="rounded-2xl bg-destaque-fundo p-5 text-sm text-texto">{{ negocio.avisoDemonstracao }}</p>
    </div>

    <div>
      <form class="grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="enviar">
        <div class="sm:col-span-1">
          <label class="mb-1.5 block text-sm font-semibold" for="ag-tutor">Nome do tutor</label>
          <input
            id="ag-tutor" v-model="dados.tutor" type="text" autocomplete="name" maxlength="80"
            class="campo" :class="classeErro('tutor')"
            :aria-invalid="!!erroVisivel('tutor')" aria-describedby="ag-tutor-erro"
            @blur="marcarTocado('tutor')"
          />
          <p id="ag-tutor-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('tutor') }}</p>
        </div>

        <div>
          <label class="mb-1.5 block text-sm font-semibold" for="ag-animal">Nome do animal</label>
          <input
            id="ag-animal" v-model="dados.animal" type="text" maxlength="60"
            class="campo" :class="classeErro('animal')"
            :aria-invalid="!!erroVisivel('animal')" aria-describedby="ag-animal-erro"
            @blur="marcarTocado('animal')"
          />
          <p id="ag-animal-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('animal') }}</p>
        </div>

        <div>
          <label class="mb-1.5 block text-sm font-semibold" for="ag-especie">Espécie</label>
          <select
            id="ag-especie" v-model="dados.especie" class="campo" :class="classeErro('especie')"
            :aria-invalid="!!erroVisivel('especie')" aria-describedby="ag-especie-erro"
            @change="marcarTocado('especie')"
          >
            <option value="" disabled>Escolha</option>
            <option v-for="e in especies" :key="e" :value="e">{{ e }}</option>
          </select>
          <p id="ag-especie-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('especie') }}</p>
        </div>

        <div>
          <label class="mb-1.5 block text-sm font-semibold" for="ag-porte">Porte</label>
          <select
            id="ag-porte" v-model="dados.porte" class="campo" :class="classeErro('porte')"
            :aria-invalid="!!erroVisivel('porte')" aria-describedby="ag-porte-erro"
            @change="marcarTocado('porte')"
          >
            <option value="" disabled>Escolha</option>
            <option v-for="p in portes" :key="p" :value="p">{{ p }}</option>
          </select>
          <p id="ag-porte-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('porte') }}</p>
        </div>

        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-semibold" for="ag-servico">Serviço desejado</label>
          <select
            id="ag-servico" v-model="dados.servicoId" class="campo" :class="classeErro('servicoId')"
            :aria-invalid="!!erroVisivel('servicoId')" aria-describedby="ag-servico-ajuda ag-servico-erro"
            @change="marcarTocado('servicoId')"
          >
            <option value="" disabled>Escolha um serviço</option>
            <option v-for="s in servicos" :key="s.id" :value="s.id">{{ s.nome }} — a partir de {{ formatarBRL(s.precoCentavos) }}</option>
          </select>
          <p id="ag-servico-ajuda" class="mt-1.5 text-sm text-texto-suave">
            <span v-if="servicoSelecionado">{{ servicoSelecionado.descricao }} (valor demonstrativo)</span>
            <span v-else>Valores demonstrativos, sujeitos à avaliação do pet.</span>
          </p>
          <p id="ag-servico-erro" class="mt-1 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('servicoId') }}</p>
        </div>

        <div>
          <label class="mb-1.5 block text-sm font-semibold" for="ag-data">Data de preferência</label>
          <input
            id="ag-data" v-model="dados.data" type="date" :min="dataMinima" class="campo" :class="classeErro('data')"
            :aria-invalid="!!erroVisivel('data')" aria-describedby="ag-data-erro"
            @change="marcarTocado('data')"
          />
          <p id="ag-data-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('data') }}</p>
        </div>

        <div>
          <label class="mb-1.5 block text-sm font-semibold" for="ag-periodo">Período de preferência</label>
          <select
            id="ag-periodo" v-model="dados.periodo" class="campo" :class="classeErro('periodo')"
            :aria-invalid="!!erroVisivel('periodo')" aria-describedby="ag-periodo-erro"
            @change="marcarTocado('periodo')"
          >
            <option value="" disabled>Escolha</option>
            <option v-for="p in periodos" :key="p" :value="p">{{ p }}</option>
          </select>
          <p id="ag-periodo-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('periodo') }}</p>
        </div>

        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-semibold" for="ag-telefone">Telefone com DDD</label>
          <input
            id="ag-telefone" v-model="dados.telefone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"
            placeholder="(11) 90000-0000" class="campo" :class="classeErro('telefone')"
            :aria-invalid="!!erroVisivel('telefone')" aria-describedby="ag-telefone-erro"
            @blur="marcarTocado('telefone')"
          />
          <p id="ag-telefone-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('telefone') }}</p>
        </div>

        <div class="sm:col-span-2">
          <label class="mb-1.5 block text-sm font-semibold" for="ag-observacoes">Observações <span class="font-normal text-texto-suave">(opcional)</span></label>
          <textarea
            id="ag-observacoes" v-model="dados.observacoes" rows="4" maxlength="500"
            class="campo resize-y" :class="classeErro('observacoes')"
            placeholder="Comportamento, alergias, pelagem embaraçada, medicamentos…"
            :aria-invalid="!!erroVisivel('observacoes')" aria-describedby="ag-observacoes-erro"
            @blur="marcarTocado('observacoes')"
          ></textarea>
          <p id="ag-observacoes-erro" class="mt-1.5 text-sm text-red-700 dark:text-red-400" aria-live="polite">{{ erroVisivel('observacoes') }}</p>
        </div>

        <div class="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
          <button type="submit" class="botao-primario">
            <Send :size="18" aria-hidden="true" /> Gerar mensagem de solicitação
          </button>
          <button type="button" class="text-sm font-semibold text-texto-suave underline underline-offset-4 hover:text-primaria" @click="limpar">
            Limpar formulário
          </button>
        </div>
      </form>

      <section v-if="mensagemGerada" class="mt-10 space-y-4 rounded-3xl border border-borda bg-superficie p-6" aria-labelledby="titulo-previa">
        <h3 id="titulo-previa" class="text-2xl">Revise a sua solicitação</h3>
        <pre class="max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-fundo-alt p-4 text-sm leading-relaxed">{{ mensagemGerada }}</pre>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a v-if="temWhatsApp" :href="linkEnvio" target="_blank" rel="noopener noreferrer" class="botao-primario">
            <MessageCircle :size="18" aria-hidden="true" /> Enviar pelo WhatsApp
          </a>
          <button type="button" class="botao-secundario" @click="copiar">
            <Check v-if="copiado" :size="18" aria-hidden="true" />
            <Copy v-else :size="18" aria-hidden="true" />
            {{ copiado ? 'Mensagem copiada' : 'Copiar mensagem' }}
          </button>
        </div>
        <p v-if="!temWhatsApp" class="text-sm text-texto-suave">
          O WhatsApp da loja não está configurado nesta demonstração. Copie a mensagem para usar em outro canal.
        </p>
        <p v-if="statusCopia" role="status" class="text-sm text-destaque">{{ statusCopia }}</p>
      </section>
    </div>
  </div>
</template>

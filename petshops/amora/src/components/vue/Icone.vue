<script setup lang="ts">
import { computed } from 'vue';
import {
  Leaf, ShieldCheck, Sparkles, HeartHandshake, Clock, MapPin, Phone, Mail, Star,
  Scissors, Bath, Droplets, Dog, Cat, Package, Truck, CalendarDays, Instagram,
} from 'lucide-vue-next';

// Mapa explícito para que o build inclua apenas os ícones usados.
const mapa = {
  Leaf, ShieldCheck, Sparkles, HeartHandshake, Clock, MapPin, Phone, Mail, Star,
  Scissors, Bath, Droplets, Dog, Cat, Package, Truck, CalendarDays, Instagram,
};

export type NomeIcone = keyof typeof mapa;

const props = withDefaults(defineProps<{ nome: NomeIcone; tamanho?: number }>(), { tamanho: 24 });
const componente = computed(() => mapa[props.nome]);
</script>

<template>
  <component :is="componente" :size="tamanho" aria-hidden="true" />
</template>

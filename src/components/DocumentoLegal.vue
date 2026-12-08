<script lang="ts" setup>
// Página de texto legal (termos de uso, política de privacidade): título, versão e seções.
import type { SecaoLegal } from '@/utils/termos'

defineProps<{
  titulo: string
  versao: string
  atualizadoEm: string
  introducao: string
  secoes: SecaoLegal[]
}>()
</script>

<template>
  <LayoutPanel>
    <v-container class="documento-legal py-8" style="max-width: 860px">
      <h1 class="text-h4 font-weight-bold mb-2">{{ titulo }}</h1>
      <p class="text-medium-emphasis mb-6">Versão {{ versao }} · atualizado em {{ atualizadoEm }}</p>
      <p class="mb-6">{{ introducao }}</p>
      <section v-for="(secao, i) in secoes" :key="secao.titulo" class="mb-6">
        <h2 class="text-h6 font-weight-bold mb-2">{{ i + 1 }}. {{ secao.titulo }}</h2>
        <p v-for="p in secao.paragrafos || []" :key="p" class="mb-2">{{ p }}</p>
        <ul v-if="secao.itens" class="pl-6">
          <li v-for="item in secao.itens" :key="item" class="mb-1">{{ item }}</li>
        </ul>
      </section>
      <p class="text-medium-emphasis">
        Veja também: <router-link to="/termos">Termos de uso</router-link> ·
        <router-link to="/privacidade">Política de privacidade</router-link>
      </p>
    </v-container>
  </LayoutPanel>
</template>

<style scoped>
.documento-legal ul { list-style: disc; }
</style>

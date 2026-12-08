<script lang="ts" setup>
// LGPD: janela obrigatória para quem está logado e ainda não aceitou a versão atual dos
// termos de uso e da política de privacidade. Sem o aceite não dá para usar o Painel
// (e a navegação não é gravada). O que é registrado fica explicado nos termos, não aqui.
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/stores/auth'
import { showMessage } from '@/utils/toastify'

const authStore = useAuth()
const route = useRoute()
const aceito = ref(false)
const enviando = ref(false)

// As páginas dos próprios termos ficam livres para leitura.
const paginaDosTermos = computed(() => ['/termos', '/privacidade'].some(p => route.path.startsWith(p)))
const aberta = computed(() => authStore.isLogged && !authStore.termosAceitos && !paginaDosTermos.value)

async function continuar () {
  enviando.value = true
  try {
    await authStore.aceitarTermos()
    aceito.value = false
  } catch {
    showMessage('Não foi possível registrar o aceite. Tente de novo.', 'error', 4000, 'top-right', 'light', false)
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <v-dialog :model-value="aberta" max-width="520" persistent>
    <v-card rounded="lg">
      <v-card-title class="text-h6 font-weight-bold pt-5 px-6">Termos de uso e privacidade</v-card-title>
      <v-card-text class="px-6">
        <p class="mb-3">Para continuar usando o Painel, leia e aceite os termos.</p>
        <p class="mb-2">
          <a href="/termos" rel="noopener" target="_blank">Termos de uso</a> ·
          <a href="/privacidade" rel="noopener" target="_blank">Política de privacidade</a>
        </p>
        <v-checkbox v-model="aceito" color="primary" hide-details label="Li e aceito" />
      </v-card-text>
      <v-card-actions class="px-6 pb-5">
        <v-spacer />
        <v-btn :disabled="enviando" variant="text" @click="authStore.logout()">Sair</v-btn>
        <v-btn color="primary" :disabled="!aceito" :loading="enviando" variant="flat" @click="continuar">Continuar</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

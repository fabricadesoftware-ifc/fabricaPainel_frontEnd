// Utilities
import { createPinia } from 'pinia'
import { openReplayPinia } from '@/plugins/openreplayPinia'

const pinia = createPinia()
// estado dos stores nas gravações do OpenReplay (sem token/senha)
pinia.use(openReplayPinia)

export default pinia

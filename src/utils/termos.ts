// Versão dos termos de uso e da política de privacidade. Tem que ser a mesma de
// TERMOS_VERSAO no backend: ao mudar o texto, suba as duas e todos aceitam de novo.
export const TERMOS_VERSAO = '2026-12'
export const TERMOS_ATUALIZADO_EM = '08/12/2026'
// Contato para dúvidas e pedidos sobre dados pessoais (LGPD).
export const CONTATO_PRIVACIDADE = 'fabricadesoftware.araquari@ifc.edu.br'

// Seção de um texto legal (DocumentoLegal.vue).
export interface SecaoLegal {
  titulo: string
  paragrafos?: string[]
  itens?: string[]
}

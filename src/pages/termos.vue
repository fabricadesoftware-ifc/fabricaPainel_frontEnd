<script lang="ts" setup>
import { CONTATO_PRIVACIDADE, TERMOS_ATUALIZADO_EM, TERMOS_VERSAO, type SecaoLegal } from '@/utils/termos'

const secoes: SecaoLegal[] = [
  {
    titulo: 'Sobre o Painel',
    paragrafos: [
      'O Painel de Integração é o sistema do Instituto Federal Catarinense (IFC) Campus Araquari para organizar as edições, os trabalhos, as equipes, as avaliações e os certificados do Painel de Integração.',
      'O sistema é desenvolvido e mantido pela Fábrica de Software, programa de pesquisa e extensão do IFC Campus Araquari.',
    ],
  },
  {
    titulo: 'Aceite',
    paragrafos: [
      'Para usar as áreas que exigem login, você precisa ler e aceitar estes Termos de uso e a Política de privacidade. O aceite fica registrado com a data e a versão do texto.',
      'Quando o texto mudar de forma relevante, pediremos um novo aceite no próximo acesso.',
    ],
  },
  {
    titulo: 'Sua conta',
    itens: [
      'A conta é pessoal: não compartilhe sua senha.',
      'Mantenha seus dados de cadastro corretos (nome, e-mail, matrícula e turma), porque eles aparecem nos trabalhos e nos certificados.',
      'Avise a equipe se perceber uso indevido da sua conta.',
    ],
  },
  {
    titulo: 'Uso adequado',
    itens: [
      'Use o sistema só para as atividades do Painel de Integração.',
      'Não envie conteúdo ofensivo, ilegal ou que viole direitos de outras pessoas, nem arquivos maliciosos.',
      'Não tente acessar dados de outras pessoas, burlar permissões ou atrapalhar o funcionamento do sistema.',
      'O descumprimento pode levar à suspensão da conta e às medidas previstas nas normas do IFC.',
    ],
  },
  {
    titulo: 'Registro de uso e da navegação',
    paragrafos: [
      'Para medir o uso e encontrar erros, o sistema registra estatísticas de acesso (páginas visitadas, erros) e, para usuários logados, a navegação dentro do sistema (cliques, telas e chamadas ao servidor).',
      'Nesse registro são ocultados os campos de formulário, senhas, tokens, e-mails e o seu nome no topo da tela; nas chamadas ao servidor, também nome, e-mail, CPF, telefone e matrícula. Outras informações exibidas na tela (como nomes de equipes e de trabalhos) podem aparecer. Só a equipe da Fábrica de Software acessa as gravações, que são apagadas automaticamente em até 2 dias.',
      'Com sua autorização na hora, a equipe de suporte pode ver sua tela ao vivo para ajudar; você pode recusar.',
      'Os detalhes estão na Política de privacidade.',
    ],
  },
  {
    titulo: 'Disponibilidade',
    paragrafos: [
      'Buscamos manter o sistema no ar e os dados seguros, mas podem ocorrer interrupções para manutenção ou por falhas. Guarde cópia dos arquivos importantes que você enviar.',
    ],
  },
  {
    titulo: 'Contato',
    paragrafos: [`Dúvidas sobre estes termos: ${CONTATO_PRIVACIDADE}.`],
  },
]
</script>

<template>
  <DocumentoLegal
    :atualizado-em="TERMOS_ATUALIZADO_EM"
    introducao="Estes termos explicam as regras para usar o Painel de Integração."
    :secoes="secoes"
    titulo="Termos de uso"
    :versao="TERMOS_VERSAO"
  />
</template>

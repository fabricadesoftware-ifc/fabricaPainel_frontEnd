<script lang="ts" setup>
import { CONTATO_PRIVACIDADE, TERMOS_ATUALIZADO_EM, TERMOS_VERSAO, type SecaoLegal } from '@/utils/termos'

const secoes: SecaoLegal[] = [
  {
    titulo: 'Quem cuida dos seus dados',
    paragrafos: [
      'O controlador dos dados é o Instituto Federal Catarinense (IFC) Campus Araquari. O sistema é desenvolvido e operado pela Fábrica de Software, programa de pesquisa e extensão do campus.',
      'O tratamento segue a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).',
    ],
  },
  {
    titulo: 'Quais dados coletamos',
    itens: [
      'Cadastro: nome, e-mail, matrícula, tipo de usuário (aluno, professor, servidor), turma e áreas de interesse.',
      'Atividades no Painel: equipes, trabalhos, propostas, orientações, avaliações, notas e certificados.',
      'Acesso: data e hora de login e registros técnicos do servidor (como endereço IP), para segurança.',
      'Uso e navegação: estatísticas de acesso e, para usuários logados, o registro da navegação descrito abaixo.',
    ],
  },
  {
    titulo: 'Para que usamos',
    itens: [
      'Organizar as edições do Painel de Integração: inscrições, trabalhos, equipes, orientação e avaliação.',
      'Emitir e validar certificados (o código do certificado pode ser conferido publicamente).',
      'Manter o sistema seguro, corrigir erros e melhorar o uso.',
    ],
  },
  {
    titulo: 'Registro de uso e da navegação',
    paragrafos: [
      'Estatísticas de acesso (Matomo): páginas visitadas, tempo de uso e erros, para entender como o sistema é usado.',
      'Registro da navegação (OpenReplay), só de usuários logados que aceitaram estes termos: cliques, telas e chamadas ao servidor, para reproduzir e corrigir erros. Antes do envio são ocultados os campos de formulário, senhas, tokens, e-mails e o seu nome no topo da tela; nas chamadas ao servidor, também nome, e-mail, CPF, telefone e matrícula. Outras informações exibidas na tela (como nomes de equipes e de trabalhos) podem aparecer. Só a equipe da Fábrica de Software acessa as gravações, que são apagadas automaticamente em até 2 dias.',
      'Suporte ao vivo: a equipe só vê sua tela ou controla o navegador se você autorizar na hora, e você pode recusar.',
      'As duas ferramentas ficam em servidores do próprio IFC, não em serviços de terceiros.',
    ],
  },
  {
    titulo: 'Base legal',
    paragrafos: [
      'Tratamos os dados para executar as atividades de ensino, pesquisa e extensão do IFC (LGPD, art. 7º, III, e art. 23) e com base no seu aceite destes termos e desta política, registrado no sistema.',
    ],
  },
  {
    titulo: 'Com quem compartilhamos',
    paragrafos: [
      'Os dados não são vendidos nem cedidos para fins comerciais. Têm acesso a equipe da Fábrica de Software e as pessoas do IFC envolvidas no Painel (coordenação, orientadores e avaliadores), cada uma só ao que precisa para sua função.',
    ],
  },
  {
    titulo: 'Por quanto tempo guardamos',
    itens: [
      'Dados de cadastro e das atividades: enquanto forem necessários para o Painel e para a validação dos certificados, ou pelo prazo exigido pelas normas do IFC.',
      'Gravações da navegação: até 2 dias.',
    ],
  },
  {
    titulo: 'Seus direitos',
    paragrafos: [
      'Você pode pedir a confirmação e o acesso aos seus dados, a correção de dados errados, a eliminação ou anonimização quando cabível, e informações sobre o compartilhamento (LGPD, art. 18).',
      `Para isso, ou para qualquer dúvida sobre seus dados, fale com: ${CONTATO_PRIVACIDADE}.`,
    ],
  },
  {
    titulo: 'Segurança',
    paragrafos: [
      'Usamos conexão segura (HTTPS), senhas armazenadas de forma criptografada, controle de acesso por perfil e cópias de segurança.',
    ],
  },
]
</script>

<template>
  <DocumentoLegal
    :atualizado-em="TERMOS_ATUALIZADO_EM"
    introducao="Esta política explica quais dados pessoais o Painel de Integração coleta, para quê e quais são os seus direitos."
    :secoes="secoes"
    titulo="Política de privacidade"
    :versao="TERMOS_VERSAO"
  />
</template>

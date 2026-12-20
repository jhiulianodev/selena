/*
  CONFIGURAÇÃO DA CONFIRMAÇÃO DE PRESENÇA
  ---------------------------------------
  As respostas vão para uma PLANILHA DO GOOGLE (sem Supabase).
  Siga o passo a passo do README.md e cole abaixo o link do
  "App da Web" que o Google gerar (termina em /exec).
  Enquanto estiver vazio, o formulário funciona em modo de teste
  (mostra a confirmação, mas não salva).
*/
window.CONVITE_CONFIG = {
  planilhaUrl: "https://script.google.com/macros/s/AKfycbwk0OiPu5Be1JeaT0BX_2VcBjMY8cE24BxRN_B7n4gtkPdZcxzN8wdKnUvoJzbuEGmN/exec",

  // Data e hora da festa (horário de Brasília)
  dataFesta: "2027-02-13T19:00:00-03:00",
  maxPessoas: 10
};

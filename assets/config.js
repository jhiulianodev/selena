/*
  CONFIGURAÇÃO DA CONFIRMAÇÃO DE PRESENÇA
  ---------------------------------------
  Quando o Supabase estiver pronto, preencha os dois campos abaixo
  (Supabase > Project Settings > API):
    - supabaseUrl: a "Project URL"  (ex.: https://xxxx.supabase.co)
    - supabaseKey: a chave pública "anon" / "publishable"
  Enquanto estiverem vazios, o formulário funciona em modo de teste
  (mostra a confirmação, mas não salva em lugar nenhum).
  O SQL da tabela está no README.md.
*/
window.CONVITE_CONFIG = {
  supabaseUrl: "",
  supabaseKey: "",
  tabela: "confirmacoes",

  // Data e hora da festa (horário de Brasília)
  dataFesta: "2027-02-13T19:00:00-03:00",
  maxPessoas: 10
};

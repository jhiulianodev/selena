/**
 * Confirmação de presença — 15 anos da Selena
 * Cole este código em: Planilha do Google > Extensões > Apps Script
 * Depois: Implantar > Nova implantação > App da Web
 *   - Executar como: Eu
 *   - Quem pode acessar: Qualquer pessoa
 * Copie o link que termina em /exec e cole em assets/config.js (planilhaUrl).
 */
const ABA = 'Confirmações';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(ABA) || ss.insertSheet(ABA);
    if (sh.getLastRow() === 0) {
      sh.appendRow(['Data/hora', 'Nome', 'Vai?', 'Pessoas', 'WhatsApp', 'Recado']);
      sh.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#f4c6d6');
      sh.setFrozenRows(1);
    }
    const d = JSON.parse(e.postData.contents || '{}');
    const limpa = (v, max) => {
      let s = String(v == null ? '' : v).trim().slice(0, max);
      if (/^[=+\-@]/.test(s)) s = "'" + s; // evita fórmulas
      return s;
    };
    const vai = d.vai === true || d.vai === 'true';
    let pessoas = parseInt(d.pessoas, 10);
    if (!vai) pessoas = 0;
    if (isNaN(pessoas) || pessoas < 0 || pessoas > 10) pessoas = vai ? 1 : 0;
    const nome = limpa(d.nome, 80);
    if (nome.length < 3) throw new Error('nome inválido');
    sh.appendRow([new Date(), nome, vai ? 'Sim' : 'Não', pessoas, limpa(d.telefone, 20), limpa(d.recado, 300)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, erro: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// Teste rápido: abra o link /exec no navegador — deve aparecer "Convite da Selena: OK"
function doGet() {
  return ContentService.createTextOutput('Convite da Selena: OK');
}

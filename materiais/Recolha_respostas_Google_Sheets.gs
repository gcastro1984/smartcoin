/**
 * SmartCoin · Questionário — recolha de respostas numa Google Sheet
 * 1. Crie uma Google Sheet nova. Menu Extensões → Apps Script.
 * 2. Apague o conteúdo do editor e cole este código. Guarde.
 * 3. Implementar → Nova implementação → tipo "Aplicação Web".
 *    Executar como: Eu · Quem tem acesso: Qualquer pessoa. Implementar e autorizar.
 * 4. Copie o URL da Aplicação Web (termina em /exec) e cole-o no ficheiro
 *    docs/questionario.html, na linha: <meta name="sc-endpoint" content="">
 * Cada questionário concluído acrescenta uma linha à folha "Respostas".
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName('Respostas') || ss.insertSheet('Respostas');
    let headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    if (!headers.length) {
      headers = ['recebido_em', ...Object.keys(data)];
      sh.appendRow(headers);
    }
    const row = headers.map(h => h === 'recebido_em' ? new Date() : (data[h] ?? ''));
    sh.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

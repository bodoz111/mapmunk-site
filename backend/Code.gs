/** @OnlyCurrentDoc */
// Mapmunk sign-ups. The page at mapmunk.com sends each address here; it lands as a new row in this spreadsheet.

const SHEET = 'Sign-ups';
const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doPost(e) {
  try {
    const d = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (d.website) return reply({ ok: true });                        // only robots fill this field
    const email = String(d.email || '').trim().toLowerCase();
    if (email.length > 254 || !/^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email)) return reply({ ok: false, error: 'invalid' });
    const cache = CacheService.getScriptCache(), minute = 'm' + Math.floor(Date.now() / 60000), seen = Number(cache.get(minute) || 0);
    if (seen >= 60) return reply({ ok: false, error: 'busy' });       // at most 60 a minute, whoever sends them
    cache.put(minute, String(seen + 1), 120);
    const lang = /^[a-z]{2}$/.test(d.lang) ? d.lang : '';
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActive(), sheet = book.getSheetByName(SHEET) || book.insertSheet(SHEET);
      if (sheet.getLastRow() === 0) { sheet.appendRow(['When (UTC)', 'Email', 'Language', 'Consent']); sheet.setFrozenRows(1); }
      const rows = sheet.getLastRow() - 1;
      const known = rows > 0 && sheet.getRange(2, 2, rows, 1).createTextFinder(email).matchEntireCell(true).findNext();
      if (!known) sheet.appendRow([new Date().toISOString(), email, lang, 'mapmunk.com form, v1']);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: 'busy' });
  }
}

function doGet() {
  return reply({ ok: true, service: 'Mapmunk sign-ups' });
}

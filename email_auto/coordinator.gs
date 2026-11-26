/**
 * COORDINATOR — lives inside the Google Sheet.
 * (Sheet owner: Extensions -> Apps Script -> paste this file -> run setup() once)
 *
 * Its only job: the moment rows are pasted, validate them, skip duplicates,
 * mark them "queued" and assign each lead to a sender account (round-robin).
 * Sending is done by sender.gs running in each sender Gmail account.
 */

const LEADS_TAB = 'Leads';
const CONFIG_TAB = 'Config';
const SENDERS_TAB = 'Senders';

const LEAD_HEADERS = [
  'Business Name', 'Owner Name', 'Email', 'Context', 'Reference',
  'Status', 'Inbox', 'Sent At', 'Last Sent', 'FUs', 'ThreadId', 'Log'
];

const CONFIG_DEFAULTS = [
  ['window_start', '09:30', 'Sending window start (sheet timezone - File > Settings)'],
  ['window_end', '18:30', 'Sending window end'],
  ['send_days', 'mon,tue,wed,thu,fri', 'Days emails go out'],
  ['followup_days', '3,7', 'Days after the FIRST email each follow-up goes out'],
  ['groq_model', 'llama-3.3-70b-versatile', 'Groq model used to write the emails'],
  ['test_mode', 'TRUE', 'TRUE = emails saved to Drafts instead of sending. Flip to FALSE to go live.'],
  ['business_name', 'Aelius', 'Your agency name'],
  ['sender_name', 'Ansh', 'Fallback signature if a sender has no Name in the Senders tab'],
  ['services', '1) AI automation: custom AI systems, workflow automation, AI chatbots/agents and lead-gen systems for businesses.\n2) AI marketing production: AI-assisted product/brand photoshoots and UGC-style video commercials (Higgsfield-style content) at a fraction of a real shoot\'s cost and time.', 'What you sell - the AI combines this with each row\'s Context'],
  ['calendar_link', '', 'Optional Calendly/Cal.com link. Blank = CTA asks for a reply instead'],
  ['unsubscribe_line', 'P.S. if this isn\'t relevant, just reply "stop" and I won\'t email again.', 'Added to the bottom of first emails'],
];

/** Run this ONCE after pasting the file. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureTabs_(ss);
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sweep').forSpreadsheet(ss).onChange().create();
  ScriptApp.newTrigger('sweep').timeBased().everyHours(1).create(); // safety net
  sweep();
  Logger.log('Coordinator installed. Now fill the Senders tab (one row per sender Gmail) and check the Config tab.');
}

/** Adds a menu so you can queue manually from the sheet. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Email Engine')
    .addItem('Queue new rows now', 'sweep')
    .addToUi();
}

/** Scans the Leads tab: any row with an email and a blank Status gets queued + assigned. */
function sweep() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(LEADS_TAB);
    if (!sh || sh.getLastRow() < 2) return;
    const data = sh.getDataRange().getValues();
    const col = colMap_(data[0]);
    if (col.email == null || col.status == null) return;
    const senders = readSenders_(ss);

    // every email already known (any row with a status)
    const seen = {};
    for (let i = 1; i < data.length; i++) {
      const em = norm_(data[i][col.email]);
      if (em && String(data[i][col.status] || '').trim()) seen[em] = true;
    }

    let rr = countAssigned_(data, col); // round-robin continues where it left off
    for (let i = 1; i < data.length; i++) {
      const em = norm_(data[i][col.email]);
      const st = String(data[i][col.status] || '').trim();
      if (!em || st) continue;

      if (!validEmail_(em)) {
        writeRow_(sh, col, i, { status: 'error', log: 'invalid email address' });
      } else if (seen[em]) {
        writeRow_(sh, col, i, { status: 'skipped', log: 'duplicate - this lead is already in the sheet' });
      } else if (!senders.length) {
        writeRow_(sh, col, i, { log: 'waiting: fill the Senders tab first' });
        continue; // no status -> will be picked up once senders exist
      } else {
        seen[em] = true;
        const s = senders[rr % senders.length];
        rr++;
        writeRow_(sh, col, i, { status: 'queued', inbox: s.email, log: 'queued ' + stamp_(ss) });
      }
    }
  } finally {
    lock.releaseLock();
  }
}

// ---------------------------------------------------------------- helpers

function ensureTabs_(ss) {
  // Leads tab: reuse the first tab if none is named Leads yet
  let leads = ss.getSheetByName(LEADS_TAB);
  if (!leads) {
    leads = ss.getSheets()[0];
    leads.setName(LEADS_TAB);
  }
  // make sure every header exists (appends missing ones, keeps yours)
  const lastCol = Math.max(1, leads.getLastColumn());
  const header = leads.getRange(1, 1, 1, lastCol).getValues()[0];
  const have = header.map(h => normHeader_(h));
  let next = header.filter(String).length === 0 ? 1 : lastCol + 1;
  if (have.every(h => !h)) {
    leads.getRange(1, 1, 1, LEAD_HEADERS.length).setValues([LEAD_HEADERS]);
  } else {
    LEAD_HEADERS.forEach(h => {
      if (have.indexOf(normHeader_(h)) === -1) {
        leads.getRange(1, next, 1, 1).setValue(h);
        next++;
      }
    });
  }
  leads.setFrozenRows(1);

  if (!ss.getSheetByName(CONFIG_TAB)) {
    const cfg = ss.insertSheet(CONFIG_TAB);
    cfg.getRange(1, 1, 1, 3).setValues([['Setting', 'Value', 'What it does']]).setFontWeight('bold');
    cfg.getRange(2, 1, CONFIG_DEFAULTS.length, 3).setValues(CONFIG_DEFAULTS);
    cfg.setColumnWidths(1, 1, 140);
    cfg.setColumnWidths(2, 1, 420);
    cfg.setColumnWidths(3, 1, 420);
    cfg.setFrozenRows(1);
  }
  if (!ss.getSheetByName(SENDERS_TAB)) {
    const sn = ss.insertSheet(SENDERS_TAB);
    sn.getRange(1, 1, 1, 4).setValues([['Email', 'Name', 'Start Date', 'Daily Cap']]).setFontWeight('bold');
    sn.getRange(2, 1, 1, 4).setValues([['example.sender@gmail.com', 'Ansh', new Date(), 15]]);
    sn.setFrozenRows(1);
  }
}

function readSenders_(ss) {
  const sh = ss.getSheetByName(SENDERS_TAB);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues()
    .map(r => ({ email: norm_(r[0]), name: String(r[1] || '').trim() }))
    .filter(s => validEmail_(s.email) && s.email.indexOf('example.sender') === -1);
}

function countAssigned_(data, col) {
  if (col.inbox == null) return 0;
  let n = 0;
  for (let i = 1; i < data.length; i++) if (norm_(data[i][col.inbox])) n++;
  return n;
}

function writeRow_(sh, col, rowIdx, patch) {
  Object.keys(patch).forEach(key => {
    if (col[key] != null) sh.getRange(rowIdx + 1, col[key] + 1).setValue(patch[key]);
  });
}

function colMap_(headerRow) {
  const map = {};
  headerRow.forEach((h, i) => {
    const k = normHeader_(h);
    if (k === 'business name') map.business = i;
    if (k === 'owner name') map.owner = i;
    if (k === 'email') map.email = i;
    if (k === 'context') map.context = i;
    if (k === 'reference') map.reference = i;
    if (k === 'status') map.status = i;
    if (k === 'inbox') map.inbox = i;
    if (k === 'sent at') map.sentat = i;
    if (k === 'last sent') map.lastsent = i;
    if (k === 'fus') map.fus = i;
    if (k === 'threadid') map.threadid = i;
    if (k === 'log') map.log = i;
  });
  return map;
}

function normHeader_(h) {
  return String(h || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}
function norm_(v) { return String(v || '').trim().toLowerCase(); }
function validEmail_(em) { return /^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(em); }
function stamp_(ss) {
  return Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), 'MMM d HH:mm');
}

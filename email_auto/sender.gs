/**
 * SENDER — one copy of this script runs in EACH sender Gmail account.
 * (In that account: script.google.com -> New project -> paste this file)
 *
 * What it does, every 15 minutes:
 *  - checks its own sent threads: reply -> marks "replied" and stops that lead,
 *    "stop"/"unsubscribe" reply -> "unsubscribed", bounce -> "bounced"
 *  - inside business hours, sends at most ONE due email (initial or follow-up)
 *    with randomized pacing and a per-day cap that auto-ramps up (warm-up)
 *  - emails are written by Groq from the row's Context + Reference
 *
 * SETUP (per sender account):
 *  1. Fill in the two values below.
 *  2. Make sure this account has EDIT access to the sheet and is listed
 *     in the sheet's Senders tab.
 *  3. Run setup() once and authorize when asked.
 */

const SHEET_ID = 'PASTE_SHEET_ID_HERE';        // from the sheet's URL
const GROQ_API_KEY = 'PASTE_GROQ_KEY_HERE';    // free key from console.groq.com

// ---------------------------------------------------------------- setup

function setup() {
  if (SHEET_ID.indexOf('PASTE') === 0) throw new Error('Fill in SHEET_ID at the top of the file first.');
  if (GROQ_API_KEY.indexOf('PASTE') === 0) throw new Error('Fill in GROQ_API_KEY at the top of the file first.');
  const me = myEmail_();
  const ss = SpreadsheetApp.openById(SHEET_ID); // throws if no access
  const cfg = readConfig_(ss);
  const sender = senderFor_(ss, me);
  if (!sender) throw new Error('Add ' + me + ' to the Senders tab of the sheet first.');
  groqChat_(cfg, 'Reply with the single word: ok', null, false); // verifies the key
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(15).create();
  Logger.log('Sender installed for ' + me + '. First run happens within 15 minutes.' +
    (isTest_(cfg) ? ' TEST MODE is ON: emails will be saved to Drafts, not sent.' : ''));
}

// ---------------------------------------------------------------- main loop

function tick() {
  if (SHEET_ID.indexOf('PASTE') === 0 || GROQ_API_KEY.indexOf('PASTE') === 0) return;
  const me = myEmail_();
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const cfg = readConfig_(ss);
  const sh = ss.getSheetByName('Leads');
  if (!sh || sh.getLastRow() < 2) return;
  const tz = ss.getSpreadsheetTimeZone();
  const data = sh.getDataRange().getValues();
  const col = colMap_(data[0]);
  if (col.email == null || col.status == null || col.inbox == null) return;

  const mine = [];
  for (let i = 1; i < data.length; i++) {
    if (norm_(data[i][col.inbox]) === me) mine.push({ i: i, r: data[i] });
  }
  if (!mine.length) return;

  checkThreads_(sh, col, mine, me, tz);   // replies/bounces run even outside the window

  const test = isTest_(cfg);
  if (!test) {
    if (!inWindow_(cfg, tz)) return;
    const sender = senderFor_(ss, me);
    const cap = todayCap_(sender);
    const sentToday = countSentToday_(mine, col, tz);
    if (sentToday >= cap) return;
    // spread the remaining quota over the ticks left in today's window
    if (Math.random() > sendProbability_(cfg, tz, cap - sentToday)) return;
  }

  const job = nextJob_(mine, col, cfg, test);
  if (!job) return;
  if (!test) Utilities.sleep(Math.floor(Math.random() * 45000)); // extra jitter

  try {
    if (job.kind === 'initial') sendInitial_(sh, col, job.lead, cfg, ss, me, test, tz);
    else sendFollowup_(sh, col, job.lead, job.step, cfg, ss, me, tz);
  } catch (err) {
    failRow_(sh, col, job.lead, String(err && err.message || err), tz, ss);
  }
}

// ---------------------------------------------------------------- replies & bounces

function checkThreads_(sh, col, mine, me, tz) {
  const active = mine.filter(x => {
    const st = norm_(x.r[col.status]);
    return (st === 'reachedout' || st === 'followup_1' || st === 'followup_2') &&
           col.threadid != null && String(x.r[col.threadid] || '').trim();
  }).slice(0, 60); // bound the work per tick

  active.forEach(x => {
    let thread;
    try { thread = GmailApp.getThreadById(threadIdOf_(x.r[col.threadid])); }
    catch (e) { return; }
    if (!thread) return;
    const msgs = thread.getMessages();
    const expected = 1 + (Number(x.r[col.fus]) || 0); // messages WE sent
    if (msgs.length <= expected) return;

    for (let m = expected; m < msgs.length; m++) {
      const msg = msgs[m];
      const from = String(msg.getFrom() || '').toLowerCase();
      if (from.indexOf(me) !== -1) continue; // our own manual reply
      if (from.indexOf('mailer-daemon') !== -1 || from.indexOf('postmaster') !== -1) {
        writeLead_(sh, col, x, { status: 'bounced', log: 'bounced ' + stamp_(tz) });
        return;
      }
      if (isAutoReply_(msg)) continue; // out-of-office etc: ignore, keep sequence
      const text = String(msg.getPlainBody() || '').trim().toLowerCase();
      const firstWord = (text.split(/\s+/)[0] || '').replace(/[.,!]+$/, '');
      const unsub = (firstWord === 'stop' && text.length < 60) ||
        ['unsubscribe', 'remove me', "don't email", 'do not email'].some(w => text.slice(0, 300).indexOf(w) !== -1);
      writeLead_(sh, col, x, unsub
        ? { status: 'unsubscribed', log: 'asked to stop ' + stamp_(tz) }
        : { status: 'replied', log: 'REPLIED ' + stamp_(tz) + ' - answer from your ' + me.split('@')[0] + ' inbox' });
      return;
    }
  });
}

function isAutoReply_(msg) {
  try {
    const auto = String(msg.getHeader('Auto-Submitted') || '').toLowerCase();
    if (auto && auto !== 'no') return true;
  } catch (e) { /* header not available */ }
  const s = String(msg.getSubject() || '').toLowerCase();
  return ['automatic reply', 'auto-reply', 'autoreply', 'out of office'].some(w => s.indexOf(w) !== -1);
}

// ---------------------------------------------------------------- picking work

function nextJob_(mine, col, cfg, test) {
  // initial sends first (oldest row wins)
  for (const x of mine) {
    if (norm_(x.r[col.status]) === 'queued') return { kind: 'initial', lead: x };
  }
  if (test) return null; // test mode only produces initial drafts
  // then due follow-ups
  const days = String(cfg.followup_days || '3,7').split(',').map(Number).filter(n => n > 0);
  let best = null;
  for (const x of mine) {
    const st = norm_(x.r[col.status]);
    const step = st === 'reachedout' ? 1 : (st === 'followup_1' ? 2 : 0);
    if (!step || step > days.length) continue;
    const sentAt = asDate_(x.r[col.sentat]);
    if (!sentAt) continue;
    const due = new Date(sentAt.getTime() + days[step - 1] * 86400000);
    if (due > new Date()) continue;
    if (!best || sentAt < best.sentAt) best = { kind: 'followup', lead: x, step: step, sentAt: sentAt };
  }
  return best;
}

// ---------------------------------------------------------------- sending

function sendInitial_(sh, col, x, cfg, ss, me, test, tz) {
  const lead = {
    business: String(x.r[col.business] || '').trim(),
    owner: String(x.r[col.owner] || '').trim(),
    email: norm_(x.r[col.email]),
    context: String(x.r[col.context] || '').trim(),
    reference: String(x.r[col.reference] || '').trim(),
  };
  const senderName = senderName_(ss, me, cfg);
  const draft = draftInitial_(cfg, lead, senderName);
  let body = draft.body;
  const unsub = String(cfg.unsubscribe_line || '').trim();
  if (unsub) body += '\n\n' + unsub;

  if (test) {
    GmailApp.createDraft(lead.email, draft.subject, body, { name: senderName });
    writeLead_(sh, col, x, { status: 'test_draft', log: 'TEST MODE: saved to Drafts (not sent) ' + stamp_(tz) });
    return;
  }
  const msg = GmailApp.createDraft(lead.email, draft.subject, body, { name: senderName }).send();
  const threadId = msg.getThread().getId();
  const now = mstamp_(tz);
  writeLead_(sh, col, x, {
    status: 'reachedout', sentat: now, lastsent: now, fus: 0,
    threadid: 't:' + threadId, // "t:" prefix keeps Sheets from mangling numeric-looking ids
    log: 'sent ' + stamp_(tz),
  });
}

function sendFollowup_(sh, col, x, step, cfg, ss, me, tz) {
  const threadId = threadIdOf_(x.r[col.threadid]);
  const thread = GmailApp.getThreadById(threadId);
  if (!thread) { writeLead_(sh, col, x, { status: 'error', log: 'thread not found for follow-up' }); return; }
  const firstBody = String(thread.getMessages()[0].getPlainBody() || '').slice(0, 1200);
  const lead = {
    business: String(x.r[col.business] || '').trim(),
    owner: String(x.r[col.owner] || '').trim(),
    context: String(x.r[col.context] || '').trim(),
    reference: String(x.r[col.reference] || '').trim(),
  };
  const senderName = senderName_(ss, me, cfg);
  const body = draftFollowup_(cfg, lead, step, firstBody, senderName);
  thread.replyAll(body, { name: senderName }); // replies to the lead inside the same thread
  writeLead_(sh, col, x, {
    status: 'followup_' + step, lastsent: mstamp_(tz), fus: step,
    log: 'follow-up ' + step + ' sent ' + stamp_(tz),
  });
}

function failRow_(sh, col, x, message, tz, ss) {
  const prev = String(x.r[col.log] || '');
  const m = prev.match(/failed x(\d+)/);
  const n = (m ? Number(m[1]) : 0) + 1;
  const patch = { log: 'failed x' + n + ' ' + stamp_(tz) + ': ' + message.slice(0, 90) };
  if (n >= 3) patch.status = 'error'; // give up after 3 tries
  writeLead_(sh, col, x, patch);
}

// ---------------------------------------------------------------- AI drafting (Groq)

function draftInitial_(cfg, lead, senderName) {
  const user =
    'Write the first cold email to this lead.\n\n' +
    'Business name: ' + (lead.business || 'unknown') + '\n' +
    'Owner/contact name: ' + (lead.owner || 'unknown - do NOT invent or use a name') + '\n' +
    'Context / instructions from my team: ' + (lead.context || '(none - pick the most fitting service and introduce it naturally)') + '\n' +
    'Reference link to include: ' + (lead.reference || '(none)') + '\n\n' +
    'Respond ONLY with JSON exactly like: {"subject": "...", "body": "..."}';
  const out = groqChat_(cfg, user, systemPrompt_(cfg, senderName), true);
  if (!out.subject || !out.body) throw new Error('AI draft came back incomplete');
  return { subject: String(out.subject).trim(), body: String(out.body).trim() };
}

function draftFollowup_(cfg, lead, step, firstBody, senderName) {
  const tone = step === 1
    ? 'a short friendly nudge; bring back the core value or the reference link from a slightly different angle'
    : 'a final graceful check-out; make it easy to say no and keep the door open';
  const user =
    'Write follow-up #' + step + ' in the SAME email thread (do not re-introduce yourself, no greeting needed).\n' +
    'It should be ' + tone + '. Maximum 50 words. Sign off with just "' + senderName + '".\n\n' +
    'Lead: ' + lead.business + (lead.owner ? ' (' + lead.owner + ')' : '') + '\n' +
    'Original context/instructions: ' + lead.context + '\n' +
    'Reference link: ' + (lead.reference || '(none)') + '\n' +
    'The first email we sent was:\n---\n' + firstBody + '\n---\n\n' +
    'Respond ONLY with JSON exactly like: {"body": "..."}';
  const out = groqChat_(cfg, user, systemPrompt_(cfg, senderName), true);
  if (!out.body) throw new Error('AI follow-up came back incomplete');
  return String(out.body).trim();
}

function systemPrompt_(cfg, senderName) {
  const cal = String(cfg.calendar_link || '').trim();
  const cta = cal
    ? 'End with ONE low-friction call to action inviting them to book: ' + cal
    : 'End with ONE low-friction question as the call to action (e.g. whether it is worth a quick call, or if they want the details).';
  return 'You write cold outreach emails for ' + (cfg.business_name || 'our agency') + '.\n' +
    'What we sell:\n' + (cfg.services || '') + '\n\n' +
    'Non-negotiable rules:\n' +
    '- FOLLOW the per-lead "Context / instructions": it says what is wrong with their business, which service to pitch, and how to angle it.\n' +
    '- 60 to 110 words. Plain text. Short sentences. Sound like a busy founder writing a quick personal note, not like marketing.\n' +
    '- The FIRST sentence must be specific to THEIR business. Banned openers: "Hope you are doing well", "I wanted to reach out", "My name is".\n' +
    '- If a reference link is given, weave it in naturally as a sample or proof. Just the link, never the word "attached".\n' +
    '- No buzzwords, no emojis, no exclamation marks, no placeholders like [Name].\n' +
    '- ' + cta + '\n' +
    '- Sign off with just "' + senderName + '".\n' +
    '- Subject: 2-5 words, specific and curiosity-driving, lowercase or sentence case, never salesy.';
}

function groqChat_(cfg, userText, systemText, wantJson) {
  const messages = [];
  if (systemText) messages.push({ role: 'system', content: systemText });
  messages.push({ role: 'user', content: userText });
  const payload = {
    model: String(cfg.groq_model || 'llama-3.3-70b-versatile'),
    messages: messages,
    temperature: 0.7,
    max_tokens: 700,
  };
  if (wantJson) payload.response_format = { type: 'json_object' };
  const res = UrlFetchApp.fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + GROQ_API_KEY },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) {
    throw new Error('Groq API error ' + res.getResponseCode() + ': ' + res.getContentText().slice(0, 140));
  }
  const content = JSON.parse(res.getContentText()).choices[0].message.content;
  if (!wantJson) return content;
  try { return JSON.parse(content); }
  catch (e) {
    const m = String(content).match(/\{[\s\S]*\}/);
    if (m) return JSON.parse(m[0]);
    throw new Error('AI did not return valid JSON');
  }
}

// ---------------------------------------------------------------- pacing & caps

function inWindow_(cfg, tz) {
  const now = new Date();
  const day = Utilities.formatDate(now, tz, 'EEE').toLowerCase().slice(0, 3);
  const days = String(cfg.send_days || 'mon,tue,wed,thu,fri').toLowerCase();
  if (days.indexOf(day) === -1) return false;
  const hm = Utilities.formatDate(now, tz, 'HH:mm');
  return hm >= String(cfg.window_start || '09:00') && hm <= String(cfg.window_end || '18:00');
}

/** Warm-up ramp: 5/day on day 1, linearly up to the sender's Daily Cap over ~3 weeks. */
function todayCap_(sender) {
  const target = Math.max(1, Number(sender.cap) || 15);
  const start = sender.start instanceof Date ? sender.start : asDate_(sender.start);
  if (!start) return Math.min(5, target);
  const daysActive = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
  return Math.min(target, 5 + Math.floor(daysActive * (target - 5) / 21));
}

function countSentToday_(mine, col, tz) {
  if (col.lastsent == null) return 0;
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  let n = 0;
  mine.forEach(x => {
    const d = asDate_(x.r[col.lastsent]);
    if (d && Utilities.formatDate(d, tz, 'yyyy-MM-dd') === today) n++;
  });
  return n;
}

/** Probability of sending on this tick so the day's remaining quota spreads across the window. */
function sendProbability_(cfg, tz, remaining) {
  const now = new Date();
  const hm = Utilities.formatDate(now, tz, 'HH:mm');
  const end = String(cfg.window_end || '18:00').split(':');
  const cur = hm.split(':');
  const minutesLeft = (Number(end[0]) * 60 + Number(end[1])) - (Number(cur[0]) * 60 + Number(cur[1]));
  const ticksLeft = Math.max(1, Math.floor(minutesLeft / 15));
  return Math.max(0, Math.min(1, remaining / ticksLeft));
}

// ---------------------------------------------------------------- sheet helpers

function writeLead_(sh, col, x, patch) {
  Object.keys(patch).forEach(key => {
    if (col[key] != null) {
      sh.getRange(x.i + 1, col[key] + 1).setValue(patch[key]);
      x.r[col[key]] = patch[key]; // keep this tick's in-memory view consistent
    }
  });
}

function readConfig_(ss) {
  const sh = ss.getSheetByName('Config');
  const cfg = {};
  if (sh && sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues().forEach(r => {
      const k = String(r[0] || '').trim();
      if (k) cfg[k] = r[1];
    });
  }
  return cfg;
}

function senderFor_(ss, me) {
  const sh = ss.getSheetByName('Senders');
  if (!sh || sh.getLastRow() < 2) return null;
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
  for (const r of rows) {
    if (norm_(r[0]) === me) return { email: me, name: String(r[1] || '').trim(), start: r[2], cap: r[3] };
  }
  return null;
}

function senderName_(ss, me, cfg) {
  const s = senderFor_(ss, me);
  return (s && s.name) || String(cfg.sender_name || '').trim() || me.split('@')[0];
}

function isTest_(cfg) {
  const v = cfg.test_mode;
  return v === true || String(v).trim().toLowerCase() === 'true';
}

function myEmail_() { return norm_(Session.getEffectiveUser().getEmail()); }

function asDate_(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  const s = String(v || '').trim();
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function colMap_(headerRow) {
  const map = {};
  headerRow.forEach((h, i) => {
    const k = String(h || '').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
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

function norm_(v) { return String(v || '').trim().toLowerCase(); }
/** Human-friendly stamp for the Log column (never parsed back). */
function stamp_(tz) { return Utilities.formatDate(new Date(), tz, 'MMM d HH:mm'); }
/** Machine stamp for Sent At / Last Sent - parses reliably whether Sheets stores it as text or a date. */
function mstamp_(tz) { return Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm'); }
function threadIdOf_(v) { return String(v || '').replace(/^t:/, '').trim(); }

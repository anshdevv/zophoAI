# Sheet-Powered Cold Email Engine (Google Apps Script + Groq)

Paste leads into a Google Sheet → emails get written by AI and sent automatically →
the sheet updates itself (`queued` → `reachedout` → `followup_1/2` → `replied`).
Runs 100% inside Google + Groq's free tier. **No VM, no server, $0.**

**Your only jobs:** paste rows, and answer the people who reply.

---

## How it works

- **The sheet is the whole system.** Leads tab = your CRM. Config tab = settings. Senders tab = your Gmail accounts.
- **`coordinator.gs`** lives inside the sheet. The moment you paste rows it validates them,
  skips duplicates, marks them `queued`, and assigns each lead to a sender account (round-robin).
- **`sender.gs`** runs in each sender Gmail account, every 15 minutes:
  - inside business hours it sends at most one due email per run (randomized pacing, daily cap with automatic warm-up ramp)
  - the email is written by Groq from that row's **Context** + **Reference**
  - follow-ups (day 3 and day 7) are sent as replies **in the same thread**
  - it watches its own threads: reply → `replied` (sequence stops instantly),
    "stop"/"unsubscribe" → `unsubscribed`, bounce → `bounced`

---

## Setup (one time, ~30 min)

### Step 1 — Sender Gmail accounts
Use **fresh/burner Gmail accounts, never your main one** (cold email breaks Gmail's bulk-mail
rules — accounts occasionally get suspended no matter how careful you are; that must never be
your main account). For each new account: add a profile photo + name, and use it like a human
for a few days (send a few normal emails, subscribe to a newsletter) before it starts sending.

Start with 1–2 accounts. Adding another later takes ~4 minutes (Step 6).

### Step 2 — Create the sheet
1. Create a new Google Sheet (any account can own it — a sender account is fine).
2. **File → Settings → set the timezone to your LEADS' timezone** (you want to land in *their* morning). Business hours are applied in this timezone.
3. Share the sheet (Editor) with: your main account (so you can paste leads) and every sender account.

### Step 3 — Install the coordinator
1. Open the sheet → **Extensions → Apps Script**.
2. Delete whatever is in the editor, paste the contents of `coordinator.gs`, save.
3. Pick `setup` in the function dropdown → **Run** → authorize when Google asks
   (Advanced → Continue if it warns the app is unverified — it's your own script).
4. Back in the sheet you'll now see three tabs: **Leads** (with all columns), **Config**, **Senders**.

### Step 4 — Fill Config + Senders
- **Senders tab**: one row per sender account — Email, Name (how emails are signed),
  Start Date (today), Daily Cap (15 is a good target; the warm-up ramp starts at 5/day automatically).
  Delete the example row.
- **Config tab**: check `business_name`, `sender_name`, `services` (what you sell — the AI reads this),
  `calendar_link` (optional), the sending window/days, and leave **`test_mode` = TRUE** for now.

### Step 5 — Groq key (free)
1. Go to `console.groq.com` → sign up → **API Keys** → create key. Copy it.
2. Free tier covers thousands of drafts/day — far more than you'll use.

### Step 6 — Install the sender script (repeat per sender account)
1. In a browser profile/window **logged in as the sender account**, go to `script.google.com` → **New project**.
2. Paste the contents of `sender.gs`, and fill the two values at the top:
   `SHEET_ID` (the long id from the sheet's URL) and `GROQ_API_KEY`.
3. Pick `setup` in the dropdown → **Run** → authorize.
4. Done — it ticks every 15 minutes from now on.

### Step 7 — Test safely (test mode)
1. With `test_mode` = TRUE, add a test row in Leads (use one of *your own* emails as the lead).
2. Within ~15 min: Status becomes `queued` then `test_draft`, and the email appears in the
   **Drafts folder** of the assigned sender account. Nothing is sent in test mode.
3. Read a few drafts. Not happy with the voice? Edit `services` in Config or the rules inside
   `systemPrompt_` in `sender.gs`, blank out the test rows' Status to re-queue them, and check again.

### Step 8 — Go live
1. Delete the test rows.
2. Set `test_mode` = FALSE in Config.
3. Paste real leads. That's it.

---

## The Leads tab

You fill (or paste) only these:

| Column | What goes in it |
|---|---|
| Business Name / Owner Name / Email | the lead |
| Context | what's wrong with their business, which service we're offering, how to angle the email — the AI follows this |
| Reference | a Loom / image / example link to include (optional but powerful) |

The scripts maintain the rest (you can hide these columns): **Status, Inbox, Sent At, Last Sent, FUs, ThreadId, Log**.

**Statuses:**

| Status | Meaning |
|---|---|
| `queued` | picked up, waiting for a sending slot |
| `reachedout` | first email sent |
| `followup_1` / `followup_2` | bump sent (day 3 / day 7 by default) |
| `replied` | **they answered — sequence stopped. Go reply from that inbox!** |
| `unsubscribed` | they said stop — never emailed again |
| `bounced` | address dead |
| `skipped` / `error` | duplicate / problem (see Log column) |
| `test_draft` | test mode output (in Drafts, not sent) |

**Manual controls:** type `hold` in Status *before* a lead is queued to keep it untouched;
overwrite any status with `stop` to kill that lead's sequence. To pause **everything**, set
`send_days` in Config to `off` (replies are still tracked).

---

## Capacity honesty (read once, believe it)

- Safe cold volume on a warmed free Gmail: **~15–25 emails/day per account** (the ramp starts you at 5).
- Follow-ups count! With 2 bumps, one lead ≈ up to 3 sends over a week. Sustained intake ≈ **cap ÷ 3 leads/day/account**.
- Paste as many rows as you like — 20 or 200. Extras just wait in `queued` and drip out at safe speed. Nothing is lost.
- Want more throughput? Add sender accounts (Step 6), or upgrade to Google Workspace on a
  lookalike domain later (1,500/day quota + real deliverability, **zero code changes** — same scripts).

**If a sender account gets suspended:** appeal (sometimes works), else create a fresh account,
replace its row in the Senders tab, install `sender.gs` in it (Step 6). Leads mid-sequence on the
dead account: filter Leads by that Inbox, blank out Status+Inbox on the ones you want re-queued —
the coordinator reassigns them (they'll get a fresh first email from the new account).

---

## Troubleshooting

- **Google emails you "Summary of failures"** — open that account's script.google.com → Executions to see the error. Most common: sheet not shared with the account, or sender missing from the Senders tab.
- **Nothing sends** — check: `test_mode` FALSE? inside window/days (sheet timezone!)? daily cap not reached? Senders tab filled (Log column says "waiting" if not)?
- **Drafts look generic** — your Context column is doing the heavy lifting; 2–3 specific sentences beat one vague one. Also try a bigger model in Config (`groq_model`).
- **Change the writing style** — Config `services` + the rules in `systemPrompt_` (in `sender.gs`, same place in every sender copy).
- **Better copy later** — Groq speaks the standard OpenAI API format; pointing the drafter at a stronger paid model when revenue comes is a ~3-line change in `groqChat_`.

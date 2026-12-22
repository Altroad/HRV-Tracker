# Baseline

An overnight recovery tracker for Apple Watch data exported with **Health Auto Export**. It tracks HRV, resting heart rate, respiratory rate and wrist temperature, plus training load, tags and ectopy. Each metric is judged against your own rolling baselines.

It runs entirely in the browser as an installable PWA, with no server and no account. Data lives on the device and, optionally, syncs to a JSON file per user in this repo.

**Live app:** https://altroad.github.io/HRV-Tracker/

---

## Version 2.0 (preview)

A redesigned interface runs alongside the classic app at **https://altroad.github.io/HRV-Tracker/v2/** (files in `v2/`). It has every feature of the classic version and reads and writes the same data, so both can be used interchangeably.

- **Light and dark themes**: the theme button cycles Auto (follows the phone), Light and Dark.
- **Pinned title bar**: the BASELINE wordmark and the theme, sync, about and menu buttons stay at the top, turning to frosted glass as the page scrolls under them; the greeting line scrolls away.
- **Tab bar** at the bottom: **Today**, **Data Analysis** and **Update** (replacing the Data Analysis button and the version link). Tapping the tab you're on scrolls back to the top; it steps aside for sheets, the tag picker and the keyboard.
- **Recovery ring** on the status card: today's grade (outer, tap to tune) and RHR zone (inner).
- Rounded cards, segmented controls, bottom-sheet menus and gentle animations (switched off when the phone's *Reduce Motion* is on).
- It can be added to the home screen separately, as **Baseline 2**.
- The capture window setting lives in the Tools menu (≡ → Capture Window, under Overnight Capture) rather than on the main page.

### Symptoms (v2)

A traffic-light pill under the status line, for illness rather than recovery. It uses the signs training barely moves: wrist temperature, breathing rate, and RHR only when no big day the day before explains it (HRV isn't used on its own — it dips with rest and with load).

| | When |
|---|---|
| 🟢 **Clear** | none of the signs raised |
| 🟠 **Watch** | one raised — temperature > +0.5°, breathing +1 or more, or RHR +5 or more — or temperature and breathing both edging up (> +0.3°, > +0.5) |
| 🔴 **Sick** | a **Sick** tag, two signs raised together, or the same sign three mornings running; the recovery grade is then held at **C** at best |

Tap it for today's values and what to do.

### Recovery grade (v2)

The status card's ring shows the day's grade: **A+ / A / A−** Prime, **B+ / B / B−** Ready, **C+ / C** Steady, **C−** Recover. It starts from HRV against what's usual for you after your recent load (the last 3 days' kcal weighted 60 / 30 / 10% towards yesterday, as HRV keeps drifting through a run of easy or hard days; compared with your last 30 days), RHR zone, sleep against your need (an unrecorded night counts as your average recorded night; naps, 30 min each, pay down the 3-night sleep debt) and penalties for raised RR or temperature, then applies load caps (morning after a big day ≤ B−; two days after ≤ C+, C after back-to-back, C− after three) and illness rules. The letter cut-offs are **calibrated per person** from their own scores (Prime ≈ their best 20% of mornings, Ready ≈ 45%, Steady ≈ 25%, Recover ≈ 10%; a standard scale until 60 mornings), so the grade means the same for everyone however their numbers run. **Primed:** after two easy days (each no more than 70% of your 42-day load), with RHR at or near baseline, sleep fine (within 30 min of your need, little debt), temperature and breathing normal and no Sick tag, the grade is at least **A−** however low the HRV, because HRV dips with rest and on such a morning that reads as freshness, not fatigue. **Tap the ring to tune it** — Fitness, Catch-up, Sleep need and HRV ↔ RHR — with a live 14-day strip, agreement with your feel ratings and a breakdown of why. **★ Save favourite** stores your current settings, and **Restore favourite** brings them back (for example after an accidental *Reset to defaults*, which keeps the favourite). The favourite syncs with the rest of your data.

**Fitness** is where your form is right now, as you judge it: **Light · Base · Good · Sweet spot · High · Over** (under-trained on the left; High is very fit but fatigue is building, Over is carrying fatigue). It sets the **big day** line, starting from your usual big day (8% above your median training day over the last year, so it follows your own numbers) and moving it for your form (Light/Over −15%, Base −8%, High +6%, Sweet spot +10%), and the catch-up (a step lighter in the Sweet spot, a step firmer at Light, High or Over). *Good* leaves the rules unchanged. "Why this grade" also shows your 42-day load (average kcal per day, like CTL), and a load ramp (the last 7 days more than 30% above it) costs a few points.

## The screen

| # | Panel | What it shows |
|---|---|---|
| 1 | **Baselines strip** | Current baselines: HRV · RHR · RR · TEMP · KCAL |
| 2 | **Top card** | Latest / 3D avg / 7D avg / Trend, with the zones underneath. It auto-rotates HRV → RHR → RR → Kcal → Temp every 5 s; tap to flip manually (auto-rotation stops for the session). |
| 3 | **Status** | A combined verdict from the latest night, with HRV · RHR · RR · Temp columns. Tap it for the reference sheet. |
| 4 | **Today panel** | The night's HRV · RHR · RR · TEMP, the sleep-stage strip and stats, and the readings used. Below a divider is the previous day's activity: kcal (tap to edit), Quick Add **+** and tags. |
| 5 | **Capture Window** | Auto or manual shift of the overnight windows (below). In v2 it's in the ≡ menu. |
| 6 | **Chart** | 14D / 60D trend of HRV, RHR, RR, Temp and Kcal |
| 7 | **Year at a Glance** | Heatmap: HRV, RHR, Kcal, Temp, Ect, Feel or Grade *(v2)* |
| 8 | **Data Analysis** | Every entry, with averages, sorting, note search and tag filters |

---

## Getting data in

### Automatic (recommended)
An iOS Shortcut uploads the morning's Health Auto Export JSON to the inbox, either `data/inbox-<user>.json` or a timestamped file in `data/inbox-<user>/`. When the app opens it:

1. reads the upload and clears it straight away, so an unanswered prompt can't leave it to re-import,
2. runs the Overnight Capture,
3. saves and syncs.

Each reading is dated from the data itself, not from when the app was opened.

### Manual
Copy the export and paste it via **≡ → Overnight Capture** (the classic app also has an **IMPORT** button). If that date already has a reading, you're asked to **REPLACE** or **KEEP** it. In v2, replacing keeps the day's tags, feel and note, and keeping changes nothing.

### Exports used
| Export | Required | Used for |
|---|---|---|
| HRV (yesterday + this morning) | ✓ | HRV capture |
| Sleep analysis | ✓ | Sleep stages, timeline, RR matching |
| Heart rate | | RHR |
| Respiratory rate | | RR |
| Sleeping wrist temperature | | Temp |
| Workouts | | Kcal (previous day) |

**Respiratory-rate history:** an upload containing respiratory rate and sleep analysis but **no HRV**, e.g. a few weeks exported in one go, only backfills RR for every night in it. HRV entries are left untouched.

---

## How each metric is measured

### HRV: Overnight Capture
1. **Deep sleep anchor.** Deep-sleep HRV readings are grouped into unbroken runs (Apple Watch samples about every 15 min; a gap over 20 min starts a new run). The middle 3 readings of the longest run form the anchor.
2. **Top-up to 7.** Remaining Deep readings are added first, then Core-sleep readings inside the capture window (11:30pm–2:00am by default).
3. **Trimmed mean.** The highest and lowest are dropped and the rest averaged. A night needs at least 3 readings.

Chips show the readings used: dark blue = deep, cyan = core, dark red = trimmed. Readings recorded back to back share one bordered block.

### Capture window
A late night pushes sleep later, so the Core top-up and RHR windows can shift by up to 1 hour.
- **Auto:** shifts by how much later than 11:30pm the first deep cycle began, rounded to 5 min.
- **Manual:** a 0–60 min slider.

The deep anchor always follows actual deep sleep.

### Resting heart rate (RHR)
The lowest stretch of heart rate lasting at least 9 minutes (gaps up to 7 min bridged), between midnight and 3:30am, shifted by the capture window.

### Respiratory rate (RR)
The plain average of every Apple Watch respiratory-rate sample taken during **Core, Deep or REM** sleep in the night's main sleep session. Awake, "In Bed" and daytime samples are excluded, and at least 5 samples are needed. This matches AutoSleep's nightly figure.

### Wrist temperature
Apple Watch's sleeping wrist temperature, taken from the export.

### Calories
An entry's kcal is the **previous day's** activity, the session that shaped that morning's numbers. If Strava and Garmin record the same ride, it's counted once (Strava preferred). Extra activity can be added with Quick Add **+** or **≡ → Log Reading**.

---

## Baselines & zones

| Metric | Baseline | Zones |
|---|---|---|
| **HRV** | Average of the last 12 months (all data until then) | High ≥ 110% · Good 95–110% · OK 80–95% · Low < 80% |
| **RHR** | Average of the last 90 logged nights | Excellent ≤ +1 · Good +2–4 · Elevated +5–7 · High ≥ +8 bpm |
| **RR** | Average of the 30 nights before each night (needs 7) | Low ≤ −1 *(informational)* · Normal −1 to +1 · Elevated +1–2 · High ≥ +2 breaths/min |
| **Temp** | Manual start, then the median of the last 14 nights after 7 | Low < −0.5° · Normal ±0.5° · High > +0.5° |
| **Kcal** | 42-day average | Low / Medium / High / Extreme relative to it |

Starting baselines for **Temp** and **RR** can be set in **≡ → Set Baselines**. A manual value applies until 7 nights have been logged after it, then the rolling baseline takes over.

A **low RR** isn't a warning. A lower sleeping rate usually means deeper, calmer sleep or improving fitness, and it's normal for a while after returning from altitude.

---

## Status & alarms

In v2 the status line explains the recovery grade in one voice with the ring: the rule that set it (Primed, a big-day or catch-up cap, illness) or the score's main reasons, then what to do — e.g. *"Ready — held at B− after yesterday's 3,067 kcal. Train as planned."* It adds a note for a raised temperature or breathing rate, or a low RR. (The classic app shows one of 16 **HRV zone × RHR zone** messages instead.) Four **warning signals** override it:

> HRV Low · RHR High · Temp > +0.5° · RR +1 or more

| Signals | Result |
|---|---|
| Temp + RR up while HRV and RHR hold | **Early illness signal** (amber) |
| Any 3 of the 4 | **Triple-system alarm** (red), naming the three |
| All 4 | **Quadruple-system alarm** (red) |

Tap the status card for the **Recovery Reference**: the grades on your own scale, what moves the score, the rules with your current numbers (big-day line, catch-up), the alarms and a compact zone table. (In the classic app it lists every HRV × RHR combination.)

---

## How you feel

A morning rating at the top of the Today panel, so subjective feel can be compared with the data:

| 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Wrecked | Flat | OK | Good | Great |

- **Blind mode:** until you rate a fresh result, the morning's numbers stay blurred (top card, status, Today figures and readings), so they can't influence the rating.
- After rating it collapses to a pill; tap it to change. Any day can also be rated from its tag picker.
- Shows as a FEEL pill on Analysis entries (filter and sort by it) and as the **Feel** heatmap mode.

## Tags & ectopy

Tap a tag pill (or **TAG**) to open the picker. Lit options are active; tap to toggle. Days without an HRV reading (e.g. travel days logged with only RHR or kcal) can be tagged too; the tags move onto the HRV reading if one is logged for that day later.
- **Training load** (one at a time): Rest, Active Recovery, <100TSS, 100-150TSS, 150-200TSS, 200-250TSS, 250TSS+, Race. *(v2; the classic app and days tagged before v2.4 use the wider 100-200 / 200-300 / 300+ brackets, which still show and filter.)*
- **Sick · Sauna · Cold**: independent toggles
- **Nap** *(v2)*: tap once per nap on the day you take it — it counts up 1 → 4, and a fifth tap resets to 0. Each nap counts as 30 minutes and pays down the 3-night sleep debt in the grade (last night's own sleep score is unchanged). Shows as a **NAP ×2** pill in Analysis, with its own filter.
- **Ectopy (PACs)**, one grade, logged on the morning entry for the previous day's ride:
  - **ECT X:** untested — the ride stayed below ~120 bpm, so nothing could provoke it
  - **ECT 0:** none
  - **ECT 1:** felt in 120–140 bpm transitions only
  - **ECT 2:** sustained HR excess at steady sub-LT1 power
  - **ECT 3:** session-breaking

  A logged ECT 0 (clean on a ride that would have shown it) and ECT X (too easy to tell) are both kept separate from a day that wasn't logged.

---

## Chart, heatmap & analysis

- **14D chart:** each night's HRV dot has an inner ring for **RR** (green normal, red elevated, grey while the baseline builds) and an outer ring for **temperature** zone. The bold line is the rolling average (green above baseline, red below), the dotted line is RHR, and the strip along the bottom is kcal. Tap a dot for that night's numbers.
- **60D chart:** a cleaner trend view without rings.
- **Year at a Glance:** HRV / RHR / Kcal / Temp / Ect / Feel / Grade *(v2)* heatmap.
- **Data Analysis:** every day with any data (including kcal-only days) showing HRV · RHR · RR · Temp · Kcal, period averages, sorting, note search and tag filters. Tap a blank value (—) to type it in, tap a filled one to delete just that, tap a note to edit it; swipe left to delete the day.

---

## Sync, backup & updates

- **GitHub sync** (set via the cloud button in v2, ⟳ in the classic app — a cloud with a tick means connected, a crossed-out cloud means not connected): each user's data is stored in `data/<user>.json`. The token is kept in the browser only.
- **Merging:** there's one reading per date. In v2, each device remembers what it last synced, so edits and deletions made on one reach the others; if the same entry was changed on two devices before they synced, the last one to sync wins. Entries deleted or replaced on a device are remembered, so a sync can't bring them back.
- **Offline** *(v2)*: changes are kept on the device, even if the app is closed, and are merged and uploaded next time it connects.
- **Saving:** saves run one at a time. Changes made during an upload go up together in one follow-up save, and a dropped connection gets one quiet retry. In v2 the cloud button shows each save (pulsing while saving, a green flash when saved, a red dot after a failed save until the next one succeeds) instead of a popup.
- **CSV backup:** **≡ → Export CSV** saves `Baseline_Backup.csv` with the columns `date, hrv, rhr, temp, note, tag, activities, ectopy, rr, kcal, feel, sleep, naps`. `activities` holds Sick/Sauna/Cold, `kcal` holds the previous day's items as `Name=kcal;Name=kcal`, and `sleep` holds the night as `total/deep/core/rem/awake/start-end` (minutes, then clock times). **Import CSV** restores it (adding only what's missing).
- **Updates:** in v2 the **Update** button on the right of the bottom bar shows the app version; tap it to check. When a newer version is ready it lights up with a dot and reads **Update** — tap to load it. (The classic app shows the version in its footer and an **UPDATE READY** button.)

---

## Files

| File | Purpose |
|---|---|
| `v2/index.html` | Version 2, the one being developed: HTML, CSS and JS in one file |
| `index.html` | The classic app, also one file (no longer changed) |
| `sw.js` | Service worker: network-first HTML, cached fonts, icons and Chart.js |
| `manifest.json` | PWA manifest |
| `fonts/` | Self-hosted fonts |
| `data/<user>.json` | Synced data per user |
| `data/inbox-<user>…` | Shortcut uploads waiting to be imported |

## Tech stack

- Vanilla HTML/CSS/JS: no framework, no build step
- Chart.js 4 (cdnjs) for the trend chart
- Health Auto Export (iOS) and an iOS Shortcut for data
- GitHub Pages for hosting; the GitHub Contents API for sync

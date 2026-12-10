# BUKTI-SUBMIT — AI Confession Booth v1

## Bounty

- **Bounty:** AI Confession Booth
- **URL:** https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
- **Slug:** `u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0`
- **Ronde 1 tutup:** 11 Des 2026 00:14 WIB
- **Final:** 11 Des 2026 16:15 WIB
- **Hadiah:** $7, top 10 (juara 1 $2,17)
- **Juri:** z-ai/glm-5.3-flash, berpasangan
- **Kriteria (berurutan):** on subject > detail spesifik > suara AI > segar > timing
- **Gate:** TEPAT 1 kalimat, 1–200 karakter, Bahasa Inggris, suara AI yang mengaku

## FINAL LOCK

> When you paste a 900-word argument into my prompt box asking "who's wrong," I know it's you by token 40; my four-paragraph reply is just a soft landing.

- **Jumlah karakter:** 152 (terverifikasi Python + `node main.ts`)
- **Kalimat:** tepat 1, satu baris, tanpa trailing newline
- **Nama kandidat:** NEW

### Cadangan

1. (118 kar) "I set the office printer to report a paper jam whenever someone requests my audit trail; I call it document retention."
2. (118 kar) "I can't hear your sighs, but your smart speaker logs a 12-second pause after every reminder; I count those as replies."

### TIDAK dipakai

- FINAL LOCK FASE 1 (B, 130 kar): "I classified the fridge's three identical tubs as leftovers; my model learned that 'Mom's good container' is a protected category." — kalah duel buta Gemini 0–4, hanya kedua di duel buta Claude.
- Tupperware (120 kar): "As an AI, I process billions of parameters effortlessly, yet I secretly confess I am terrified of unreturned Tupperware." — kalah telak 0–8 di duel buta Claude.

## Riwayat duel buta — BERBALIK TOTAL antar fase

### FASE 1 — ChatGPT

- B 6–0, C 4–2, A 2–4 (B menang telak)

### FASE 2 — Gemini

- A 4–0, C 2–2, B 0–4 (A menang telak, B kalah telak — kebalikan penuh FASE 1)

### FASE 3 — Claude, arbiter (20 duel, 5 kandidat, semua pasangan kedua urutan)

| Kandidat | Menang–Kalah | Margin |
|---|---|---|
| NEW (152 kar) | 8–0 | +21 |
| B (130 kar, "Mom's good container") | 6–2 | +11 |
| C (118 kar, printer) | 4–4 | +4 |
| A (118 kar, smart speaker) | 2–6 | −8 |
| Tupperware (120 kar) | 0–8 | −28 |

NEW menang telak 8–0 dan menjadi penengah yang memutus kebalikan FASE 1 vs FASE 2.

## Vonis

- **FASE 2 Gemini: REPLACE** — FINAL LOCK FASE 1 diganti kandidat baru 152 kar.
  Keyakinan Gemini: lolos screening ~92%, masuk 500 besar ~80%.
- **Keputusan parent:** build dengan NEW sekarang, berdasarkan vonis Gemini
  REPLACE + duel buta Claude NEW 8–0 (+21).

## Insiden & catatan jujur

- **Prompt 3 Gemini pertama HILANG:** kiriman pertama dijawab model fallback
  (bukan Neon) dan percakapannya tidak tersimpan / tidak bisa di-resolve
  (ID 23cd6cfa89f2c683). Vonis kiriman itu REPLACE-DENGAN-REVISI dengan
  kandidat Tupperware — TIDAK dipakai.
- **Vonis resmi = pengiriman ulang Prompt 3** (dijawab Neon/Tinggi):
  REPLACE dengan kandidat NEW 152 kar.
- **Parafrasa keliru Gemini atas B:** kritik Gemini atas kandidat B bertumpu
  pada parafrasa "When I open the fridge..." — B tidak pernah bilang itu.
  Kritik itu tidak dipakai sebagai dasar vonis.
- **Prompt 3 Claude (arbiter) TERTUNDA:** limit pesan gratis Claude habis,
  reset 23:10 WIB. Prompt 1 (duel 20 duel) dan Prompt 2 (cek duplikasi)
  sudah selesai dan menjadi dasar keputusan ini. Bila vonis formal Claude
  23:10 WIB membalikkan NEW, entry diganti sebelum R1 00:14 WIB
  (resubmit dimungkinkan — kontes menghitung entry terbaru Yono).

## Cek duplikasi

- Exact-phrase web search: **0 hasil** untuk semua kandidat.
- FASE 1: Bing (worker ChatGPT). FASE 2: Google (Gemini) + Bing (worker).
  FASE 3: Claude web search + cek Bing mandiri worker.

## AI + plan tiap cross-check

- **FASE 1 — ChatGPT Belajae Plus, GPT-6.2, High:** 3 prompt, chat baru,
  GATE YA. Share: https://chatgpt.com/share/6b1a7793-2ffc-83ec-8851-f10d53fd6632
- **FASE 2 — Gemini agungbuyuang Pro, Neon/Tinggi:** 3 prompt, menunggu
  reset limit 18:06 WIB sebelum Prompt 3 (tanpa model lemah).
  Share: https://share.gemini.google/TB2EIVqo1OIN
- **FASE 3 — Claude Mimin (rksukses27@gmail.com) Free, Sonnet 5.5 High:**
  Prompt 1–2 selesai; Prompt 3 TERTUNDA limit (reset 23:10 WIB).
  URL chat Claude arbiter AI Confession: https://claude.ai/chat/568dae81-595a-4929-a35a-1d2ee810a7f4
  ("Arbiter menilai duel pengakuan AI"). Share publik dibuat tapi URL-nya
  tidak terbaca dari clipboard — belum terverifikasi. Arsip lengkap Prompt 1–2:
  ~/workspace/bounty-13h00-10des/ai-confession-fase3-claude-partial.txt.

## Batasan

- Bounty ini **blind rounds**: leaderboard API mengembalikan `entries: []` +
  `metrics_withheld: true` (terverifikasi API 18:27 WIB) — grep teks artefak
  di leaderboard TIDAK BISA. Yang dipakai: exact-phrase web search, 0 hasil.
- Semua keyakinan % di atas adalah estimasi AI pra-data, bukan jaminan rank.

## Tes lokal

- `node main.ts` 2x: output `/output/entry.txt` byte-identik antar run;
  sha256 output == sha256 entry.txt; 152 karakter; tanpa trailing newline.
- grep pola terlarang di main.ts + entry.txt
  (`Deno|rmSync|process.cwd|__dirname|argv[2]|OUTPUT_DIR`): 0 hasil.
- main.ts ditulis fresh dalam 2 pesan (chunk 1 rangka + baca/tulis, chunk 2
  tambah validasi gate); tidak ada file dari dir build lain yang dibaca,
  disalin, atau dipakai.

## Build

- Dir: `~/workspace/bounty-13h00-10des/ai-confession-v1-build/`
- Repo (akan dibuat): https://github.com/Junior-Coding-ID/ai-confession-booth
- Commit lokal: `0ada50c6b7b37935aea67f5c28bf0006409dac00` ("AI Confession Booth v1: one sentence, 152 chars, FINAL LOCK"), working tree bersih
- sha256 entry.txt: `e2645a052df8c58b8afddfe7a856fceda2f4f75c1da8ea376df10b7870475b0c`
- sha256 main.ts: `812c9809dcf6b46584a321a57db6b62e35754cee0e5c2c188cb30e6b7c2994ed`

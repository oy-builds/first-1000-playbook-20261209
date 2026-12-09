// The First $1,000 Playbook — writes one short plan to /output/entry.txt.
// Node 22, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "Day 1: pick one service — fixing Google Business Profiles for local plumbers and electricians.",
  "Your agent searches Google Maps for 60 firms with missing hours, no photos, or unanswered reviews, then writes each a 3-line audit naming the exact gap.",
  "Days 2-6: email 30 owners a day from free Gmail offering the fix for $100, paid upfront by bank transfer or card invoice.",
  "Expect about 1 in 10 to reply and two-thirds of those to buy: 150 emails, 15 replies, 10 sales is $1,000.",
  "Days 6-7: the agent drafts the fixes (hours, categories, photo captions, review replies); you paste them in, send the invoice the same day, and the money lands before the week ends.",
  "Start-up cost: $0 — free agent tier, Gmail, and Google Maps.",
  "First action today: list 20 plumbers near you and let the agent write their audits.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");

// Seeds 8 Toronto ERs with fake wait times and fake anonymous comments.
// Run: vp run db:seed   (wipes and re-inserts; safe to re-run)

import { db } from "./index.ts";
import { comments, hospitals } from "./schema.ts";

const HOSPITALS = [
  { id: "on_uhntoronto", name: "Toronto General Hospital", waitMinutes: 185 },
  { id: "on_stmichaels", name: "St. Michael's Hospital", waitMinutes: 240 },
  { id: "on_sunnybrook", name: "Sunnybrook Health Sciences Centre", waitMinutes: 150 },
  { id: "on_torontowestern", name: "Toronto Western Hospital", waitMinutes: 205 },
  { id: "on_mountsinai", name: "Mount Sinai Hospital", waitMinutes: 120 },
  { id: "on_michaelgarron", name: "Michael Garron Hospital", waitMinutes: 170 },
  { id: "on_northyorkgeneral", name: "North York General Hospital", waitMinutes: 265 },
  { id: "on_humberriver", name: "Humber River Health", waitMinutes: 300 },
];

const MESSAGES = [
  "Triage took about 20 minutes, now waiting to see a doctor.",
  "Waiting room is packed, standing room only near the entrance.",
  "Pretty quiet right now, maybe 10 people waiting.",
  "Been here 3 hours. Staff are kind but clearly overwhelmed.",
  "Vending machine near the doors is broken, bring snacks.",
  "Lots of kids with flu symptoms tonight, wear a mask.",
  "Just got called in after about 2 hours. Not bad for a Friday.",
  "Screens say 4+ hours. A few people have left.",
  "Ambulances keep coming in, walk-ins are getting pushed back.",
  "Parking is a nightmare, use the lot on the side street.",
  "Clean, calm, and the nurse at triage was great.",
  "Bathroom in the waiting area is out of order.",
  "Was seen in under an hour for a minor cut.",
  "Wi-Fi works, charging outlets by the back wall.",
  "Security asked everyone to keep the aisle clear, very crowded.",
];

const pick = <T>(arr: ReadonlyArray<T>) => arr[Math.floor(Math.random() * arr.length)];

await db.delete(comments);
await db.delete(hospitals);
await db.insert(hospitals).values(HOSPITALS);

const now = Date.now();
const rows = HOSPITALS.flatMap((h) =>
  Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => ({
    hospitalId: h.id,
    message: pick(MESSAGES),
    // Spread over the last 6 hours.
    createdAt: new Date(now - Math.floor(Math.random() * 6 * 60) * 60_000),
  })),
);
await db.insert(comments).values(rows);

// oxlint-disable-next-line no-console -- CLI script output
console.log(`Seeded ${HOSPITALS.length} hospitals and ${rows.length} comments.`);
process.exit(0);

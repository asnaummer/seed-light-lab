/* Seed Light Lab: the only file to edit when real readings arrive.
   Leave a value as null until it is measured. Never fill in a guess. */
window.LAB = {
  seed: "green gram",
  seedConfirmed: false,          // change to true when the student confirms
  lights: [
    // shoot and leaves: one value per day, Day 0 to Day 14 (15 values), null if not recorded
    { name: "Dark",     pct: 0,   lux: null, germinatedDay: null, rootCm: null, stemMm: null, leafColour: null, dryMg: null, shoot: Array(15).fill(null), leaves: Array(15).fill(null), photos: Array(15).fill(null) },
    { name: "Low",      pct: 25,  lux: null, germinatedDay: null, rootCm: null, stemMm: null, leafColour: null, dryMg: null, shoot: Array(15).fill(null), leaves: Array(15).fill(null), photos: Array(15).fill(null) },
    { name: "Medium",   pct: 50,  lux: null, germinatedDay: null, rootCm: null, stemMm: null, leafColour: null, dryMg: null, shoot: Array(15).fill(null), leaves: Array(15).fill(null), photos: Array(15).fill(null) },
    { name: "High",     pct: 75,  lux: null, germinatedDay: null, rootCm: null, stemMm: null, leafColour: null, dryMg: null, shoot: Array(15).fill(null), leaves: Array(15).fill(null), photos: Array(15).fill(null) },
    { name: "Full sun", pct: 100, lux: null, germinatedDay: null, rootCm: null, stemMm: null, leafColour: null, dryMg: null, shoot: Array(15).fill(null), leaves: Array(15).fill(null), photos: Array(15).fill(null) }
  ],
  // EXPECTED Day 14 values. NOT measurements. Ranges are estimates guided by the trends in the
  // published shade studies (see PROJECT-PLAN notes); no study gives these values for these five light levels.
  // Order: Dark, 25%, 50%, 75%, Full sun.
  expected: [
    { label: "Germinated on day",     values: ["1–3", "1–3", "1–3", "1–3", "1–3"] },
    { label: "Height, cm",            values: ["18–28", "17–25", "15–22", "13–19", "10–17"] },
    { label: "Root length, cm",       values: ["3–7", "5–9", "7–11", "8–13", "8–14"] },
    { label: "Stem thickness, mm",    values: ["1.2–2.0", "1.5–2.2", "2.0–2.7", "2.3–3.0", "2.5–3.5"] },
    { label: "Leaves",                values: ["2 unopened", "2, at most 1 three-part", "2 + 1 three-part", "2 + 1–2 three-part", "2 + 1–2 three-part"] },
    { label: "Leaf colour",           values: ["Pale yellow", "Light to mid green", "Green", "Deep green", "Green"] },
    { label: "Dry weight, mg",        values: ["25–40", "60–110", "100–180", "130–230", "150–280"] }
  ],
  // AI-generated pictures, not photographs. Real photos in "photos" above replace them.
  illustrations: [1, 2, 3, 4, 5].map(n => "seed" + n + "-day14-ai.jpg")
  // photos: file names inside design-3d/photos, for example "seed1-day07.jpg"
};

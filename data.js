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
  ]
  // photos: file names inside design/photos, for example "seed1-day07.jpg"
};

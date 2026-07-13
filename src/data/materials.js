export const pressureOffsets = {
  LOW: -15,
  MEDIUM: 0,
  HIGH: 15
};

export const materialFields = ["name", "meltPointC", "boilPointC", "category", "note"];

export const materials = {
  "ice-cube": ["Ice Cube", 0, 100, "Science", "Water freezes at 0C and boils at 100C at normal pressure."],
  "beaker-water": ["Beaker of Water", 0, 100, "Science", "The classic benchmark for freezing, melting, boiling, and condensing."],
  "chocolate-bar": ["Chocolate Bar", 32, 140, "Food", "Chocolate melts near body temperature. That is why it softens in your hand."],
  butter: ["Butter", 33, 150, "Food", "Butter softens and melts around a warm room or sunny window."],
  candle: ["Candle", 60, 160, "Science", "Candle wax melts before water boils."],
  "metal-spoon": ["Metal Spoon", 1500, 2800, "Science", "Metal needs extreme heat before its atoms can slide like a liquid."],
  rock: ["Rock", 1500, 3000, "Science", "Rock needs volcano-level heat before it melts."]
};

export function getState(material, temperatureC, pressure = "MEDIUM") {
  const offset = pressureOffsets[pressure] || 0;
  if (temperatureC < material[1] + offset) return "solid";
  if (temperatureC < material[2] + offset) return "liquid";
  return "gas";
}

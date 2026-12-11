interface BuildingElement {
  id: number;
  category: string;
  score: number;
  lastInspected: number;
}

const elements: BuildingElement[] = [
  { id: 1, category: "Roof", score: 3, lastInspected: 2019 },
  { id: 2, category: "Facade", score: 7, lastInspected: 2024 },
  { id: 3, category: "Windows", score: 5, lastInspected: 2020 },
  { id: 4, category: "Roof", score: 8, lastInspected: 2025 },
  { id: 5, category: "Plumbing", score: 2, lastInspected: 2018 },
  { id: 6, category: "Facade", score: 4, lastInspected: 2022 },
];
// 1
const scores = [3, 7, 5, 8];
console.log(scores.filter((s) => s >= 5).map((s) => s * 10)); //70, 50,80

// 2
function applyToAll(values: number[], fn: (v: number) => string): string[] {
  return values.map(fn);
}
console.log(applyToAll([2, 9], (v) => (v < 4 ? "Poor" : "OK"))); //"Poor", "OK"

function makeLabel(prefix: string) {
  return (id: number) => `${prefix}-${id}`;
}
const roofLabel = makeLabel("ROOF");
console.log(roofLabel(4), makeLabel("WIN")(1)); //ROOF-4,WIN-1

// 4  (your own factory, used as a callback)
const validateScore = makeValidator(
  (v) => v >= 0 && v <= 10,
  "Score out of range",
);
console.log([4, 11, -2].map(validateScore)); //"OK","Score out of range","Score out of range"
console.log(`xxxxxxdxxxxxx`);
//console.log(validateScore); // undefined
//console.log(validateScore(7)); //"OK"

type Rule = (value: number) => boolean;

function makeValidator(rule: Rule, message: string): (value: number) => string {
  return (value) => {
    if (rule(value)) {
      return "OK";
    } else {
      return message;
    }
  };
}

function makeRangeValidator(min: number, max: number, label: string) {
  return makeValidator(
    (value) => value >= min && value <= max,
    `${label} must be between ${min} and ${max}`,
  );
}

const checkScore = makeRangeValidator(0, 10, "Score");

console.log(checkScore(2)); //OK
console.log(checkScore(-3)); //"Score must be between 0 and 10"
console.log(checkScore(12)); //"Score must be between 0 and 10"
console.log(elements.map((e) => checkScore(e.score))); //"OK" x6

//what's the difference between validateScore and validateScore(7)?
//validateScore will out Function (anonymous), with the number, it will output OK

interface BuildingElement {
  id: number;
  category: string;
  score: number; // 0–10
  lastInspected: number; // year
}

const elements: BuildingElement[] = [
  { id: 1, category: "Roof", score: 3, lastInspected: 2019 },
  { id: 2, category: "Facade", score: 7, lastInspected: 2024 },
  { id: 3, category: "Windows", score: 5, lastInspected: 2020 },
  { id: 4, category: "Roof", score: 8, lastInspected: 2025 },
  { id: 5, category: "Plumbing", score: 2, lastInspected: 2018 },
  { id: 6, category: "Facade", score: 4, lastInspected: 2022 },
];

// A1: scope
const building = "Tour A";
function showBuilding() {
  const floor = 3;
  console.log(building, floor);
}
showBuilding();
//console.log(floor); // Error: floor is not in scope (declared inside showBuilding)

// A2: same name, two scopes
const score = 9;
function check() {
  const score = 2;
  return score;
}
console.log(check(), score); //2,9

// A3: independent memories
function makeInspectionCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}
const roofCounter = makeInspectionCounter();
const facadeCounter = makeInspectionCounter();
roofCounter();
roofCounter();
console.log(roofCounter(), facadeCounter()); // 3,1

function makeThreshold(min: number): (score: number) => boolean {
  return (score) => score >= min;
}

const isGood = makeThreshold(7);
const isAcceptable = makeThreshold(4);

console.log(elements.filter((e) => isGood(e.score))); //7,8
console.log(elements.filter((e) => isAcceptable(e.score))); // 7,5,8,4

console.log(isGood(8)); //true
console.log(isGood(5)); //false
console.log(isAcceptable(5)); //true

function makeOverdueCheck(
  maxYears: number,
): (lastInspected: number) => boolean {
  return (lastInspected) => 2026 - lastInspected > maxYears;
}

const overDue = makeOverdueCheck(5);

console.log(elements.filter((e) => overDue(e.lastInspected))); // it shows 1,3,5

console.log(overDue(2019)); //true
console.log(overDue(2024)); //false

function isOverdue(maxYears: number, lastInspected: number): boolean {
  return 2026 - lastInspected > maxYears;
}
console.log(isOverdue(5, 2019)); //true
console.log(makeOverdueCheck(5)(2019)); //true
console.log(overDue(2019)); //true

/*
Line 1 gives both values at once, line 2 gives them one after the other; line 3 uses a checker that 
already holds the 5, so only needs the year!!!
*/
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
const validateScore = makeValidator(
  (value) => value >= 0 && value <= 10,
  "Score must be between 0 and 10",
);
const validateYear = makeValidator(
  (value) => value <= 2026,
  "Inspection cannot be in the future",
);

console.log(validateScore(7)); //"OK"
console.log(validateScore(12)); //Score must be between 0 and 10
console.log(validateScore(-1)); //Score must be between 0 and 10
console.log(validateYear(2019)); //"OK"
console.log(validateYear(2031)); //Inspection cannot be in the future

console.log(validateScore(0)); //"OK"

console.log(validateYear(2026)); //"OK"

//The rule and message are in the closure.
//ValidateScore was created inside makeValidator, so it keeps access to
//makeValidator's variables even after makeValidator has finished.

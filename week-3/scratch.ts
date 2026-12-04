type Condition = "poor" | "fair" | "good";

interface BuildingElement {
  id: string;
  condition: Condition;
  category: string;
  lastInspected: Date;
  objectsInspected: number;
  notes?: string;
}

const element: BuildingElement[] = [
  {
    id: "E01",
    condition: "good",
    category: "wall",
    lastInspected: new Date(2018, 2, 25),
    objectsInspected: 2,
  },
  {
    id: "E02",
    condition: "good",
    category: "door",
    lastInspected: new Date(2016, 6, 25),
    objectsInspected: 3,
  },
  {
    id: "E03",
    condition: "poor",
    category: "roof",
    lastInspected: new Date(2025, 2, 15),
    objectsInspected: 1,
  },
  {
    id: "E04",
    condition: "good",
    category: "floor",
    lastInspected: new Date(2024, 7, 10),
    objectsInspected: 2,
  },
  {
    id: "E05",
    condition: "fair",
    category: "pool",
    lastInspected: new Date(2026, 2, 20),
    objectsInspected: 1,
  },
  {
    id: "E06",
    condition: "good",
    category: "balcony",
    lastInspected: new Date(2025, 2, 3),
    objectsInspected: 2,
  },
];

/*

function poorElements(elements: BuildingElement[]): BuildingElement[] {
  // return only the elements whose condition is "poor"
  return elements.filter((n) => n.condition === "poor");
}
console.log(poorElements(element));

function summaries(elements: BuildingElement[]): string {
  return elements.map((n) => `${n.id} (${n.category}) : ${n.condition}`);
}
console.log(summaries(element));

function firstOverdue(elements: BuildingElement[], cutoff: Date): boolean {
  return elements.find((n) => n.lastInspected > cutoff);
}
console.log(firstOverdue(element, new Date(2010, 5, 10)));

function anyPoor(elements: BuildingElement[]): boolean {
  return elements.some((n) => n.condition === "poor");
}
console.log(anyPoor(element));

function allInspectedSince(elements: BuildingElement[], cutoff: Date): boolean {
  return elements.every((n) => n.lastInspected > cutoff);
}
console.log(allInspectedSince(element, new Date(2003, 3, 5)));

*/

// 1. reduce: overall building condition as an AVERAGE score.
//    Map each condition to a numeric weight (state your mapping in a comment).
//    Decide deliberately what an EMPTY array returns — do not let it silently produce NaN.
function conditionScore(elements: BuildingElement[]): number {
  const score = new Map<string, number>();

  score.set("poor", 1);
  score.set("fair", 2);
  score.set("good", 3);

  const average = elements.reduce(
    (sum, n) => sum + (score.get(n.condition) ?? 0) + 1,
    0,
  );
  return average / elements.length;
}
console.log(conditionScore(element));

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

console.log(elements.map((e) => e.score)); // 3,7,5,8,2,4
console.log(elements.filter((e) => e.category === "Roof").length); //2
console.log(elements.find((e) => e.score > 6)); // Thefirst element whose score is > 6
console.log(elements.find((e) => e.category === "Elevator")); // Undefined
console.log("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx******************************");

//poorElements: all elements with a score below 4.
const poorElements = elements.filter((e) => e.score < 4);
console.log(poorElements);

//categories: an array of just the category names.
const categories = elements.map((e) => e.category);
console.log(categories);

//firstFacade: the first Facade element. Print its score safely, with the undefined check.
const firstFacade = elements.find((e) => e.category === "Facade");
if (firstFacade !== undefined) {
  console.log(firstFacade.score);
}

//overdue: elements whose lastInspected is before 2021.

const overdue = elements.filter((e) => e.lastInspected < 2021);
console.log(overdue);

//Chain: overdueLabels, the overdue elements turned into strings like "Roof (2019)".
// Use filter then map in a single line.
const overdueLabels = elements
  .filter((e) => e.lastInspected < 2021)
  .map((e) => `${e.category} (${e.lastInspected})`);
console.log(overdueLabels);

/*
C. Answer in a comment: why does find return 
one element while filter returns an array, 
even when only one element matches?

- because you need find one an exact feature, and filter finds several especific features
*/

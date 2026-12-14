interface InspectionInput {
  elementId: number;
  category: string;
  score: number;
  inspectedYear: number;
}

const ALLOWED_CATEGORIES = [
  "Roof",
  "Facade",
  "Windows",
  "Plumbing",
  "Structure",
];

const inputs: InspectionInput[] = [
  { elementId: 1, category: "Roof", score: 6, inspectedYear: 2023 }, // valid
  { elementId: 2, category: "Facade", score: 14, inspectedYear: 2024 }, // bad score
  { elementId: 0, category: "Windows", score: 5, inspectedYear: 2022 }, // bad id
  { elementId: 4, category: "Garden", score: 3, inspectedYear: 2021 }, // bad category
  { elementId: 5, category: "Plumbing", score: 2, inspectedYear: 2031 }, // bad year
  { elementId: 6, category: "Structure", score: 9, inspectedYear: 2025 }, // valid
];

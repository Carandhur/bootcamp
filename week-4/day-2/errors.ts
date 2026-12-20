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

class ValidationError extends Error {
  field: string;
  constructor(field: string, message: string) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function validateInspection(input: InspectionInput): InspectionInput {
  // Rule 1: elementId must be a whole number, 1 or more
  if (!Number.isInteger(input.elementId) || input.elementId < 1) {
    throw new ValidationError(
      "elementId",
      `elementId must be a whole number ≥ 1, got ${input.elementId}`,
    );
  } // Rule 2: category must be in ALLOWED_CATEGORIES   ← you write this
  if (!ALLOWED_CATEGORIES.includes(input.category)) {
    throw new ValidationError(
      "category",
      `category must be allowed, got ${input.category}`,
    );
  }
  // Rule 3: score must be a whole number from 0 to 10  ← you write this
  if (
    !Number.isInteger(input.score) ||
    !(input.score >= 0 && input.score <= 10)
  ) {
    throw new ValidationError(
      "score",
      `score must be a whole number from 0 to 10, got ${input.score}`,
    );
  }

  // Rule 4: inspectedYear must be from 1900 to 2026  ← you write this
  if (!(input.inspectedYear >= 1900 && input.inspectedYear <= 2026)) {
    throw new ValidationError(
      "inspectedYear",
      `year must be between 1900 and 2026, got ${input.inspectedYear}`,
    );
  }
  return input; // reached only if no rule threw
}

try {
  console.log(validateInspection(inputs[0]!)); // valid
  console.log(validateInspection(inputs[3]!)); // bad category
} catch (err) {
  if (err instanceof ValidationError) {
    console.log(err.message); //predict: category must be allowed, got Garden.
  } else {
    throw err;
  }
  console.log(ValidationError.message);
}
/*
interface Rejection {
  elementId: number;
  field: string;
  message: string;
}

interface BatchResult {
  valid: InspectionInput[];
  rejected: Rejection[];
}
function validateBatch(records: InspectionInput[]): BatchResult {
  const valid: InspectionInput[] = [];
  const rejected: Rejection[] = [];

  for (const record of records) {
    try {
      validateInspection(record);
      valid.push(record);
    } catch (err) {
      if (err instanceof ValidationError) {
        rejected.push({
          elementId: record.elementId,
          field: err.field,
          message: err.message,
        });
      } else {
        throw err;
      }
    }
  }
  return { valid, rejected };
}
console.log(validateBatch(inputs)); // valid → ids 1,6
//rejected → id 2 (bad score), id 3 (bad id), id 4 (bad category ), id 5 (bad year)
*/

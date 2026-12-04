//checkpoint-week3.ts
interface InspectionRecord {
  id: string;
  category: string;
  condition: "Good" | "Fair" | "Poor";
  lastInspected: string; // ISO date "YYYY-MM-DD"
}

const records: InspectionRecord[] = [
  {
    id: "EL-001",
    category: "fire-safety",
    condition: "Poor",
    lastInspected: "2025-02-05",
  },
  {
    id: "EL-002",
    category: "fire-safety",
    condition: "Fair",
    lastInspected: "2025-04-13",
  },
  {
    id: "EL-003",
    category: "plumbing",
    condition: "Poor",
    lastInspected: "2025-07-14",
  },
  {
    id: "EL-004",
    category: "plumbing",
    condition: "Fair",
    lastInspected: "2025-03-15",
  },
  {
    id: "EL-005",
    category: "roof",
    condition: "Fair",
    lastInspected: "2025-05-05",
  },
  {
    id: "EL-006",
    category: "plumbing",
    condition: "Good",
    lastInspected: "2025-01-31",
  },
  {
    id: "EL-007",
    category: "electrical",
    condition: "Poor",
    lastInspected: "2025-11-12",
  },
  {
    id: "EL-008",
    category: "plumbing",
    condition: "Good",
    lastInspected: "2025-11-19",
  },
  {
    id: "EL-009",
    category: "walls",
    condition: "Good",
    lastInspected: "2025-09-27",
  },
  {
    id: "EL-010",
    category: "roof",
    condition: "Poor",
    lastInspected: "2023-09-29",
  },
  {
    id: "EL-011",
    category: "walls",
    condition: "Good",
    lastInspected: "2025-07-31",
  },
  {
    id: "EL-012",
    category: "plumbing",
    condition: "Fair",
    lastInspected: "2025-02-12",
  },
  {
    id: "EL-013",
    category: "roof",
    condition: "Fair",
    lastInspected: "2025-07-06",
  },
  {
    id: "EL-014",
    category: "plumbing",
    condition: "Good",
    lastInspected: "2025-07-20",
  },
  {
    id: "EL-015",
    category: "plumbing",
    condition: "Good",
    lastInspected: "2024-05-08",
  },
  {
    id: "EL-016",
    category: "electrical",
    condition: "Good",
    lastInspected: "2025-07-19",
  },
  {
    id: "EL-017",
    category: "structure",
    condition: "Good",
    lastInspected: "2025-09-18",
  },
  {
    id: "EL-018",
    category: "plumbing",
    condition: "Good",
    lastInspected: "2022-07-31",
  },
  {
    id: "EL-019",
    category: "walls",
    condition: "Fair",
    lastInspected: "2023-06-26",
  },
  {
    id: "EL-020",
    category: "walls",
    condition: "Poor",
    lastInspected: "2023-12-24",
  },
  {
    id: "EL-021",
    category: "roof",
    condition: "Good",
    lastInspected: "2022-11-14",
  },
  {
    id: "EL-022",
    category: "walls",
    condition: "Fair",
    lastInspected: "2025-09-21",
  },
  {
    id: "EL-023",
    category: "roof",
    condition: "Poor",
    lastInspected: "2023-10-08",
  },
  {
    id: "EL-024",
    category: "electrical",
    condition: "Poor",
    lastInspected: "2025-09-02",
  },
  {
    id: "EL-025",
    category: "walls",
    condition: "Fair",
    lastInspected: "2025-06-12",
  },
  {
    id: "EL-026",
    category: "electrical",
    condition: "Fair",
    lastInspected: "2022-10-27",
  },
  {
    id: "EL-027",
    category: "walls",
    condition: "Fair",
    lastInspected: "2025-04-29",
  },
  {
    id: "EL-028",
    category: "roof",
    condition: "Good",
    lastInspected: "2024-04-13",
  },
  {
    id: "EL-029",
    category: "walls",
    condition: "Fair",
    lastInspected: "2025-08-20",
  },
  {
    id: "EL-030",
    category: "fire-safety",
    condition: "Good",
    lastInspected: "2025-11-29",
  },
];
/*
function countByCategory(records: InspectionRecord[]): Map<string, number> {
  const cat = records.reduce(
    (sum, n) => sum.set(n.category, (sum.get(n.category) ?? 0) + 1),
    new Map<string, number>(),
  );
  return cat;
}
console.log(countByCategory(records));
//returns 6 roof categories
console.log(
  "*****************************************************************",
);

function percentPoor(records: InspectionRecord[]): number {
  if (records.length === 0) {
    return 0;
  }
  const percent = records.reduce(
    (sum, n) => sum.set(n.condition, (sum.get(n.condition) ?? 0) + 1),
    new Map<string, number>(),
  );

  const number = ((percent.get("Poor") ?? 0) / records.length) * 100;

  return number;
}
console.log(percentPoor(records));

//returns 23%
console.log(
  "*****************************************************************",
);

function oldestInspection(
  records: InspectionRecord[],
): InspectionRecord | undefined {
  const date = [...records].sort((a, b) => {
    if (a.lastInspected < b.lastInspected) {
      return -1;
    }
    if (a.lastInspected > b.lastInspected) {
      return 1;
    }
    return 0;
  });

  return date.at(0);
}

console.log(oldestInspection(records));

// returns the record with the earliest lastInspected (2022)

console.log(
  "*****************************************************************",
);

*/
function overdueElements(records: InspectionRecord[]): InspectionRecord[] {
  const past = records.filter((n) => n.lastInspected < "2025-01-01");

  return past;
}
console.log(overdueElements(records));

//returns records before 2025-01-01

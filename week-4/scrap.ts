function makeMultiplier(factor: number): (x: number) => number {
  return (x) => x * factor;      // the returned fn "closes over" factor
}

const triple = makeMultiplier(3);
const tenX   = makeMultiplier(10);
console.log(triple(5));  // 15 — still remembers factor = 3
console.log(tenX(5));    // 50 — its own, independent factor = 10
console.log(triple(2));  // 6 — still remembers factor = 3
console.log(tenX(2));    // 20 — its own, independent factor = 10
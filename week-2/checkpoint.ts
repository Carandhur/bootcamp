//checkpoint.ts

function floorReport(n: number): void {
  for (let i = 1; i <= n; i++) {
    if (i % 4 === 0 && i % 6 === 0) {
      console.log(`Inspect+Deep-Clean`);
    } else if (i % 6 === 0) {
      console.log(`Deep-Clean`);
    } else if (i % 4 === 0) {
      console.log(`Inspect`);
    } else {
      console.log(i);
    }
  }
}

floorReport(0); // should print nothing
floorReport(4); // 1, 2, 3, Inspect
floorReport(6); // ... 6 should be Deep-Clean
floorReport(12); // 12 should be Inspect+Deep-Clean
console.log(`**************************************************`);

function sumDigits(n: number): number {
  let sum = 0;
  while (n > 0) {
    sum = sum + (n % 10);
    n = Math.floor(n / 10);
  }
  //console.log(sum);
  return sum;
}

console.log(sumDigits(0)); // expected 0
console.log(sumDigits(7)); // expected 7
console.log(sumDigits(405)); // expected 9
console.log(sumDigits(10000002)); // expected 3
console.log(`**************************************************`);

function stripChar(s: string, c: string): string {
  let res = "";

  for (let words of s) {
    if (words === c) {
    } else {
      res = res + words;
    }
  }
  //console.log(res);
  return res;
}

console.log(stripChar("FASTER", "A")); // expected "FSTER"
console.log(stripChar("ELEMENT", "E")); // expected "LMNT"
console.log(stripChar("", "A")); // expected ""
console.log(stripChar("A", "A")); // expected ""
console.log(stripChar("A", "X")); // expected "A"

console.log(`**************************************************`);

function isMirror(a: string, b: string): boolean {
  let word = "";

  for (let letter of a) {
    word = letter + word;
  }

  if (word === b) {
    console.log(`Is mirror`);
  } else {
    console.log(`Is not mirror`);
  }
  return word === b;
}
console.log(isMirror("abc", "cba")); // expected true
console.log(isMirror("abc", "")); // expected false
console.log(isMirror("abc", "cb")); // expected false
console.log(isMirror("", "")); // expected true
console.log(isMirror("a", "a")); // expected true

console.log(`**************************************************`);

function countRuns(s: string): number {
  let runs = ""; //string
  let groups = 0;

  for (let r of s) {
    if (r === runs) {
      groups = groups;
    } else {
      groups++;
    }
    runs = r;
  }

  //console.log(`total word: ${runs}`); //string
  console.log(`Same group: ${groups}`);
  //console.log(`Other letters ${count}`);

  return groups;
}
console.log(countRuns("")); // expected 0
console.log(countRuns("G")); // expected 1
console.log(countRuns("PPPP")); // expected 1
console.log(countRuns("DPPHHHHH")); // expected 3
console.log(countRuns("GFGF")); // expected 4

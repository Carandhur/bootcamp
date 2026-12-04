//katas.ts

function inspectionSchecule(n: number): void {
  for (let y = 1; y <= n; y++) {
    if (y % 5 === 0 && y % 3 === 0) {
      console.log(`Structural+Facade`);
    } else if (y % 3 === 0) {
      console.log(`Structural`);
    } else if (y % 5 === 0) {
      console.log(`Facade`);
    } else {
      console.log(y);
    }
  }
}

inspectionSchecule(15); // Structure + Facade on number 15

function digitCount(n: number): number {
  let count = 0;
  if (n === 0) {
    count++;
  }
  while (n > 0) {
    n = Math.floor(n / 10);
    count++;
  }
  console.log(count);
  return count;
}
digitCount(0);
digitCount(0);

function reverseCode(s: string): string {
  let word = "";
  for (let rev of s) {
    word = rev + word;
  }
  console.log(word);
  return word;
}

reverseCode("hola"); //aloh
reverseCode("level"); //level
reverseCode("abc"); //cba

function isPalindrome(s: string): boolean {
  let word = "";

  for (let rev of s) {
    word = rev + word;
  }
  if (s === word) {
    console.log(`Is Palindrome!`);
    return true;
  } else {
    console.log(`Is a regular word`);
    return false;
  }
}
isPalindrome("hola"); // Is a regular word
isPalindrome("radar"); // Is Palindrome

function longestRun(s: string): number {
  let current = 0;
  let best = 0;
  let previous = "";
  for (let run of s) {
    if (previous === run) {
      current++;
    } else {
      current = 1;
    }
    if (current > best) {
      best = current;
    }
    previous = run;
  }
  console.log(`Longest : ${best}`);

  return best;
}

longestRun("GPPFPPG");
longestRun("PPPPP");
longestRun("GPGPGP");

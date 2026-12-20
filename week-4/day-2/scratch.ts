// 1. throw: stops the function right here
function checkFloor(level: number): number {
  if (level < 0) {
    throw new Error(`Floor ${level} is below ground`);
  }
  return level; // only reached when level >= 0
}

// 2. try / catch: "attempt this, and if it throws, run the catch block instead"
try {
  checkFloor(-2);
  console.log("never printed");
} catch (err) {
  // in strict TS, err has type `unknown`, so you must check it before using it
  if (err instanceof Error) {
    console.log(err.message); // "Floor -2 is below ground"
  }
}

// 3. finally: runs whether or not an error was thrown
try {
  checkFloor(3);
} finally {
  console.log("visit logged");
}

// 4. a custom error: your own type of error, carrying extra information
class AccessError extends Error {
  room: string;
  constructor(room: string, message: string) {
    super(message); // passes the message to the built-in Error
    this.name = "AccessError"; // what shows up in logs
    //this.room = room; // your extra field
  }
}
const e = new Error("Comase un tarrado de mierda");
console.log(e.name);
console.log(e.name);
console.log(e.name);

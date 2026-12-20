//Classes
class Building {
  name: string;
  yearBuilt: number;

  constructor(name: string, yearBuilt: number) {
    this.name = name;
    this.yearBuilt = yearBuilt;
  }
}

const building1 = new Building("Doral", 2010);
const building2 = new Building("Brickell", 2000);
const building3 = { name: "X", yearBuilt: 1990 };

console.log(building1);
console.log(building2);
console.log(building2.name, building2.name);

console.log(building1 instanceof Building);
console.log(building3 instanceof Building);

const facade = new Error("Façade cracked");
console.log(facade.name);
console.log(facade.message);
console.log(`xxxxxxxxxxxxxxxx>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>`);

class SiteError extends Error {
  site: string;
  constructor(site: string, message: string) {
    super(message);
    this.site = site;
    this.name = "SiteError";
  }
}

const verif = new SiteError("Paris", "Ciudad not inspected");
console.log(verif.name); // SiteError
console.log(verif.message); //Ciudad not inspected
console.log(verif.site); //Paris
console.log(verif instanceof Error); //true
console.log(verif instanceof SiteError); //true

function checkSite(city: string): string {
  if (city !== "Paris") {
    throw new SiteError(city, `La ciudad ${city} is not inspected`);
  }
  return city;
}
/*
try {
  checkSite("London");
  console.log("Printed only if no error was thrown");
} catch (err) {
  if (err instanceof SiteError) {
    console.log(err.message);
  } else {
    throw err;
  }
} //printed only if no error was thrown
*/
try {
  console.log(checkSite("Paris")); //Paris
  console.log(checkSite("London")); //caught: London
  console.log(checkSite("Paris")); // never reached!
} catch (err) {
  if (err instanceof SiteError) console.log("caught:", err.site);
}

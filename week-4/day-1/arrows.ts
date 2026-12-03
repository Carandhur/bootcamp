
const metersToFeet = (m:number) => m * 3.281;

console.log(metersToFeet(10));



const isOverdue = (lastInspectionYear : number, currentYear: number) : boolean => 
    currentYear - lastInspectionYear > 5;

console.log(isOverdue(2025,2026));
console.log(isOverdue(2019,2026));



const label = (category: string, score: number): string => `${category}: ${score}/10`;

console.log(label("floor",5));

const double = (n: number) => n * 2;
console.log(double(5));               // 10
console.log([1, 2, 3].map(double));   // 2,4,6
console.log([3, 8, 5].filter(s => s >= 5)); // 8,5 because it prints the true values, and everything is true after 5



const gradeCondition = (score:number): string => { 
if( score < 4) {return "Poor"}
else if( score < 7) {return "Fair"} 
else {return "Good";}}

console.log(gradeCondition(8)); //Good
console.log(gradeCondition(1)); //Poor
console.log(gradeCondition(4)); //fair

//This fn needs return beacuse there are more than one operations that could return diferent values
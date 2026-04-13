const readline = require("readline-sync");
let currentAvg;

do {
    currentAvg = parseFloat(readline.question("Enter current average: "));
} while (currentAvg < 0 || currentAvg > 100);
let input = readline.question("Enter final exam scores (comma separated): ");
let scores = input.split(",").map(Number);
function getLetterGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}
console.log("\n--- Grade Forecast ---");

for (let score of scores) {
    if (score < 0 || score > 100) continue;

    let finalAvg = (currentAvg * 0.75) + (score * 0.25);

    let change;
    if (finalAvg > currentAvg) change = "Improved";
    else if (finalAvg < currentAvg) change = "Declined";
    else change = "Stayed the same";

    console.log(`
Final Exam Score: ${score}
Final Average: ${finalAvg.toFixed(2)}
Letter Grade: ${getLetterGrade(finalAvg)}
Change: ${change}
`);
}

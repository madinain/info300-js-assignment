const readline = require("readline-sync");

//data storage
let employees = [];

for (let i = 0; i < 3; i++) {
    console.log(`\nEmployee ${i + 1}`);
    let name = readline.question("Enter name: ");

    let wage;

do {
    wage = parseFloat(readline.question("Enter hourly wage: "));
} while (wage <= 0);

//Only allows values between 0 and 80
let hours;

    do {
    hours = parseFloat(readline.question("Enter hours worked: "));
}   while (hours < 0 || hours > 80);
//add min/max hrs
let regularHours = Math.min(hours, 40);
let overtimeHours = Math.max(hours - 40, 0);

let regularPay = regularHours * wage;
let overtimePay = overtimeHours * wage * 1.5;

let totalPay = regularPay + overtimePay;

employees.push({
    name,
    hours,
    regularPay,
    overtimePay,
    totalPay
}); 
}

console.log("\n--- Payroll Report ---");

for (let emp of employees) {
    console.log(`
Name: ${emp.name}
Hours: ${emp.hours}
Regular Pay: $${emp.regularPay.toFixed(2)}
Overtime Pay: $${emp.overtimePay.toFixed(2)}
Total Pay: $${emp.totalPay.toFixed(2)}
`);
}

let highest = employees[0];

for (let emp of employees) {
    if (emp.totalPay > highest.totalPay) {
        highest = emp;
    }
}

console.log(`⭐ Highest Paid: ${highest.name} ($${highest.totalPay.toFixed(2)})`);
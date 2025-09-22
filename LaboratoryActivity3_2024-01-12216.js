// Laboratory Activity 3: JavaScript Fundamentals 1
// Student ID: 2024-01-12216
// Base Number: 6 (last digit of student ID)
// GitHub Repository: https://github.com/madbrogada/AppDev-JSFundamentals.git

const BASE_NUMBER = 6;

console.log("=== Laboratory Activity 3: JavaScript Fundamentals 1 ===");
console.log(`Student Base Number: ${BASE_NUMBER}`);
console.log("=".repeat(50));

// Problem 1: Grade Calculator
function calculateGrade(score) {
    if (score >= 90 && score <= 100) {
        return 'A';
    } else if (score >= 80 && score <= 89) {
        return 'B';
    } else if (score >= 70 && score <= 79) {
        return 'C';
    } else if (score >= 60 && score <= 69) {
        return 'D';
    } else if (score < 60) {
        return 'F';
    } else {
        return 'Invalid Score';
    }
}

// Problem 1 Execution
console.log("\n--- Problem 1: Grade Calculator ---");
const score = BASE_NUMBER * 10 + 5;  // 6 * 10 + 5 = 65
const grade = calculateGrade(score);
console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);

// Purpose: This program prints a triangle pattern of stars using nested loops
// Student Learning: Nested loops and pattern generation
function showStars(rows) {
    console.log("\n--- Star Pattern ---");
    for (let row = 1; row <= rows; row++) {
        let pattern = '';
        for (let star = 1; star <= row; star++) {
            pattern += '*';
        }
        console.log(pattern);
    }
}

// Problem 2 Execution
console.log("\n--- Problem 2: Star Pattern ---");
const rows = BASE_NUMBER + 2;  // 6 + 2 = 8 rows
console.log(`Number of rows: ${rows}`);
showStars(rows);

// Purpose: This program checks if a number is prime using efficient algorithm
// Student Learning: Mathematical algorithms and loop optimization
function isPrime(n) {
    // Handle special cases
    if (n < 2) {
        return false;
    }
    if (n === 2) {
        return true;
    }
    if (n % 2 === 0) {
        return false;
    }
    
    // Check for factors from 3 to sqrt(n) - more efficient than checking all numbers
    for (let factor = 3; factor <= Math.sqrt(n); factor += 2) {
        if (n % factor === 0) {
            return false;
        }
    }
    return true;
}

// Problem 3 Execution
console.log("\n--- Problem 3: Prime Number Checker ---");
const numberToCheck = BASE_NUMBER + 10;  // 6 + 10 = 16
const primeResult = isPrime(numberToCheck);
console.log(`Number to check: ${numberToCheck}`);
console.log(`Is ${numberToCheck} prime? ${primeResult ? 'Yes' : 'No'}`);

// Purpose: This program generates a complete multiplication table using loops
// Student Learning: For loops and mathematical operations
function multiplicationTable(n) {
    console.log(`\n--- Multiplication Table of ${n} ---`);
    for (let multiplier = 1; multiplier <= 10; multiplier++) {
        const result = n * multiplier;
        console.log(`${n} × ${multiplier} = ${result}`);
    }
}

// Problem 4 Execution
console.log("\n--- Problem 4: Multiplication Table ---");
multiplicationTable(BASE_NUMBER);  // Multiplication table of 6

// Summary
console.log("\n" + "=".repeat(50));
console.log("SUMMARY OF RESULTS:");
console.log("=".repeat(50));
console.log(`Base Number: ${BASE_NUMBER}`);
console.log(`Problem 1 - Score: ${score}, Grade: ${grade}`);
console.log(`Problem 2 - Star pattern with ${rows} rows (shown above)`);
console.log(`Problem 3 - ${numberToCheck} is ${primeResult ? '' : 'not '}prime`);
console.log(`Problem 4 - Multiplication table of ${BASE_NUMBER} (shown above)`);
console.log("=".repeat(50));
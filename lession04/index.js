// Demonstrates various number types in JavaScript
// Positive integer
let num1 = 25;
// Positive float
let num2 = 1.7;
// Pi approximation (float)
let num3 = 3.14;
// Duplicate Pi for demonstration
let num4 = 3.14;
// Negative integer
let num5 = -3;
// Negative integer (duplicate)
let num6 = -3;
// Zero
let num7 = 0;
// Collect all numbers in an array and print them with labels
// Print all numbers
const numbers = [num1, num2, num3, num4, num5, num6, num7];
numbers.forEach((n, i) => console.log(`num${i + 1}: ${n}`));
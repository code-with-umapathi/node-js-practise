/**
 * Task 4: Custom Modules in Node.js
 * Concept: module.exports and require()
 * Build a reusable Math Utility Module using Node.js CommonJS
 */

const {
    add,
    subtract,
    multiply
} = require("./math");

const a = 10;
const b = 10;
console.log(`Addition: ${add(a,b)}`);
console.log(`Subtraction: ${subtract(a, b)}`);
console.log(`Multiply: ${multiply(a,b)}`);
/**
 * Task 2: Command-Line Arguments
 * Concept: process.argv
 * Create a Node.js program that accepts a person's name and age through command-line arguments
 */


const commandLine = () => {
    try {
        const name = process.argv[2];
        const age = process.argv[3];
        if (empty(name) && empty(age)) {
            throw new Error("Name and Age is required");
        } else if (empty(name)) {
            throw new Error("Name is required");
        } else if (empty(age)) {
            throw new Error("Age is required");
        } else if (!validateAge(age)) {
            throw new Error("Invalid Age");
        }
        console.log(`Name: ${name}`);
        console.log(`Age: ${age}`);
        console.log(`${checkAdult(age) ? "You are an adult" : "You are an minor"}`);
    } catch (error) {
        console.log(error.message);
    }
}

//commandLine();

function empty(input) {
    return input === undefined || input === null || (typeof input === 'string' && input.trim() === '');
}

function validateAge(input) {
    const age = Number(input);
    return Number.isFinite(age) && age > 0 && Number.isInteger(age);  
}

function checkAdult(input) {
    const age = Number(input);
    return age > 27;
}
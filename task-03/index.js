/**
 * Task 3: Environment Variables in Node.js
 * Concept: process.env
 * Create a Node.js application that reads configuration values from environment variables.
 * node --env-file=.env index.js
 */
const dotenv = require("dotenv");
dotenv.config();
const envRead = () => {
    const application = process.env.APP_NAME || "Node App";
    const PORT = process.env.PORT || 3000;
    const environment = process.env.NODE_ENV || "development";
    const database = process.env.DATABASE_URL || "";
    console.log(`Application: ${application}`);
    console.log(`Port: ${PORT}`);
    console.log(`Environment: ${capitalizeFirst(environment)}`);
    console.log(`Database: ${empty(database) ? "Not Configured" : "Configured"}`);
}

function empty(input){
    return input === undefined || input === null || (typeof input === 'string' && input.trim() === '');
}

function capitalizeFirst(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}

envRead();

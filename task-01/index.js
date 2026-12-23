/**
 * Task 1: Node.js Runtime
 * process.version
 * process.platform
 * process.arch
 * process.pid
 * process.cwd
 */

const nodeDetails = () => {
    console.log("Welcome to Node.js Practise");
    console.log(`Node Version: ${process.version}`);
    console.log(`Platform: ${process.platform}`);
    console.log(`Architecture: ${process.arch}`);
    console.log(`Process ID: ${process.pid}`);
    console.log(`Current Directory of Node Instance: ${process.cwd()}`);
}

nodeDetails();
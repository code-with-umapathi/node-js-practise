/**
 * Task 6: Node.js Event Loop
 * Concept: Synchronous vs Asynchronous Execution
 */

console.log("start");
setTimeout(() => {
    console.log("Timeout");
}, 0);
Promise.resolve().then(() => {
    console.log("Promise");
});
process.nextTick(() => {
    console.log("nextTick");
});
setImmediate(() => {
    console.log("setImmediate");
});
console.log("end");
/**
 * Task 7: Node.js Asynchronous Execution
 * Concept: setTimeout(), setImmediate(), process.nextTick()
 */

console.log("Start");
setTimeout(() => {
    console.log("Timeout");
    process.nextTick(() => {
        console.log("Next tick inside timeout");
    });
    Promise.resolve().then(() => {
        console.log("Promise");
    });
}, 0);
setImmediate(() => {
    console.log("Immediate");
});
process.nextTick(() => {
    console.log("nextTick");
});
Promise.resolve().then(() => {
   console.log("Promise"); 
});
console.log("End");
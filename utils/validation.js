/**
 * Empty string validation
 * @param {*} input 
 * @return boolean
 */
export const empty = (input) => {
    return input === undefined || input === null || (typeof input === 'string' && input.trim() === '');
}

/**
 * Age validation
 * @param {*} input 
 * @returns boolean
 */
export const validateAge = (input) => {
    const age = Number(input);
    return Number.isFinite(age) && age > 0 && Number.isInteger(age);
}

/**
 * Adult age validation
 * @param {*} input 
 * @returns boolean
 */
export const checkAdult = (input) => {
    const age = Number(input);
    return age > 18;
}

/**
 * Capitallize First Letter
 * @param {*} str 
 * @returns string
 */
export const capitalizeFirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
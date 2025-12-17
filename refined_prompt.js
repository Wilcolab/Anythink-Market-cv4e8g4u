/**
 * Adds two numbers together
 * @param {number} firstNumber - The first number to add
 * @param {number} secondNumber - The second number to add
 * @returns {number} The sum of the two numbers
 * @throws {Error} If either parameter is not a valid number
 */
function addNumbers(firstNumber, secondNumber) {
    // Validate that both parameters are numbers
    if (typeof firstNumber !== 'number' || isNaN(firstNumber)) {
        throw new Error(`Invalid input: firstNumber must be a valid number, received ${typeof firstNumber}`);
    }
    
    if (typeof secondNumber !== 'number' || isNaN(secondNumber)) {
        throw new Error(`Invalid input: secondNumber must be a valid number, received ${typeof secondNumber}`);
    }
    
    // Handle edge cases: Infinity and -Infinity are valid numbers in JavaScript
    if (!isFinite(firstNumber) || !isFinite(secondNumber)) {
        throw new Error('Invalid input: parameters must be finite numbers');
    }
    
    return firstNumber + secondNumber;
}

// Example usages - Valid inputs
console.log(addNumbers(5, 10));           // Output: 15
console.log(addNumbers(-3, 7));           // Output: 4
console.log(addNumbers(2.5, 3.7));        // Output: 6.2
console.log(addNumbers(0, 0));            // Output: 0

// Example usages - Invalid inputs (will throw errors)
try {
    addNumbers(null, 5);                    // Error: Invalid input: firstNumber must be a valid number
} catch (error) {
    console.error(error.message);
}

try {
    addNumbers(10, undefined);              // Error: Invalid input: secondNumber must be a valid number
} catch (error) {
    console.error(error.message);
}

try {
    addNumbers('10', 5);                    // Error: Invalid input: firstNumber must be a valid number
} catch (error) {
    console.error(error.message);
}

try {
    addNumbers(5, Infinity);                // Error: Invalid input: parameters must be finite numbers
} catch (error) {
    console.error(error.message);
}

/**
 * Converts a string to dot.case format
 * @param {string} str - The input string to convert to dot.case format
 * @returns {string} The converted string in dot.case format where words are separated by dots and all characters are lowercase
 * @throws {Error} If the input parameter is not a valid string type
 * @description Transforms various string formats (camelCase, kebab-case, snake_case, space-separated, or mixed case) 
 * into a standardized dot.case format. This function handles multiple delimiter types including spaces, underscores, 
 * hyphens, and camelCase boundaries.
 * @example
 * // Convert from camelCase
 * toDotCase('helloWorld') // Returns: 'hello.world'
 * 
 * @example
 * // Convert from kebab-case
 * toDotCase('hello-world') // Returns: 'hello.world'
 * 
 * @example
 * // Convert from snake_case
 * toDotCase('hello_world') // Returns: 'hello.world'
 * 
 * @example
 * // Convert from space-separated
 * toDotCase('hello world') // Returns: 'hello.world'
 * 
 * @example
 * // Handle PascalCase
 * toDotCase('HelloWorld') // Returns: 'hello.world'
 * 
 * @example
 * // Single character input
 * toDotCase('a') // Returns: 'a'
 * 
 * @example
 * // Invalid input handling
 * toDotCase(123) // Throws Error: Invalid input: str must be a string, received number
 */
 * @param {string} str - The string to convert
 * @returns {string} The string in dot.case format
 * @throws {Error} If input is not a valid string
 */
function toDotCase(str) {
    if (typeof str !== 'string') {
        throw new Error(`Invalid input: str must be a string, received ${typeof str}`);
    }
    
    return str
        .replace(/([a-z])([A-Z])/g, '$1.$2')
        .replace(/[\s_-]+/g, '.')
        .toLowerCase();
}

// Example usages
console.log(toDotCase('helloWorld'));        // Output: hello.world
console.log(toDotCase('hello-world'));       // Output: hello.world
console.log(toDotCase('hello_world'));       // Output: hello.world
console.log(toDotCase('HelloWorld'));        // Output: hello.world
console.log(toDotCase('hello world'));       // Output: hello.world
console.log(toDotCase('a'));                 // Output: a

// Example usages - Invalid inputs
try {
    toDotCase(123);
} catch (error) {
    console.error(error.message);
}

try {
    toDotCase(null);
} catch (error) {
    console.error(error.message);
}
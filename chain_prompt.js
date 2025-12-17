function toKebabCase(input) {
    // Step 1: Validate input
    if (typeof input !== 'string' || input.trim() === '') {
        throw new Error('Input must be a non-empty string.');
    }

    // Step 2: Trim and convert to lowercase
    let kebabCaseString = input.trim().toLowerCase();

    // Step 3: Replace spaces and underscores with hyphens
    kebabCaseString = kebabCaseString.replace(/[\s_]+/g, '-');

    // Step 4: Remove non-alphanumeric characters except hyphens
    kebabCaseString = kebabCaseString.replace(/[^a-z0-9-]/g, '');

    // Step 5: Return the final kebab-case string
    return kebabCaseString;
}

// Example inputs and outputs
console.log(toKebabCase("Hello World")); // "hello-world"
console.log(toKebabCase("This_is_a_test")); // "this-is-a-test"
console.log(toKebabCase("JavaScript & Coding!")); // "javascript-coding"
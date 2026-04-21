/**
 * STEP 2: Convert Variables (var → let/const)
 * We use 'const' for values that won't change and 'let' for counters.
 */
const appTitle = "Project Modernizer";
let totalOperations = 0;

/**
 * STEP 5: Apply Default Parameters
 * Added a default value for 'role' in case it isn't provided.
 */
const createUser = (firstName, lastName, role = "Guest") => {
    totalOperations++;
    return {
        firstName,
        lastName,
        role,
        timestamp: new Date().toLocaleTimeString()
    };
};

/**
 * STEP 3: Convert Functions to Arrow Functions
 * STEP 4: Use Template Literals
 * STEP 5: Apply Destructuring
 */
const logUserDetails = (user) => {
    // Destructuring: Extracting properties directly from the object
    const { firstName, lastName, role, timestamp } = user;

    // Template Literals: Using backticks instead of string concatenation (+)
    console.log(`--- ${appTitle} Log ---`);
    console.log(`User: ${firstName} ${lastName}`);
    console.log(`Access Level: ${role}`);
    console.log(`Log Time: ${timestamp}`);
    console.log(`------------------------`);
};

/**
 * STEP 5: Apply Spread Operator
 * Using '...' to merge settings into a new object without mutating the original.
 */
const baseConfig = { theme: "dark", notifications: true };
const newUser = createUser("Jane", "Doe", "Administrator");

// Combine user data and configuration using the Spread Operator
const fullProfile = { ...newUser, ...baseConfig };

// Execution and Verification
logUserDetails(fullProfile);
console.log(`Total Operations Performed: ${totalOperations}`);
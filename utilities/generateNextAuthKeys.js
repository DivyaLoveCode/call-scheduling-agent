// File: generateNextAuthKeys.js

const crypto = require("crypto");

// Function to generate a random string of specified length
const generateRandomString = (length) => {
  return crypto.randomBytes(length).toString("hex");
};

// Generate the keys
const NEXTAUTH_SECRET = generateRandomString(32); // 32 bytes = 64 hex characters
const NEXTAUTH_SIGNINKEY = generateRandomString(32); // 32 bytes = 64 hex characters
const NEXTAUTH_ENCRYPTIONKEY = generateRandomString(32); // 32 bytes = 64 hex characters

// Output the keys
console.log("NEXTAUTH_SECRET:", NEXTAUTH_SECRET);
console.log("NEXTAUTH_SIGNINKEY:", NEXTAUTH_SIGNINKEY);
console.log("NEXTAUTH_ENCRYPTIONKEY:", NEXTAUTH_ENCRYPTIONKEY);

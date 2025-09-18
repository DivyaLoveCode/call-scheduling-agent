/**
 * Validates required environment variables and throws an error if any are missing.
 */
export const validateEnvVars = () => {
  const requiredVars = [
    "NEXTAUTH_URL",
    "NEXTAUTH_SECRET",
    "SITE_URL",
    "IMAGE_PATTERNS",
    "IMAGE_PATHNAMES",
  ];

  requiredVars.forEach((varName) => {
    if (!process.env[varName]) {
      throw new Error(`Missing required environment variable: ${varName}`);
    }
  });
};

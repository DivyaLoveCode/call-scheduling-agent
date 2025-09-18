const parseRemotePatterns = () => {
  if (
    process.env.NODE_ENV &&
    process.env.IMAGE_PATTERNS &&
    process.env.IMAGE_PATHNAMES
  ) {
    try {
      const protocolsAndHostnames = process.env.IMAGE_PATTERNS.split(",").map(
        (url) => {
          if (!url.includes("://")) {
            throw new Error(
              `Invalid format in IMAGE_PATTERNS: "${url}". Expected format is 'protocol://hostname'.`
            );
          }
          const [protocol, hostname] = url.split("://");
          if (!protocol || !hostname) {
            throw new Error(
              `Invalid protocol or hostname in IMAGE_PATTERNS: "${url}".`
            );
          }
          return { protocol, hostname };
        }
      );

      const pathnames = process.env.IMAGE_PATHNAMES.split(",");

      // Combine protocol/hostname with pathname
      return protocolsAndHostnames.map((entry, index) => ({
        ...entry,
        pathname: pathnames[index] || "**", // Default to wildcard pathname if not specified
      }));
    } catch (error) {
      console.error("[Next.js Config Error]:", error.message);
      return []; // Return an empty array to avoid breaking the app
    }
  }
};
module.exports = { parseRemotePatterns };


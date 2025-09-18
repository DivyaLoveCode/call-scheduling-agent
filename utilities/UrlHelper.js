// Checks if a string is a valid URL
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

// Converts URLs in text to clickable links
export const convertUrlsToLinks = (text) => {
  const urlPattern =
    /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/gi;
  return text.replace(
    urlPattern,
    '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  );
};

// Constructs site URLs based on environment variables and page parameters
export const getSiteUrl = async (pageParams) => {
  const siteUrl = process.env.SITE_URL || ""; // Ensure fallback value
  const company = pageParams.company || ""; // Ensure fallback value
  const newSiteUrl = [siteUrl, company].filter(Boolean).join("/"); // Join and filter out empty values
  return {
    siteUrl,
    company,
    newSiteUrl,
  };
};

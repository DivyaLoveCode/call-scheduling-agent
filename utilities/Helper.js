// Capitalizes the first letter of a string
export function ucFirst(string) {
  return string ? string.charAt(0).toUpperCase() + string.slice(1) : "";
}

// Removes an object with a specific ID from an array
export function removeObjectWithId(arr, id) {
  const objWithIdIndex = arr.findIndex((obj) => obj.id === id);
  if (objWithIdIndex !== -1) {
    arr.splice(objWithIdIndex, 1);
  }
  return arr;
}

// Waits for a specified amount of time
export async function wait(time = 3000) {
  await new Promise((resolve) => setTimeout(resolve, time));
}

// Converts FormData to a cURL command
export const formDataToCurl = (formData, url = "", method = "POST") => {
  const entries = Array.from(formData.entries());
  const curlCommand = [
    `curl -X ${method.toUpperCase()}`,
    `"${url ?? process.env.API_URL}"`,
  ];

  entries.forEach(([key, value]) => {
    // Escape value if necessary
    curlCommand.push(`-F "${key}=${value}"`);
  });
  console.log(curlCommand.join(" "));
  return curlCommand.join(" ");
};

export const dataToCurl = (data, url = "/api/endpoint", method = "POST") => {
  const methodFlag = `-X ${method.toUpperCase()}`;
  const urlFlag = `"${url}"`;
  const parts = ["curl", methodFlag, urlFlag];

  if (data instanceof FormData) {
    // multipart/form-data
    for (const [key, value] of data.entries()) {
      parts.push(`-F "${key}=${value}"`);
    }
  } else if (
    data !== null &&
    typeof data === "object" &&
    !Array.isArray(data)
  ) {
    // JSON payload
    const json = JSON.stringify(data);
    parts.push(`-H "Content-Type: application/json"`);
    // wrap in single‐quotes so double‐quotes inside JSON are safe
    parts.push(`-d '${json}'`);
  } else {
    // fallback for raw strings or arrays
    const payload = typeof data === "string" ? data : JSON.stringify(data);
    parts.push(`-d '${payload}'`);
  }

  const cmd = parts.join(" ");
  console.log(cmd);
  return cmd;
};

// Converts a JSON string to a JavaScript object
export function convertStringToJson(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Invalid JSON string:", error.message);
    return null; // Return null if parsing fails
  }
}

export function parseAbsInt(value) {
  if (typeof value === "string" || typeof value === "number") {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed)) {
      return Math.abs(parsed);
    }
  }
  return null;
}

/**
 * Generates initials from a full name.
 * - Uses first letter of up to two words.
 * - Falls back to first two characters if single word.
 */
export function getInitials(fullName = "") {
  const parts = fullName.split(" ").filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return parts
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

export function parseAmount(value, fallback = "0.00") {
  let amount = 0;

  if (typeof value === "number") {
    amount = isNaN(value) ? parseFloat(fallback) : value;
  } else if (typeof value === "string") {
    const numeric = parseFloat(value);
    amount = isNaN(numeric) ? parseFloat(fallback) : numeric;
  } else {
    amount = parseFloat(fallback);
  }

  return amount.toFixed(2);
}

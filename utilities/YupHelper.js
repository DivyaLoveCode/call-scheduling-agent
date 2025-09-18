import * as Yup from "yup";

// Aneesh Start
function maxFileSize(maxSizeInMegaByte = 5, message) {
  return this.test(
    "fileSize",
    message || `Maximum file size: ${maxSizeInMegaByte}MB`,
    function (value) {
      const { path, createError } = this;
      if (!value) return true; // If there's no file, skip validation
      const files = Array.isArray(value) ? value : [value];
      for (let file of files) {
        if (file.size > maxSizeInMegaByte * 1024 * 1024) {
          return createError({ path, message });
        }
      }
      return true;
    }
  );
}

// Min File Size Validation
function minFileSize(minSizeInMegaByte = 0, message) {
  return this.test(
    "fileSize",
    message || `Minimum file size: ${minSizeInMegaByte}MB`,
    function (value) {
      const { path, createError } = this;
      if (!value) return true; // If there's no file, skip validation
      const files = Array.isArray(value) ? value : [value];
      for (let file of files) {
        if (file.size < minSizeInMegaByte * 1024 * 1024) {
          return createError({ path, message });
        }
      }
      return true;
    }
  );
}

// File MIME Type Validation
function fileMimeType(allowedTypes = ["image/jpeg", "image/png"], message) {
  return this.test(
    "fileType",
    message || `Allowed file types: ${allowedTypes.join(", ")}`,
    function (value) {
      const { path, createError } = this;
      if (!value) return true; // If there's no file, skip validation
      const files = Array.isArray(value) ? value : [value];
      for (let file of files) {
        console.log(file);
        if (!allowedTypes.includes(file.type)) {
          console.log(
            createError({ path, message }),
            "createError({ path, message })"
          );
          return createError({ path, message });
        }
      }
      return true;
    }
  );
}

// File Extension Validation
function fileExtension(allowedExtensions = ["jpg", "png"], message) {
  return this.test(
    "fileExtension",
    message || `Allowed file extensions: ${allowedExtensions.join(", ")}`,
    function (value) {
      const { path, createError } = this;
      if (!value) return true; // If there's no file, skip validation
      const files = Array.isArray(value) ? value : [value];
      for (let file of files) {
        if (!file.name) return createError({ path, message }); // Handle undefined file name
        const extension = file.name.split(".").pop();
        if (!allowedExtensions.includes(extension)) {
          return createError({ path, message });
        }
      }
      return true;
    }
  );
}

/**
 * Adds a custom strongPassword method to Yup.string.
 * @param {string} [message] - Custom error message.
 * @returns {Yup.StringSchema} Updated Yup string schema.
 */
function strongPassword(message) {
  return this.matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})/,
    message ||
      "Password must contain 8 or more characters with at least one of each: uppercase, lowercase, and number."
  );
}

// Aneesh End
Yup.addMethod(Yup.mixed, "maxFileSize", maxFileSize);
Yup.addMethod(Yup.array, "maxFileSize", maxFileSize);
Yup.addMethod(Yup.mixed, "minFileSize", minFileSize);
Yup.addMethod(Yup.mixed, "fileMimeType", fileMimeType);
Yup.addMethod(Yup.array, "fileMimeType", fileMimeType);
Yup.addMethod(Yup.mixed, "fileExtension", fileExtension);
Yup.addMethod(Yup.string, "strongPassword", strongPassword);

// Customize the default error message
Yup.setLocale({
  mixed: {
    // fallback for any schema if no other message matches
    default: "Invalid value.",
    required: "This field is required.",
    // handles .typeError(...) and wrong‐type in number(), date(), etc.
    notType: "This field is required.",
  },
  string: {
    email: "Please enter a valid email address.",
    min: ({ min }) => `Must be at least ${min} characters long.`,
    max: ({ max }) => `Cannot be longer than ${max} characters.`,
  },
  number: {
    min: ({ min }) => `Must be greater than or equal to ${min}.`,
    max: ({ max }) => `Must be less than or equal to ${max}.`,
    moreThan: ({ more }) => `Must be greater than ${more}.`,
    positive: "Must be a positive number.",
    negative: "Must be a negative number.",
    integer: "Must be an integer.",
  },
  array: {
    min: ({ min }) => `Must have at least ${min} item${min > 1 ? "s" : ""}.`,
    max: ({ max }) => `Must have at most ${max} item${max > 1 ? "s" : ""}.`,
  },
});

export default Yup;

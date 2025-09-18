export default function useScheduleValidation({ date, timezone, fileData }) {
  const validateFields = () => {
    const now = new Date();

    if (!(date instanceof Date) || isNaN(date.getTime())) {
      return { isValid: false, message: "❌ Valid date is required." };
    }

    if (!timezone || typeof timezone !== 'string') {
      return { isValid: false, message: "❌ Timezone is required." };
    }

    if (!Array.isArray(fileData) || fileData.length === 0) {
      return { isValid: false, message: "❌ Upload a valid file." };
    }

    const isPast = date.getTime() < now.getTime();
    console.log('[validateFields]', {
      date,
      isPast,
      now,
    });

    if (isPast) {
      return { isValid: false, message: "❌ Select a future date/time." };
    }

    return { isValid: true, message: "" };
  };

  return { validateFields };
}

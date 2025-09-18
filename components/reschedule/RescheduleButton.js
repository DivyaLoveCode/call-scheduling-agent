// components/reschedule/RescheduleButton.jsx
'use client';

export default function RescheduleButton({ disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded text-white ${
        disabled
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-green-600 hover:bg-green-500'
      }`}
    >
      Reschedule
    </button>
  );
}

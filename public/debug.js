// public/debug.js
window.debugRun = () => {
  const d = new Date('2025-07-18T11:00:00+05:30');
  const tz = 'Asia/Tokyo';
  const utc = window.debugdateObjToUTC(d, tz);
  console.log('🧭 dateObjToUTC result:', utc);
  const nextSlot = window.debugNextValidUtcSlot(utc, tz);
  console.log('📅 nextValidUtcSlot result:', nextSlot);
};

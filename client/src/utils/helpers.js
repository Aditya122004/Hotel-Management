/** Format a number as Indian Rupees */
export const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN');

/** Pad an ID with prefix, e.g. pad(3, 'BK') → 'BK003' */
export const pad = (n, prefix, len = 3) =>
  `${prefix}${String(n).padStart(len, '0')}`;

/** Generate a unique ID */
export const uid = () => Date.now() + Math.random();

/** Calculate nights between two date strings */
export const calcNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const nights = Math.ceil(
    (new Date(checkOut) - new Date(checkIn)) / 86_400_000
  );
  return nights > 0 ? nights : 0;
};

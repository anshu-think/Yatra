const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value: string) {
  return value.length <= 254 && EMAIL.test(value);
}

/** India mobile: 10 digits, optional +91 or 91 prefix. Length only. */
export function isIndiaPhone(value: string) {
  const compact = value.replace(/[\s-]/g, "");
  if (compact.startsWith("+91")) return /^\+91\d{10}$/.test(compact);
  if (compact.startsWith("91") && compact.length === 12) return /^91\d{10}$/.test(compact);
  return /^\d{10}$/.test(compact);
}

export function isPinCode(value: string) {
  return /^\d{6}$/.test(value);
}

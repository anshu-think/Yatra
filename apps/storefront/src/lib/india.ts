/**
 * Current subdivisions of India.
 * Source checked this run: Unicode CLDR validity/subdivision.xml, idStatus regular.
 * 36 codes. Deprecated aliases (not offered): IN-CT, IN-DD, IN-DN, IN-OR, IN-TG, IN-UT.
 * Names are the English forms without CLDR transliteration marks.
 * To confirm against the ISO OBP page if a code changes.
 */
export const INDIA_SUBDIVISIONS: { code: string; name: string }[] = [
  { code: "IN-AN", name: "Andaman and Nicobar Islands" },
  { code: "IN-AP", name: "Andhra Pradesh" },
  { code: "IN-AR", name: "Arunachal Pradesh" },
  { code: "IN-AS", name: "Assam" },
  { code: "IN-BR", name: "Bihar" },
  { code: "IN-CG", name: "Chhattisgarh" },
  { code: "IN-CH", name: "Chandigarh" },
  { code: "IN-DH", name: "Dadra and Nagar Haveli and Daman and Diu" },
  { code: "IN-DL", name: "Delhi" },
  { code: "IN-GA", name: "Goa" },
  { code: "IN-GJ", name: "Gujarat" },
  { code: "IN-HP", name: "Himachal Pradesh" },
  { code: "IN-HR", name: "Haryana" },
  { code: "IN-JH", name: "Jharkhand" },
  { code: "IN-JK", name: "Jammu and Kashmir" },
  { code: "IN-KA", name: "Karnataka" },
  { code: "IN-KL", name: "Kerala" },
  { code: "IN-LA", name: "Ladakh" },
  { code: "IN-LD", name: "Lakshadweep" },
  { code: "IN-MH", name: "Maharashtra" },
  { code: "IN-ML", name: "Meghalaya" },
  { code: "IN-MN", name: "Manipur" },
  { code: "IN-MP", name: "Madhya Pradesh" },
  { code: "IN-MZ", name: "Mizoram" },
  { code: "IN-NL", name: "Nagaland" },
  { code: "IN-OD", name: "Odisha" },
  { code: "IN-PB", name: "Punjab" },
  { code: "IN-PY", name: "Puducherry" },
  { code: "IN-RJ", name: "Rajasthan" },
  { code: "IN-SK", name: "Sikkim" },
  { code: "IN-TN", name: "Tamil Nadu" },
  { code: "IN-TR", name: "Tripura" },
  { code: "IN-TS", name: "Telangana" },
  { code: "IN-UK", name: "Uttarakhand" },
  { code: "IN-UP", name: "Uttar Pradesh" },
  { code: "IN-WB", name: "West Bengal" },
];

export function isIndiaSubdivision(code: string) {
  return INDIA_SUBDIVISIONS.some((item) => item.code === code);
}

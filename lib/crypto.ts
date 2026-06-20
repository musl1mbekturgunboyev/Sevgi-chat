import CryptoJS from "crypto-js";

/**
 * Bu yerda xabarlar "secret" (maxfiy kalit so'z) asosida AES bilan shifrlanadi.
 * Maxfiy kalit so'z faqat brauzerda ishlatiladi va hech qachon serverga/bazaga
 * yuborilmaydi — shuning uchun ma'lumotlar bazasini ko'rgan odam ham (masalan,
 * Supabase paneliga kirgan kishi) xabarlar matnini o'qiy olmaydi, faqat
 * shifrlangan matnni ko'radi.
 *
 * Kalit so'zni ikkalangiz oldindan kelishib oladi (masalan, faqat ikkalangiz
 * biladigan bir so'z yoki ibora) va birinchi kirishda saytga kiritasiz.
 */

export function encryptText(plainText: string, secret: string): string {
  return CryptoJS.AES.encrypt(plainText, secret).toString();
}

export function decryptText(cipherText: string, secret: string): string {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, secret);
    const result = bytes.toString(CryptoJS.enc.Utf8);
    if (!result) return "\u26A0\uFE0F Kalit so'z noto'g'ri \u2014 xabar o'qilmadi";
    return result;
  } catch (e) {
    return "\u26A0\uFE0F Kalit so'z noto'g'ri \u2014 xabar o'qilmadi";
  }
}

const SECRET_STORAGE_KEY = "sevgi-chat-secret";

export function saveSecretLocally(secret: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SECRET_STORAGE_KEY, secret);
}

export function loadSecretLocally(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(SECRET_STORAGE_KEY);
}

export function clearSecretLocally() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SECRET_STORAGE_KEY);
}

const NAME_STORAGE_KEY = "sevgi-chat-name";

export function saveNameLocally(name: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(NAME_STORAGE_KEY, name);
}

export function loadNameLocally(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(NAME_STORAGE_KEY);
}

export function clearNameLocally() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(NAME_STORAGE_KEY);
}

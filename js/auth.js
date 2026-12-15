// SHA-256 hash of "cyber2026" — replace with your own hash!
const PASSCODEHASH = "581abaf0c386fe78d7a2470bbbf4cb788753c0b567f3c2577292b942deab107b";
const AUTHKEY = "secondbrainauth";

export async function hashText(text) {
  const data = new TextEncoder().encode(text);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyPasscode(input) {
  const hashed = await hashText(input.trim());
  if (hashed === PASSCODEHASH) {
    sessionStorage.setItem(AUTHKEY, "granted");
    return true;
  }
  return false;
}

export function requireAuth() {
  if (sessionStorage.getItem(AUTHKEY) !== "granted") {
    window.location.href = "index.html";
  }
}

export function lockVault() {
  sessionStorage.removeItem(AUTHKEY);
  window.location.href = "../index.html";
}

/**
 * @fileoverview RSA arithmetic utilities. NOT cryptographically secure — teaching only.
 */

/**
 * Fast modular exponentiation (square-and-multiply).
 * @param {number} base
 * @param {number} exponent
 * @param {number} modulus
 * @returns {number}
 */
export function modPow(base, exponent, modulus) {
  if (modulus === 1) return 0;
  let result = 1;
  base = base % modulus;
  while (exponent > 0) {
    if (exponent % 2 === 1) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent = Math.floor(exponent / 2);
  }
  return result;
}

/** C = M^e mod n */
export function encryptChar(charCode, e, n) { return modPow(charCode, e, n); }

/** M = C^d mod n */
export function decryptChar(cipherNum, d, n) { return modPow(cipherNum, d, n); }

/** Encrypt string → array of ciphertext numbers */
export function encryptMessage(message, e, n) {
  return [...message].map(c => encryptChar(c.charCodeAt(0), e, n));
}

/** Decrypt array of ciphertext numbers → string */
export function decryptMessage(cipherNums, d, n) {
  return cipherNums.map(c => String.fromCharCode(decryptChar(c, d, n))).join('');
}

/** Sign: S_i = M_i^d mod n for each char */
export function signMessage(message, d, n) {
  return [...message].map(c => modPow(c.charCodeAt(0), d, n));
}

/** Verify: recover M_i = S_i^e mod n */
export function verifySignature(signatureNums, e, n) {
  try {
    return signatureNums.map(s => String.fromCharCode(modPow(s, e, n))).join('');
  } catch { return ''; }
}

/** Validate all chars have code < n */
export function validateMessage(message, n) {
  const invalidChars = [...message].filter(c => c.charCodeAt(0) >= n);
  return { valid: invalidChars.length === 0, invalidChars };
}

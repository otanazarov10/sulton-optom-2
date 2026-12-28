// Mehmonlar yozgan ma'lumotni faqat admin o'qishi uchun shifrlash
// RSA-OAEP (ommaviy kalit) + AES-GCM (xabar uchun)
(function (global) {
  function b64ToBytes(s) {
    return Uint8Array.from(atob(String(s).replace(/\s/g, '')), c => c.charCodeAt(0));
  }
  function bytesToB64(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  async function encrypt(obj, publicKeyB64) {
    const pub = await crypto.subtle.importKey(
      'spki', b64ToBytes(publicKeyB64),
      { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']
    );
    const aesKey = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
    const raw = await crypto.subtle.exportKey('raw', aesKey);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const plain = new TextEncoder().encode(JSON.stringify(obj));
    const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, plain);
    const wrapped = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, pub, raw);
    const combined = new Uint8Array(iv.length + cipher.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(cipher), iv.length);
    return { k: bytesToB64(new Uint8Array(wrapped)), c: bytesToB64(combined) };
  }
  async function decrypt(bundle, privateKeyB64) {
    if (!bundle || !bundle.k || !bundle.c) return null;
    const priv = await crypto.subtle.importKey(
      'pkcs8', b64ToBytes(privateKeyB64),
      { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']
    );
    const raw = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, priv, b64ToBytes(bundle.k));
    const aesKey = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const combined = b64ToBytes(bundle.c);
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: combined.slice(0, 12) }, aesKey, combined.slice(12)
    );
    return JSON.parse(new TextDecoder().decode(plain));
  }
  global.SultonCrypto = { encrypt: encrypt, decrypt: decrypt };
})(window);

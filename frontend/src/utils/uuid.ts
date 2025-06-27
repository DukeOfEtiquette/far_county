export const uuid = (): string => {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  // Polyfill: generate RFC 4122 version 4 UUID
  let uuid = '',
    i = 0;
  for (i = 0; i < 36; i += 1) {
    if (i === 8 || i === 13 || i === 18 || i === 23) {
      uuid += '-';
    } else if (i === 14) {
      uuid += '4';
    } else {
      const r = (Math.random() * 16) | 0; // 0..15
      const v = i === 19 ? (r & 0x3) | 0x8 : r;
      uuid += v.toString(16);
    }
  }
  return uuid;
};

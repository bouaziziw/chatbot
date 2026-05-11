/// <reference types="node" />

import '@testing-library/jest-dom';
import nodeCrypto from 'crypto';

if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', {
    value: {
      randomUUID: () => nodeCrypto.randomUUID(),
      getRandomValues: <T extends ArrayBufferView>(arr: T): T =>
        nodeCrypto.getRandomValues(arr),
    },
    writable: true,
    configurable: true,
  });
}

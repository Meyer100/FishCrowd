// src/utils/deviceId.ts
import * as SecureStore from 'expo-secure-store';

// Small UUID helper (works on modern RN/Expo with global crypto)
function makeUuid() {
  // If randomUUID exists, use it
  // @ts-ignore
  if (global.crypto?.randomUUID) return global.crypto.randomUUID();
  // Fallback: simple RFC4122 v4-ish generator
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const KEY = 'fc_persistent_device_id';

export async function getPersistentDeviceId(): Promise<string> {
  try {
    const existing = await SecureStore.getItemAsync(KEY, {
      // iOS only options are fine; Android just ignores them
      keychainService: 'fishcrowd.device',
    });
    if (existing) return existing;

    const id = makeUuid();
    await SecureStore.setItemAsync(KEY, id, {
      keychainService: 'fishcrowd.device',
      // iOS: keep when device is locked; you can change accessibility if needed
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
    return id;
  } catch {
    // Last‑chance fallback (not persistent across reinstall if SecureStore fails)
    return makeUuid();
  }
}

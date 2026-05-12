import { describe, it, expect } from "vitest";
import zh from "./zh.json";
import en from "./en.json";

function getKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...getKeys(value as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys;
}

describe("i18n message parity", () => {
  const zhKeys = new Set(getKeys(zh as unknown as Record<string, unknown>));
  const enKeys = new Set(getKeys(en as unknown as Record<string, unknown>));

  it("en has all zh keys", () => {
    const missing = [...zhKeys].filter((k) => !enKeys.has(k));
    expect(missing, `Missing in en: ${missing.join(", ")}`).toEqual([]);
  });

  it("zh has all en keys", () => {
    const missing = [...enKeys].filter((k) => !zhKeys.has(k));
    expect(missing, `Missing in zh: ${missing.join(", ")}`).toEqual([]);
  });
});

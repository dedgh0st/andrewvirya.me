export const guidelines = [
  {
    label: "At least 12 characters",
    test: (value: string) => value.length >= 12,
  },
  {
    label: "One uppercase letter",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    label: "One lowercase letter",
    test: (value: string) => /[a-z]/.test(value),
  },
  { label: "One digit", test: (value: string) => /\d/.test(value) },
  { label: "One symbol", test: (value: string) => /[^A-Za-z0-9]/.test(value) },
  {
    label: "No 3+ repeated characters",
    test: (value: string) => {
      const characters = Array.from(value);
      return !characters.some(
        (character, index) =>
          index >= 2 &&
          character === characters[index - 1] &&
          character === characters[index - 2],
      );
    },
  },
];

export type CheckResult =
  | { kind: "found"; count: number }
  | { kind: "clean" }
  | { kind: "error"; message: string };

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export async function checkExposure(
  password: string,
  signal: AbortSignal,
): Promise<CheckResult> {
  const digest = await crypto.subtle.digest(
    "SHA-1",
    new TextEncoder().encode(password),
  );
  const hash = toHex(new Uint8Array(digest));
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);
  const response = await fetch(
    `https://api.pwnedpasswords.com/range/${prefix}`,
    {
      method: "GET",
      headers: { "Add-Padding": "true" },
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`The breach service returned HTTP ${response.status}.`);
  }

  const matchingLine = (await response.text())
    .split(/\r?\n/)
    .map((line) => line.trim().split(":"))
    .find(
      ([candidate, count]) =>
        candidate?.toUpperCase() === suffix &&
        Number.parseInt(count ?? "", 10) > 0,
    );

  const count = Number.parseInt(matchingLine?.[1] ?? "", 10);
  return count > 0 ? { kind: "found", count } : { kind: "clean" };
}

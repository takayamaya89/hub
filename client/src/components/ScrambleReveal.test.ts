import { describe, expect, it } from "vitest";
import { getScrambleFrame } from "./ScrambleReveal";

describe("getScrambleFrame", () => {
  it("keeps revealed characters and spaces while filling only the signal window", () => {
    const frame = getScrambleFrame("PROMPT HUB", 3, () => 0);

    expect(frame.slice(0, 3)).toBe("PRO");
    expect(frame[6]).toBe(" ");
    expect(frame).toHaveLength("PROMPT HUB".length);
  });

  it("preserves the final readable string when all characters are revealed", () => {
    expect(getScrambleFrame("HUB", 3, () => 0)).toBe("HUB");
  });
});

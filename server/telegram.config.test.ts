import { describe, expect, it } from "vitest";

describe("Telegram bot configuration", () => {
  it("has a structurally valid server configuration", () => {
    expect(process.env.TELEGRAM_BOT_TOKEN).toMatch(/^\d+:[A-Za-z0-9_-]+$/);
    expect(process.env.TELEGRAM_CHAT_ID).toMatch(/^\d+$/);
  });
});

describe.runIf(process.env.RUN_EXTERNAL_TELEGRAM_TESTS === "true")("Telegram API reachability", () => {
  it("accepts the configured bot token", async () => {
    const token = process.env.TELEGRAM_BOT_TOKEN;

    expect(token).toBeTruthy();

    const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
    const payload = await response.json() as { ok: boolean; result?: { id: number; is_bot: boolean } };

    expect(response.ok).toBe(true);
    expect(payload.ok).toBe(true);
    expect(payload.result?.is_bot).toBe(true);
    expect(payload.result?.id).toBeTypeOf("number");
  }, 15_000);

  it("can access the configured recipient chat", async () => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    expect(token).toBeTruthy();
    expect(chatId).toMatch(/^\d+$/);

    const response = await fetch(
      `https://api.telegram.org/bot${token}/getChat?chat_id=${encodeURIComponent(chatId!)}`,
    );
    const payload = await response.json() as { ok: boolean; result?: { id: number } };

    expect(response.ok).toBe(true);
    expect(payload.ok).toBe(true);
    expect(payload.result?.id).toBe(Number(chatId));
  }, 15_000);
});

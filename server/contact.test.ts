import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe("contact.sendQuestion", () => {
  it("formats and delivers a valid question to the configured Telegram chat", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    global.fetch = fetchMock;
    const caller = appRouter.createCaller({} as never);

    await expect(caller.contact.sendQuestion({
      name: "Анна",
      contact: "@annamaya",
      question: "Хочу уточнить, есть ли обучение для новичков?",
    })).resolves.toEqual({ success: true });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, request] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(request.body as string)).toMatchObject({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: expect.stringContaining("Анна"),
    });
  });

  it("rejects an overly short question before delivery", async () => {
    const caller = appRouter.createCaller({} as never);

    await expect(caller.contact.sendQuestion({
      name: "Анна",
      contact: "@anna",
      question: "Коротко",
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("rejects a contact that is not a Telegram username, e-mail, or phone", async () => {
    const caller = appRouter.createCaller({} as never);

    await expect(caller.contact.sendQuestion({
      name: "Анна",
      contact: "просто текст",
      question: "Хочу уточнить, есть ли обучение для новичков?",
    })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });
});

import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

const contactSchema = z.string().trim().min(3, "Укажите способ связи").max(120, "Контакт слишком длинный").refine(
  (value) => /^(?:@[A-Za-z0-9_]{5,32}|[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s().-]{7,20})$/.test(value),
  "Укажите Telegram (@username), e-mail или телефон",
);

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  contact: router({
    sendQuestion: publicProcedure
      .input(z.object({
        name: z.string().trim().min(2, "Укажите имя").max(80, "Имя слишком длинное"),
        contact: contactSchema,
        question: z.string().trim().min(10, "Напишите вопрос чуть подробнее").max(1_500, "Вопрос слишком длинный"),
      }))
      .mutation(async ({ input }) => {
        const token = process.env.TELEGRAM_BOT_TOKEN;
        const chatId = process.env.TELEGRAM_CHAT_ID;

        if (!token || !chatId) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Форма временно недоступна. Попробуйте написать в Telegram.",
          });
        }

        const text = [
          "✳ НОВЫЙ ВОПРОС / PROMPT HUB",
          "",
          `Имя: ${input.name}`,
          `Контакт: ${input.contact}`,
          "",
          "Вопрос:",
          input.question,
        ].join("\n");

        try {
          const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
          });
          const result = await response.json() as { ok: boolean };

          if (!response.ok || !result.ok) {
            throw new Error("Telegram did not accept the message");
          }
        } catch (error) {
          console.error("Failed to deliver contact question to Telegram", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Не удалось отправить вопрос. Пожалуйста, попробуйте ещё раз.",
          });
        }

        return { success: true } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;

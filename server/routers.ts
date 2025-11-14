import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";

const ALADHAN_API_BASE = "https://api.aladhan.com/v1";

// Fetch data from Aladhan API
async function fetchAladhanAPI(endpoint: string) {
  try {
    const response = await fetch(`${ALADHAN_API_BASE}${endpoint}`);
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch from Aladhan API: ${endpoint}`, error);
    throw error;
  }
}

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

  calendar: router({
    // Get current Islamic year
    getCurrentYear: publicProcedure.query(async () => {
      const data = await fetchAladhanAPI("/currentIslamicYear");
      return data;
    }),

    // Get current Islamic month
    getCurrentMonth: publicProcedure.query(async () => {
      const data = await fetchAladhanAPI("/currentIslamicMonth");
      return data;
    }),

    // Get Islamic calendar methods
    getMethods: publicProcedure.query(async () => {
      const data = await fetchAladhanAPI("/islamicCalendar/methods");
      return data;
    }),

    // Get Hijri holidays for a specific day and month
    getHolidays: publicProcedure
      .input(z.object({ day: z.number(), month: z.number() }))
      .query(async ({ input }) => {
        const data = await fetchAladhanAPI(`/hijriHolidays/${input.day}/${input.month}`);
        return data;
      }),

    // Get special days
    getSpecialDays: publicProcedure.query(async () => {
      const data = await fetchAladhanAPI("/specialDays");
      return data;
    }),

    // Get Islamic months list
    getMonths: publicProcedure.query(async () => {
      const data = await fetchAladhanAPI("/islamicMonths");
      return data;
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;

import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";

export const { handlers, auth } = NextAuth({
  trustHost: true,
  providers: [Discord({ issuer: "https://discord.com" })],
});

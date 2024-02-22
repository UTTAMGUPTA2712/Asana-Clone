import type { NextAuthConfig } from "next-auth";
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  trustHost: true,
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const onLoginPage = nextUrl.pathname === "/";
      if (!isLoggedIn) return false;
      if (isLoggedIn && onLoginPage) {
        return Response.redirect(
          `${new URL(`${nextUrl.basePath}/dashboard`, nextUrl)}`
        );
      }
      return true;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;

import type { NextAuthConfig } from "next-auth";

// Config "leve" (sem imports pesados de DB/bcrypt) — usável no proxy.ts,
// que roda em runtime restrito (edge).
export const authConfig: NextAuthConfig = {
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request }) {
      const isLoginPage = request.nextUrl.pathname === "/admin/login";
      const isAdminArea = request.nextUrl.pathname.startsWith("/admin");
      if (isLoginPage) return true;
      if (isAdminArea) return !!auth?.user;
      return true;
    },
  },
  providers: [], // preenchido em auth.ts
};

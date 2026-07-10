import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@prisma/client";
import path from "path";

function getDb() {
  const adapter = new PrismaLibSql({ url: `file:${path.join(process.cwd(), "dev.db")}` });
  return new PrismaClient({ adapter });
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "E-posta", type: "email" },
        password: { label: "Şifre", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const db = getDb();
        try {
          const user = await db.user.findUnique({
            where: { email: credentials.email as string },
          });
          if (!user) return null;
          const valid = await bcrypt.compare(
            credentials.password as string,
            user.password
          );
          if (!valid) return null;
          return { id: user.id, name: user.name, email: user.email, role: user.role };
        } finally {
          await db.$disconnect();
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as { role?: string }).role;
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as { role?: string }).role = token.role as string;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
});

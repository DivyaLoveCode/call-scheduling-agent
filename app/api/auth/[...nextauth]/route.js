// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@lib/prisma";
import bcrypt from "bcryptjs";          // you already had this
import { compare } from "@lib/hash";    // optional: centralised helper

export const authOptions = {
  adapter: PrismaAdapter(prisma),

  providers: [
    

    /* ────── Username + Password (Credentials) ──── */
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
  if (!credentials?.username || !credentials?.password) return null;

  const user = await prisma.user.findUnique({
    where: { username: credentials.username },
  });
  if (!user || !user.password) return null;

  const valid = await bcrypt.compare(credentials.password, user.password);
  if (!valid) return null;

  const isAdminLogin = credentials?.isAdmin === 'true';

  // Block user login via admin form
  if (isAdminLogin && user.role !== 'superadmin') return null;

  // Optional: block admin login via user form
  if (!isAdminLogin && user.role === 'superadmin') return null;

  const settings = await prisma.userSettings.findUnique({
    where: { userId: user.id },
  });

  return {
    id: user.id.toString(),
    name: user.username,
    email: user.email,
    username: user.username,
    role: user.role,
    settings,
  };
},
    }),
  ],

      /*async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

       
        const user = await prisma.user.findUnique({
          where: { username: credentials.username },
        });
        if (!user || !user.password) return null;

        const valid = await bcrypt.compare(
          credentials.password,
          user.password,
        ); // or compare() helper
        if (!valid) return null;

      
        const settings = await prisma.userSettings.findUnique({
          where: { userId: user.id },
        });

       
        return {
          id: user.id.toString(),
          name: user.username,
          email: user.email,
          username: user.username,
          settings,                 // ⭐ new: settings attached
        };
      },
    }),
  ],*/

  session: {
    strategy: "jwt",
  },

  callbacks: {
    /* ⬇ Put full user (incl. settings) into the JWT on first login */
    async jwt({ token, user }) {
      if (user) token.user = user;   // ← writes once at login
      return token;
    },

    /* ⬇ Expose token.user to the client session */
    async session({ session, token }) {
      if (token?.user) session.user = token.user;
      return session;
    },
  },

  pages: {
    signIn: "/auth/signin",          // keep your custom sign-in page
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

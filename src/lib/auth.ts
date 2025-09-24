// src/lib/auth.ts
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: AuthOptions = {
  // We use JWTs for session management.
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user && typeof (user as { id?: unknown }).id !== "undefined") {
        (token as { id?: unknown }).id = (user as { id?: unknown }).id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: unknown }).id = (token as { id?: unknown })
          .id as string | undefined;
      }
      return session;
    },
  },
  // We are defining only one authentication provider: username and password.
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        // The 'login' field can be either the user's email or username.
        login: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // This is the core logic that runs when a user tries to log in.

        // 1. Basic validation to ensure we have the credentials.
        if (!credentials?.login || !credentials.password) {
          return null;
        }

        // 2. Find the user in the database by either their email or username.
        const user = await prisma.user.findFirst({
          where: {
            OR: [{ email: credentials.login }, { username: credentials.login }],
          },
        });

        // 3. If no user is found, or they don't have a password set, deny login.
        if (!user || !user.hashedPassword) {
          return null;
        }

        // 4. Compare the provided password with the stored hashed password.
        const isPasswordCorrect = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        );

        if (isPasswordCorrect) {
          // 5. If the password is correct, return the user object.
          // IMPORTANT: Never return the password hash.
          const { hashedPassword, ...userWithoutPassword } = user;
          return { ...userWithoutPassword };
        }

        // 6. If the password is not correct, deny login.
        return null;
      },
    }),
  ],
  // Define the custom login page URL.
  pages: {
    signIn: "/login",
  },
  // **IMPORTANT**: You must set NEXTAUTH_SECRET in your .env (used by API & middleware)
  // Generate one with `openssl rand -base64 32`
  secret: process.env.NEXTAUTH_SECRET,
};

// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// This is the handler that connects Next-Auth to our configuration.
const handler = NextAuth(authOptions);

// Next-Auth needs to handle both GET and POST requests.
export { handler as GET, handler as POST };

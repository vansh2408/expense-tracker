// src/types/next-auth.d.ts
import { DefaultSession } from "next-auth";

// Extend the built-in session types
declare module "next-auth" {
  /**
   * The shape of the user object in the session.
   * We added our custom properties like "id" to the default type.
   */
  interface Session {
    user: {
      id: string; // Add your custom property here
      // You can also add other properties you want to be available in the session
      // username: string;
    } & DefaultSession["user"]; // Keep the default properties
  }

  /**
   * The shape of the user object returned from the `authorize` callback.
   * This is what is initially put into the JWT.
   */
  interface User {
    id: string;
    // Add any other properties you expect from your database user
  }
}

// src/lib/prisma.ts
import { PrismaClient } from "@prisma/client";

// This is a special TypeScript feature to declare a variable on the global scope.
declare global {
  // We use `var` here because `let` and `const` have block-scoping rules
  // that don't work with this global declaration pattern.
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// This logic prevents creating new PrismaClient instances during hot-reloading in development.
// In production, this check doesn't run, and a single instance is created.
export const prisma =
  global.prisma ||
  new PrismaClient({
    // Optional: Log all queries to the console during development
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "info", "warn", "error"]
        : [],
  });

// If we're not in production, we assign the new client instance to the global variable.
if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

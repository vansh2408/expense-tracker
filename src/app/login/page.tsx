// src/app/login/page.tsx
"use client"; // This directive marks this as a Client Component.

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const login = formData.get("login") as string;
    const password = formData.get("password") as string;

    // We use the signIn function from next-auth/react.
    const result = await signIn("credentials", {
      redirect: false, // We handle the redirect manually.
      login,
      password,
    });

    if (result?.error) {
      // If there's an error, display it to the user.
      setError("Invalid username/email or password.");
    } else {
      // If login is successful, redirect to the dashboard.
      router.push("/dashboard");
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6 card-border-thick">
        <h1 className="heading-section text-center">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login"
              className="block text-sm font-medium text-muted-foreground"
            >
              Email or Username
            </label>
            <input
              id="login"
              name="login"
              type="text"
              required
              className="w-full p-2 mt-1 rounded-md border bg-card text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors duration-200"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-muted-foreground"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full p-2 mt-1 rounded-md border bg-card text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors duration-200"
            />
          </div>
          {error && (
            <p className="text-danger text-sm font-semibold">{error}</p>
          )}
          <button
            type="submit"
            className="w-full btn btn-primary"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

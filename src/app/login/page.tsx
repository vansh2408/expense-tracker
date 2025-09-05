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
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login"
              className="block text-sm font-medium text-gray-300"
            >
              Email or Username
            </label>
            <input
              id="login"
              name="login"
              type="text"
              required
              className="w-full p-2 mt-1 bg-gray-700 border border-gray-600 rounded-md"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full p-2 mt-1 bg-gray-700 border border-gray-600 rounded-md"
            />
          </div>
          {error && (
            <p className="text-red-500 text-sm font-semibold">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold text-white"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

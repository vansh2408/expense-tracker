// src/app/signup/page.tsx
import { signup } from "./actions"; // We will create this action file next

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center">Create an Account</h1>

        {/* The magic of Server Actions: this form directly calls our server function */}
        <form action={signup} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-300"
            >
              Name (Optional)
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="w-full p-2 mt-1 bg-gray-700 border border-gray-600 rounded-md"
            />
          </div>
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-300"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full p-2 mt-1 bg-gray-700 border border-gray-600 rounded-md"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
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
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-md font-semibold text-white"
          >
            Sign Up
          </button>
        </form>
      </div>
    </main>
  );
}

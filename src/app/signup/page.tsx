// src/app/signup/page.tsx
import { signup } from "./actions"; // We will create this action file next

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6 card-border-thick">
        <h1 className="heading-section text-center">Create an Account</h1>

        {/* The magic of Server Actions: this form directly calls our server function */}
        <form action={signup} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-muted-foreground"
            >
              Name (Optional)
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="w-full p-2 mt-1 rounded-md border bg-card text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors duration-200"
            />
          </div>
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-muted-foreground"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full p-2 mt-1 rounded-md border bg-card text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors duration-200"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-muted-foreground"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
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
          <button
            type="submit"
            className="w-full btn btn-primary"
          >
            Sign Up
          </button>
        </form>
      </div>
    </main>
  );
}

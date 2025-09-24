// src/app/signup/page.tsx
import { SignupForm } from "./SignupForm";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6 card-border-thick">
        <h1 className="heading-section text-center">Create an Account</h1>
        <SignupForm />
      </div>
    </main>
  );
}

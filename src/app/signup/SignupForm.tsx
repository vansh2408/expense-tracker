// src/app/signup/SignupForm.tsx
"use client";

import { useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { signup, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="w-full btn btn-primary" disabled={pending}>
      {pending ? <Spinner /> : "Sign Up"}
    </button>
  );
}

export function SignupForm() {
  const [state, setState] = useState<FormState>({
    message: "",
    success: false,
  });

  useEffect(() => {
    if (state?.message) {
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  const router = useRouter();

  return (
    <form
      action={async (formData: FormData) => {
        try {
          const result = await signup(formData);
          setState(result);
          if (result.success) {
            // Show success message and redirect
            toast.success(result.message);
            router.push("/login");
          }
        } catch (error) {
          setState({
            message: "An error occurred during signup",
            success: false,
          });
        }
      }}
      className="space-y-4"
    >
      <div>
        <Label htmlFor="name">Name (Optional)</Label>
        <Input id="name" name="name" type="text" />
      </div>
      <div>
        <Label htmlFor="username">Username</Label>
        <Input id="username" name="username" type="text" required />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required />
      </div>
      <SubmitButton />
    </form>
  );
}

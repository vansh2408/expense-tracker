// src/app/signup/SignupForm.tsx
"use client";

import { useActionState } from "react"; // <-- CORRECTED IMPORT
import { useFormStatus } from "react-dom";
import { signup, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { useEffect } from "react";
import { toast } from "react-toastify";

const initialState: FormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="w-full btn btn-primary" disabled={pending}>
      {pending ? <Spinner /> : "Sign Up"}
    </button>
  );
}

export function SignupForm() {
  const [state, formAction] = useActionState(signup, initialState); // <-- CORRECTED HOOK NAME

  useEffect(() => {
    if (state?.message) {
      if (state.success) {
        toast.success(state.message);
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-4">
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

// src/app/income/IncomeForm.tsx
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { addIncome, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

const initialState: FormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="w-full btn btn-primary" disabled={pending}>
      {pending ? <Spinner /> : "Add Income"}
    </button>
  );
}

const getCurrentDateTimeLocal = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

export function IncomeForm() {
  const [state, formAction] = useActionState(addIncome, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
        formRef.current?.reset();
      } else {
        toast.error(state.message);
      }
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="source">Income Source</Label>
        <Input
          id="source"
          name="source"
          type="text"
          placeholder="e.g., Salary, Freelance Project"
          required
        />
      </div>
      <div>
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          name="amount"
          type="number"
          placeholder="e.g., 2500"
          required
          step="0.01"
        />
      </div>
      <div>
        <Label htmlFor="createdAt">Date</Label>
        <Input
          id="createdAt"
          name="createdAt"
          type="datetime-local"
          defaultValue={getCurrentDateTimeLocal()}
          required
        />
      </div>
      <SubmitButton />
    </form>
  );
}

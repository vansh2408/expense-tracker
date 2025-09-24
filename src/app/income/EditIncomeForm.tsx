// src/app/income/EditIncomeForm.tsx
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateIncome, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { Income } from "@prisma/client";
import { useRouter } from "next/navigation";

const initialState: FormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="w-full btn btn-primary" disabled={pending}>
      {pending ? <Spinner /> : "Update Income"}
    </button>
  );
}

const toLocalISOString = (date: Date) => {
  const tzoffset = new Date().getTimezoneOffset() * 60000; //offset in milliseconds
  const localISOTime = new Date(date.getTime() - tzoffset).toISOString().slice(0, -1);
  return localISOTime.slice(0, 16);
};

export function EditIncomeForm({ income }: { income: Income }) {
  const router = useRouter();
  const updateIncomeWithId = updateIncome.bind(null, income.id);
  const [state, formAction] = useActionState(updateIncomeWithId, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
        router.push("/income");
      } else {
        toast.error(state.message);
      }
    }
  }, [state, router]);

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
          defaultValue={income.source}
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
          defaultValue={income.amount}
        />
      </div>
      <div>
        <Label htmlFor="createdAt">Date</Label>
        <Input
          id="createdAt"
          name="createdAt"
          type="datetime-local"
          required
          defaultValue={toLocalISOString(income.createdAt)}
        />
      </div>
      <SubmitButton />
    </form>
  );
}

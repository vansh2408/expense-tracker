// src/app/expenses/EditExpenseForm.tsx
"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { updateExpense, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { toast } from "react-toastify";
import { Expense, Category } from "@prisma/client";
import { useRouter } from "next/navigation";

const initialState: FormState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="w-full btn btn-primary" disabled={pending}>
      {pending ? <Spinner /> : "Update Expense"}
    </button>
  );
}

const toLocalISOString = (date: Date) => {
  const tzoffset = new Date().getTimezoneOffset() * 60000; //offset in milliseconds
  const localISOTime = new Date(date.getTime() - tzoffset)
    .toISOString()
    .slice(0, -1);
  return localISOTime.slice(0, 16);
};

export function EditExpenseForm({
  expense,
  categories,
}: {
  expense: Expense;
  categories: Category[];
}) {
  const router = useRouter();
  const updateExpenseWithId = updateExpense.bind(null, expense.id);
  const [state, formAction] = useActionState(updateExpenseWithId, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
        router.push("/expenses");
      } else {
        toast.error(state.message);
      }
    }
  }, [state, router]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div>
        <Label htmlFor="amount">Amount Spent</Label>
        <Input
          id="amount"
          name="amount"
          type="number"
          required
          step="0.01"
          defaultValue={expense.amount}
        />
      </div>
      <div>
        <Label htmlFor="details">Details</Label>
        <Input
          id="details"
          name="details"
          type="text"
          required
          defaultValue={expense.details}
        />
      </div>
      <div>
        <Label htmlFor="categoryId">Category</Label>
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue={expense.categoryId}
          className="w-full p-2 mt-1 rounded-md border bg-card text-foreground"
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="createdAt">Date</Label>
        <Input
          id="createdAt"
          name="createdAt"
          type="datetime-local"
          required
          defaultValue={toLocalISOString(expense.createdAt)}
        />
      </div>
      <SubmitButton />
    </form>
  );
}

// src/app/expenses/ExpenseForm.tsx
"use client";

import { useActionState, useState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { addCategory, addExpense, FormState } from "./actions";
import { Input, Label } from "../components/ui/Form";
import { Spinner } from "../components/ui/Spinner";
import { toast } from "react-toastify";
import { Category } from "@prisma/client";

const initialCategoryState: FormState = {
  message: "",
  success: false,
};

const initialExpenseState: FormState = {
  message: "",
  success: false,
};

function AddCategoryForm({ onCategoryAdded }: { onCategoryAdded: () => void }) {
  const [state, formAction] = useActionState(addCategory, initialCategoryState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success(state.message);
        formRef.current?.reset();
        onCategoryAdded();
      } else {
        toast.error(state.message);
      }
    }
  }, [state, onCategoryAdded]);

  function SaveCategoryButton() {
    const { pending } = useFormStatus();
    return (
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? <Spinner /> : "Save Category"}
      </button>
    );
  }

  return (
    <div className="p-4 border rounded-md mt-2">
      <form ref={formRef} action={formAction} className="space-y-2">
        <Label htmlFor="name">New Category Name</Label>
        <Input id="name" name="name" type="text" required />
        <div className="flex space-x-2">
          <SaveCategoryButton />
          <button
            type="button"
            onClick={onCategoryAdded}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="w-full btn btn-primary"
      disabled={pending || disabled}
    >
      {pending ? <Spinner /> : "Add Expense"}
    </button>
  );
}

const getCurrentDateTimeLocal = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

export function ExpenseForm({ categories }: { categories: Category[] }) {
  const [state, formAction] = useActionState(addExpense, initialExpenseState);
  const formRef = useRef<HTMLFormElement>(null);
  const [showAddCategory, setShowAddCategory] = useState(false);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "__add_new__") {
      setShowAddCategory(true);
    } else {
      setShowAddCategory(false);
    }
  };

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
    <div className="space-y-4">
      <form ref={formRef} action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="amount">Amount Spent</Label>
          <Input
            id="amount"
            name="amount"
            type="number"
            placeholder="e.g., 50"
            required
            step="0.01"
            disabled={showAddCategory}
          />
        </div>
        <div>
          <Label htmlFor="details">Details</Label>
          <Input
            id="details"
            name="details"
            type="text"
            placeholder="e.g., Coffee with a friend"
            required
            disabled={showAddCategory}
          />
        </div>
        <div>
          <Label htmlFor="categoryId">Spent On (Category)</Label>
          <select
            id="categoryId"
            name="categoryId"
            required
            className="w-full p-2 mt-1 rounded-md border bg-card text-foreground"
            onChange={handleCategoryChange}
            disabled={showAddCategory}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
            <option value="__add_new__">-- Add New Category --</option>
          </select>
        </div>
        
        <div>
          <Label htmlFor="createdAt">Date</Label>
          <Input
            id="createdAt"
            name="createdAt"
            type="datetime-local"
            defaultValue={getCurrentDateTimeLocal()}
            required
            disabled={showAddCategory}
          />
        </div>
        <SubmitButton disabled={showAddCategory} />
      </form>
      {showAddCategory && <AddCategoryForm onCategoryAdded={() => setShowAddCategory(false)} />}
    </div>
  );
}

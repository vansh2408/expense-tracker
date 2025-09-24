// src/app/components/ui/DeleteButton.tsx
"use client";

import { useFormStatus } from "react-dom";
import { Spinner } from "./Spinner";

export function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-sm btn-danger" disabled={pending}>
      {pending ? <Spinner /> : "Delete"}
    </button>
  );
}

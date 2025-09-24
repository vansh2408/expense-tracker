// src/app/components/ui/DeleteButton.tsx
"use client";

import { useFormStatus } from "react-dom";
import { Spinner } from "./Spinner";
import React, { useState } from "react";

export function DeleteButton() {
  const { pending } = useFormStatus();
  const [showModal, setShowModal] = useState(false);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleCancel = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowModal(false);
  };

  const handleConfirm = (e: React.MouseEvent<HTMLButtonElement>) => {
    setShowModal(false);
    // Submit the form
    const form = (e.target as HTMLButtonElement).closest("form");
    if (form) {
      form.requestSubmit();
    }
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-sm btn-danger"
        disabled={pending}
        onClick={handleButtonClick}
      >
        {pending ? <Spinner /> : "Delete"}
      </button>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-card border border-border-default rounded-lg shadow-lg p-6 w-full max-w-xs text-center animate-fade-in">
            <h3 className="text-lg font-bold mb-2 text-danger">
              Confirm Deletion
            </h3>
            <p className="mb-4 text-muted-foreground">
              Are you sure you want to delete this item? This action cannot be
              undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-danger"
                onClick={handleConfirm}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

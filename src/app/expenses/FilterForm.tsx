// src/app/expenses/FilterForm.tsx
"use client";

import { Input, Label } from "../components/ui/Form";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Spinner } from "../components/ui/Spinner";
import { Category } from "@prisma/client";

export function FilterForm({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useState({
    details: searchParams.get("details") || "",
    categoryId: searchParams.get("categoryId") || "",
    minAmount: searchParams.get("minAmount") || "",
    maxAmount: searchParams.get("maxAmount") || "",
    startDate: searchParams.get("startDate") || "",
    endDate: searchParams.get("endDate") || "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    params.set("page", "1");

    startTransition(() => {
      router.push(`/expenses?${params.toString()}`);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 card-border-thick space-y-4">
      <h2 className="heading-subsection mb-4">Filters</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="details">Details</Label>
          <Input
            id="details"
            name="details"
            type="text"
            value={filters.details}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <Label htmlFor="categoryId">Category</Label>
          <select
            id="categoryId"
            name="categoryId"
            value={filters.categoryId}
            onChange={handleInputChange}
            className="w-full p-2 mt-1 rounded-md border bg-card text-foreground"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="minAmount">Min Amount</Label>
          <Input
            id="minAmount"
            name="minAmount"
            type="number"
            value={filters.minAmount}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <Label htmlFor="maxAmount">Max Amount</Label>
          <Input
            id="maxAmount"
            name="maxAmount"
            type="number"
            value={filters.maxAmount}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <Label htmlFor="startDate">Start Date</Label>
          <Input
            id="startDate"
            name="startDate"
            type="date"
            value={filters.startDate}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <Label htmlFor="endDate">End Date</Label>
          <Input
            id="endDate"
            name="endDate"
            type="date"
            value={filters.endDate}
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? <Spinner /> : "Apply Filters"}
        </button>
      </div>
    </form>
  );
}

// src/app/expenses/FilterForm.tsx
"use client";

import { Input, Label } from "../components/ui/Form";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useTransition, useRef, useEffect } from "react";
import { Spinner } from "../components/ui/Spinner";
import { Category } from "@prisma/client";

export function FilterForm({ categories }: { categories: Category[] }) {
  // Dropdown state and ref for categories
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useState({
    details: searchParams.get("details") || "",
    categoryIds:
      searchParams.get("categoryIds")?.split(",").filter(Boolean) || [],
    minAmount: searchParams.get("minAmount") || "",
    maxAmount: searchParams.get("maxAmount") || "",
    startDate: searchParams.get("startDate") || "",
    endDate: searchParams.get("endDate") || "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === "categoryIds") {
      const checked = (e.target as HTMLInputElement).checked;
      let newCategories = [...filters.categoryIds];
      if (checked) {
        newCategories.push(value);
      } else {
        newCategories = newCategories.filter((id) => id !== value);
      }
      setFilters({ ...filters, categoryIds: newCategories });
    } else {
      setFilters({ ...filters, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(filters).forEach(([key, value]) => {
      if (key === "categoryIds") {
        if ((value as string[]).length > 0) {
          params.set("categoryIds", (value as string[]).join(","));
        } else {
          params.delete("categoryIds");
        }
      } else if (value) {
        params.set(key, String(value));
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
        <div className="relative" ref={dropdownRef}>
          <Label>Categories</Label>
          <button
            type="button"
            className="w-full p-2 mt-1 rounded-md border bg-card text-foreground flex justify-between items-center"
            onClick={() => setDropdownOpen((open) => !open)}
            style={{ minHeight: "40px" }}
          >
            {filters.categoryIds.length > 0
              ? categories
                  .filter((cat) => filters.categoryIds.includes(cat.id))
                  .map((cat) => cat.name)
                  .join(", ")
              : "Select categories..."}
            <span className="ml-2">▼</span>
          </button>
          {dropdownOpen && (
            <div
              className="absolute z-10 mt-1 w-full bg-card border border-border-default rounded shadow-lg max-h-60 overflow-y-auto"
              style={{ minWidth: "200px" }}
            >
              {/* Select All Checkbox */}
              <label className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-primary/10 border-b border-border-default">
                <input
                  type="checkbox"
                  checked={filters.categoryIds.length === categories.length}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({
                        ...filters,
                        categoryIds: categories.map((cat) => cat.id),
                      });
                    } else {
                      setFilters({ ...filters, categoryIds: [] });
                    }
                  }}
                  className="accent-primary"
                />
                <span>Select All</span>
              </label>
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-primary/10"
                >
                  <input
                    type="checkbox"
                    name="categoryIds"
                    value={category.id}
                    checked={filters.categoryIds.includes(category.id)}
                    onChange={handleInputChange}
                    className="accent-primary"
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          )}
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

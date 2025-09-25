// src/app/expenses/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ExpenseForm } from "./ExpenseForm";
import { FilterForm } from "./FilterForm";
import { format } from "date-fns";
import { deleteExpense } from "./actions";
import { DeleteButton } from "../components/ui/DeleteButton";
import ExportButtons from "./ExportButtons";
import Link from "next/link";
import { Prisma } from "@prisma/client";

const PAGE_SIZE = 5;

export default async function ExpensesPage({
  searchParams,
}: {
  searchParams?: {
    page?: string;
    details?: string;
    categoryIds?: string;
    minAmount?: string;
    maxAmount?: string;
    startDate?: string;
    endDate?: string;
  };
}) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }

  // Derive a reliable userId even if session.user.id wasn't injected
  let userId = session.user?.id as string | undefined;
  if (!userId && session.user?.email) {
    const dbUser = await prisma.user.findFirst({
      where: { email: session.user.email },
    });
    userId = dbUser?.id;
  }
  if (!userId) {
    redirect("/login");
  }

  // Await searchParams before using them
  const params = await Promise.resolve(searchParams);

  // Default values if params are undefined
  const currentPage = Number(params?.page || "1");
  const details = params?.details;
  const categoryIds = params?.categoryIds?.split(",");
  const minAmount = params?.minAmount;
  const maxAmount = params?.maxAmount;
  const startDate = params?.startDate;
  const endDate = params?.endDate;

  const where: Prisma.ExpenseWhereInput = {
    userId: userId!,
  };

  if (details) {
    where.details = { contains: details, mode: "insensitive" };
  }
  if (categoryIds && categoryIds.length > 0) {
    where.categoryId = { in: categoryIds };
  }
  if (minAmount) {
    where.amount = { gte: Number(minAmount) };
  }
  if (maxAmount) {
    where.amount = Object.assign(where.amount || {}, {
      lte: Number(maxAmount),
    });
  }
  if (startDate) {
    where.createdAt = { gte: new Date(startDate) };
  }
  if (endDate) {
    where.createdAt = Object.assign(where.createdAt || {}, {
      lte: new Date(endDate),
    });
  }

  const expenses = await prisma.expense.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: PAGE_SIZE,
    skip: (currentPage - 1) * PAGE_SIZE,
  });

  const totalExpenses = await prisma.expense.count({ where });

  const totalPages = Math.ceil(totalExpenses / PAGE_SIZE);

  const allExpenses = await prisma.expense.findMany({
    where: { userId: userId! },
  });
  const totalExpense = allExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const categories = await prisma.category.findMany({
    where: { userId: userId! },
  });

  const createPageURL = (pageNumber: number) => {
    const urlParams = new URLSearchParams();

    // Add current search params
    if (details) urlParams.set("details", details);
    if (categoryIds) urlParams.set("categoryIds", categoryIds.join(","));
    if (minAmount) urlParams.set("minAmount", minAmount);
    if (maxAmount) urlParams.set("maxAmount", maxAmount);
    if (startDate) urlParams.set("startDate", startDate);
    if (endDate) urlParams.set("endDate", endDate);

    // Set the page number
    urlParams.set("page", pageNumber.toString());

    return `/expenses?${urlParams.toString()}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="heading-section mb-4">Expenses</h1>
      <p className="subtitle mb-8">Track and manage your expenses.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="p-6 card-border-thick">
            <h2 className="eyebrow-heading mb-2">Total Expense</h2>
            <p className="text-4xl font-bold font-heading">
              {totalExpense.toFixed(2)}
            </p>
          </div>

          <div className="p-6 card-border-thick">
            <h2 className="heading-subsection mb-4">Add New Expense</h2>
            <ExpenseForm categories={categories} />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <FilterForm categories={categories} />
          {(details ||
            (categoryIds && categoryIds.length > 0) ||
            minAmount ||
            maxAmount ||
            startDate ||
            endDate) && (
            <ExportButtons
              records={expenses}
              total={expenses.reduce((sum, e) => sum + e.amount, 0)}
            />
          )}
          <div className="p-6 card-border-thick">
            <h2 className="heading-subsection mb-4">Recent Expenses</h2>
            <ul className="space-y-4">
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <li
                    key={expense.id}
                    className="flex justify-between items-center p-3 bg-card rounded-md border border-border-default"
                  >
                    <div>
                      <p className="font-semibold">{expense.details}</p>
                      <p className="text-sm text-muted-foreground">
                        {expense.category.name} -{" "}
                        {format(expense.createdAt, "PPP")}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <p className="font-semibold text-danger">
                        -{expense.amount.toFixed(2)}
                      </p>
                      <Link
                        href={`/expenses/${expense.id}/edit`}
                        className="btn btn-sm btn-outline"
                      >
                        Edit
                      </Link>
                      <form
                        action={async () => {
                          "use server";
                          await deleteExpense(expense.id);
                        }}
                      >
                        <DeleteButton />
                      </form>
                    </div>
                  </li>
                ))
              ) : (
                <p className="text-muted-foreground">
                  No expense records found.
                </p>
              )}
            </ul>

            <div className="mt-6 flex justify-center space-x-4">
              {currentPage > 1 && (
                <Link
                  href={createPageURL(currentPage - 1)}
                  className="btn btn-secondary"
                >
                  Previous
                </Link>
              )}
              {currentPage < totalPages && (
                <Link
                  href={createPageURL(currentPage + 1)}
                  className="btn btn-secondary"
                >
                  Next
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

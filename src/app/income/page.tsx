// src/app/income/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { IncomeForm } from "./IncomeForm";
import { FilterForm } from "./FilterForm";
import ExportButtons from "./ExportButtons";
import { format } from "date-fns";
import { deleteIncome } from "./actions";
import { DeleteButton } from "../components/ui/DeleteButton";
import Link from "next/link";
import { Prisma } from "@prisma/client";

const PAGE_SIZE = 5;

export default async function IncomePage({
  searchParams,
}: {
  searchParams?: {
    page?: string;
    source?: string;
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
  const source = params?.source;
  const minAmount = params?.minAmount;
  const maxAmount = params?.maxAmount;
  const startDate = params?.startDate;
  const endDate = params?.endDate;

  const where: Prisma.IncomeWhereInput = {
    userId: userId!,
  };

  if (source) {
    where.source = { contains: source, mode: "insensitive" };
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

  const incomes = await prisma.income.findMany({
    where,
    orderBy: {
      createdAt: "desc",
    },
    take: PAGE_SIZE,
    skip: (currentPage - 1) * PAGE_SIZE,
  });

  const totalIncomes = await prisma.income.count({ where });

  const totalPages = Math.ceil(totalIncomes / PAGE_SIZE);

  const allIncomes = await prisma.income.findMany({
    where: { userId: userId! },
  });
  const totalIncome = allIncomes.reduce(
    (sum, income) => sum + income.amount,
    0
  );

  const createPageURL = (pageNumber: number) => {
    const urlParams = new URLSearchParams();

    // Add current search params
    if (source) urlParams.set("source", source);
    if (minAmount) urlParams.set("minAmount", minAmount);
    if (maxAmount) urlParams.set("maxAmount", maxAmount);
    if (startDate) urlParams.set("startDate", startDate);
    if (endDate) urlParams.set("endDate", endDate);

    // Set the page number
    urlParams.set("page", pageNumber.toString());

    return `/income?${urlParams.toString()}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="heading-section mb-4">Income</h1>
      <p className="subtitle mb-8">Track and manage your income sources.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <div className="p-6 card-border-thick">
            <h2 className="eyebrow-heading mb-2">Total Income</h2>
            <p className="text-4xl font-bold font-heading">
              {totalIncome.toFixed(2)}
            </p>
          </div>

          <div className="p-6 card-border-thick">
            <h2 className="heading-subsection mb-4">Add New Income</h2>
            <IncomeForm />
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <FilterForm />
          {(source || minAmount || maxAmount || startDate || endDate) && (
            <ExportButtons
              records={incomes}
              total={incomes.reduce((sum, i) => sum + i.amount, 0)}
            />
          )}
          <div className="p-6 card-border-thick">
            <h2 className="heading-subsection mb-4">Recent Incomes</h2>
            <ul className="space-y-4">
              {incomes.length > 0 ? (
                incomes.map((income) => (
                  <li
                    key={income.id}
                    className="flex justify-between items-center p-3 bg-card rounded-md border border-border-default"
                  >
                    <div>
                      <p className="font-semibold">{income.source}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(income.createdAt, "PPP")}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <p className="font-semibold text-success">
                        +{income.amount.toFixed(2)}
                      </p>
                      <Link
                        href={`/income/${income.id}/edit`}
                        className="btn btn-sm btn-outline"
                      >
                        Edit
                      </Link>
                      <form
                        action={async () => {
                          "use server";
                          await deleteIncome(income.id);
                        }}
                      >
                        <DeleteButton />
                      </form>
                    </div>
                  </li>
                ))
              ) : (
                <p className="text-muted-foreground">
                  No income records found.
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

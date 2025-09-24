import React from "react";

import Card from "../components/ui/Card";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="heading-section mb-4">Dashboard</h1>
        <p className="subtitle mb-8">
          You must be logged in to view your dashboard.
        </p>
      </div>
    );
  }

  let userId = session.user?.id as string | undefined;
  if (!userId && session.user?.email) {
    const dbUser = await prisma.user.findFirst({
      where: { email: session.user.email },
    });
    userId = dbUser?.id;
  }
  if (!userId) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="heading-section mb-4">Dashboard</h1>
        <p className="subtitle mb-8">
          You must be logged in to view your dashboard.
        </p>
      </div>
    );
  }

  // Get current month range
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999
  );

  // Query total income for current month
  const incomes = await prisma.income.findMany({
    where: {
      userId,
      createdAt: {
        gte: startOfMonth,
        lte: endOfMonth,
      },
    },
  });
  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);

  // Query total expense for current month
  const expenses = await prisma.expense.findMany({
    where: {
      userId,
      createdAt: {
        gte: startOfMonth,
        lte: endOfMonth,
      },
    },
  });
  const totalExpense = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="heading-section mb-4">Dashboard</h1>
      <p className="subtitle mb-8">
        Your financial summary for {format(now, "MMMM yyyy")}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card>
          <div className="p-6 card-border-thick flex flex-col items-center justify-center bg-gradient-to-br from-success/10 to-success/30 rounded-lg shadow">
            <h2 className="eyebrow-heading mb-2 text-success">Total Income</h2>
            <p className="text-4xl font-bold font-heading text-success mb-2">
              {totalIncome.toFixed(2)}
            </p>
            <Link href="/income" className="btn btn-outline mt-2">
              View Income
            </Link>
          </div>
        </Card>
        <Card>
          <div className="p-6 card-border-thick flex flex-col items-center justify-center bg-gradient-to-br from-danger/10 to-danger/30 rounded-lg shadow">
            <h2 className="eyebrow-heading mb-2 text-danger">Total Expense</h2>
            <p className="text-4xl font-bold font-heading text-danger mb-2">
              {totalExpense.toFixed(2)}
            </p>
            <Link href="/expenses" className="btn btn-outline mt-2">
              View Expenses
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

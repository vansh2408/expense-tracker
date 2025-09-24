// src/app/dashboard/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const incomes = await prisma.income.findMany({
    where: {
      userId: session.user.id,
    },
  });

  const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="heading-section mb-4">Dashboard</h1>
      <p className="subtitle mb-8">
        Welcome back, {session.user.name || session.user.email}!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 card-border-thick">
          <h2 className="eyebrow-heading mb-2">Total Income</h2>
          <p className="text-4xl font-bold font-heading">
            {totalIncome.toFixed(2)}
          </p>
          <Link href="/income" className="btn btn-secondary mt-4">
            Manage Income
          </Link>
        </div>

        {/* Add more summary cards here in the future */}
      </div>
    </div>
  );
}
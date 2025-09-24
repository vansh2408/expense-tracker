// src/app/expenses/[id]/edit/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EditExpenseForm } from "../../EditExpenseForm";
import { notFound } from "next/navigation";

interface EditExpensePageProps {
  params: {
    id: string;
  };
}

export default async function EditExpensePage({ params }: EditExpensePageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const expense = await prisma.expense.findUnique({
    where: {
      id: params.id,
    },
  });

  if (!expense || expense.userId !== session.user.id) {
    notFound();
  }

  const categories = await prisma.category.findMany({
    where: {
      userId: session.user.id,
    },
  });

  return (
    <main className="flex flex-col items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6 card-border-thick">
        <h1 className="text-center heading-section">Edit Expense</h1>
        <EditExpenseForm expense={expense} categories={categories} />
      </div>
    </main>
  );
}

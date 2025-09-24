// src/app/income/[id]/edit/page.tsx
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { EditIncomeForm } from "../../EditIncomeForm";
import { notFound } from "next/navigation";

interface EditIncomePageProps {
  params: {
    id: string;
  };
}

export default async function EditIncomePage({ params }: EditIncomePageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const income = await prisma.income.findUnique({
    where: {
      id: params.id,
    },
  });

  if (!income || income.userId !== session.user.id) {
    notFound();
  }

  return (
    <main className="flex flex-col items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md p-8 space-y-6 card-border-thick">
        <h1 className="text-center heading-section">Edit Income</h1>
        <EditIncomeForm income={income} />
      </div>
    </main>
  );
}

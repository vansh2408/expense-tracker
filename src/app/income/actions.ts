// src/app/income/actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export interface FormState {
  message: string;
  success: boolean;
}

export async function addIncome(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to add income.",
      success: false,
    };
  }

  const source = formData.get("source") as string;
  const amountStr = formData.get("amount") as string;
  const createdAtStr = formData.get("createdAt") as string;

  const amount = parseFloat(amountStr);

  if (!source || isNaN(amount) || amount <= 0 || !createdAtStr) {
    return {
      message: "Please provide a valid source, positive amount, and date.",
      success: false,
    };
  }

  const createdAt = new Date(createdAtStr);

  try {
    await prisma.income.create({
      data: {
        source,
        amount,
        createdAt,
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/income");

    return {
      message: `Successfully added income from ${source}.`,
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to add income.",
      success: false,
    };
  }
}

export async function deleteIncome(id: string): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to delete income.",
      success: false,
    };
  }

  try {
    const income = await prisma.income.findUnique({
      where: { id },
    });

    if (!income || income.userId !== session.user.id) {
      return {
        message: "Income not found or you don't have permission to delete it.",
        success: false,
      };
    }

    await prisma.income.delete({
      where: { id },
    });

    revalidatePath("/income");
    revalidatePath("/dashboard");

    return {
      message: "Successfully deleted income.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to delete income.",
      success: false,
    };
  }
}

export async function updateIncome(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to update income.",
      success: false,
    };
  }

  const source = formData.get("source") as string;
  const amountStr = formData.get("amount") as string;
  const createdAtStr = formData.get("createdAt") as string;

  const amount = parseFloat(amountStr);

  if (!source || isNaN(amount) || amount <= 0 || !createdAtStr) {
    return {
      message: "Please provide a valid source, positive amount, and date.",
      success: false,
    };
  }

  const createdAt = new Date(createdAtStr);

  try {
    const income = await prisma.income.findUnique({
      where: { id },
    });

    if (!income || income.userId !== session.user.id) {
      return {
        message: "Income not found or you don't have permission to edit it.",
        success: false,
      };
    }

    await prisma.income.update({
      where: { id },
      data: {
        source,
        amount,
        createdAt,
      },
    });

    revalidatePath("/income");
    revalidatePath("/dashboard");

    return {
      message: "Successfully updated income.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to update income.",
      success: false,
    };
  }
}

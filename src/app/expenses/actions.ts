// src/app/expenses/actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export interface FormState {
  message: string;
  success: boolean;
}

export async function addCategory(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to add a category.",
      success: false,
    };
  }

  const name = formData.get("name") as string;

  if (!name) {
    return {
      message: "Please provide a category name.",
      success: false,
    };
  }

  try {
    await prisma.category.create({
      data: {
        name,
        userId: session.user.id,
      },
    });

    revalidatePath("/expenses");

    return {
      message: `Successfully added category "${name}".`,
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to add category.",
      success: false,
    };
  }
}

export async function addExpense(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to add an expense.",
      success: false,
    };
  }

  const amountStr = formData.get("amount") as string;
  const details = formData.get("details") as string;
  const categoryId = formData.get("categoryId") as string;
  const createdAtStr = formData.get("createdAt") as string;

  const amount = parseFloat(amountStr);

  if (!amount || amount <= 0 || !details || !categoryId || !createdAtStr) {
    return {
      message: "Please provide valid data for all fields.",
      success: false,
    };
  }

  const createdAt = new Date(createdAtStr);

  try {
    await prisma.expense.create({
      data: {
        amount,
        details,
        createdAt,
        userId: session.user.id,
        categoryId,
      },
    });

    revalidatePath("/expenses");

    return {
      message: "Successfully added expense.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to add expense.",
      success: false,
    };
  }
}

export async function deleteExpense(id: string): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to delete an expense.",
      success: false,
    };
  }

  try {
    const expense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!expense || expense.userId !== session.user.id) {
      return {
        message: "Expense not found or you don't have permission to delete it.",
        success: false,
      };
    }

    await prisma.expense.delete({
      where: { id },
    });

    revalidatePath("/expenses");

    return {
      message: "Successfully deleted expense.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to delete expense.",
      success: false,
    };
  }
}

export async function updateExpense(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to update an expense.",
      success: false,
    };
  }

  const amountStr = formData.get("amount") as string;
  const details = formData.get("details") as string;
  const categoryId = formData.get("categoryId") as string;
  const createdAtStr = formData.get("createdAt") as string;

  const amount = parseFloat(amountStr);

  if (!amount || amount <= 0 || !details || !categoryId || !createdAtStr) {
    return {
      message: "Please provide valid data for all fields.",
      success: false,
    };
  }

  const createdAt = new Date(createdAtStr);

  try {
    const expense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!expense || expense.userId !== session.user.id) {
      return {
        message: "Expense not found or you don't have permission to edit it.",
        success: false,
      };
    }

    await prisma.expense.update({
      where: { id },
      data: {
        amount,
        details,
        createdAt,
        categoryId,
      },
    });

    revalidatePath("/expenses");

    return {
      message: "Successfully updated expense.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to update expense.",
      success: false,
    };
  }
}

export async function updateCategory(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to update a category.",
      success: false,
    };
  }

  const name = formData.get("name") as string;

  if (!name) {
    return {
      message: "Please provide a category name.",
      success: false,
    };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category || category.userId !== session.user.id) {
      return {
        message: "Category not found or you don't have permission to edit it.",
        success: false,
      };
    }

    await prisma.category.update({
      where: { id },
      data: { name },
    });

    revalidatePath("/expenses");

    return {
      message: "Successfully updated category.",
      success: true,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to update category.",
      success: false,
    };
  }
}

export async function deleteCategory(id: string): Promise<FormState> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      message: "You must be logged in to delete a category.",
      success: false,
    };
  }

  try {
    const category = await prisma.category.findUnique({
      where: { id },
    });

    if (!category || category.userId !== session.user.id) {
      return {
        message: "Category not found or you don't have permission to delete it.",
        success: false,
      };
    }

    await prisma.category.delete({
      where: { id },
    });

    revalidatePath("/expenses");

    return {
      message: "Successfully deleted category.",
      success: true,
    };
  } catch (error: unknown) {
    console.error(error);
    // Check for foreign key constraint error
    if (error instanceof Error && 'code' in error && error.code === 'P2003') {
      return {
        message: "Cannot delete category because it is being used by some expenses.",
        success: false,
      };
    }
    return {
      message: "Database error: Failed to delete category.",
      success: false,
    };
  }
}
// src/app/signup/actions.ts
"use server"; // Mark this file as a container for Server Actions

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";

export interface FormState {
  message: string;
  success: boolean;
}

export async function signup(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // 1. Extract data from the form.
  const name = formData.get("name") as string;
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // 2. Basic validation.
  if (!username || !email || !password) {
    return {
      message: "Please provide all required fields.",
      success: false,
    };
  }

  try {
    // 3. Check if a user with the same email or username already exists.
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: email }, { username: username }],
      },
    });

    if (existingUser) {
      return {
        message: "A user with this email or username already exists.",
        success: false,
      };
    }

    // 4. Hash the password for security. NEVER store plain-text passwords.
    const hashedPassword = await bcrypt.hash(password, 10); // 10 is the "salt rounds"

    // 5. Create the new user in your Neon database.
    await prisma.user.create({
      data: {
        name,
        username,
        email,
        hashedPassword,
      },
    });

    // 6. Redirect the user to the login page after a successful signup.
  } catch (error) {
    console.error(error);
    return {
      message: "Database error: Failed to sign up.",
      success: false,
    };
  }
  redirect("/login");
}

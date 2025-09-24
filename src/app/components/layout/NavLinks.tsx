"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import LogoutButton from "../auth/LogoutButton";

export default function NavLinks() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <div className="flex items-center space-x-4">
      {isAuthenticated ? (
        <>
          <Link href="/dashboard" className="nav-link">
            Dashboard
          </Link>
          <Link href="/income" className="nav-link">
            Income
          </Link>
          <Link href="/expenses" className="nav-link">
            Expenses
          </Link>
          <LogoutButton />
        </>
      ) : (
        <>
          <Link href="/login" className="nav-link">
            Login
          </Link>
          <Link href="/signup" className="btn btn-outline">
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
}

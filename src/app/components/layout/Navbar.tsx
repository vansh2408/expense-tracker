// src/components/layout/Navbar.tsx
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import LogoutButton from "../auth/LogoutButton";

const Navbar = async () => {
  const session = await getServerSession(authOptions); // Use the new auth() helper

  return (
    <header className="bg-card border-b border-border-default">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link
              href={session ? "/dashboard" : "/"}
              className="text-2xl font-bold font-heading text-primary"
            >
              Xpense
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Link href="/dashboard" className="nav-link">
                  Dashboard
                </Link>
                <Link href="/income" className="nav-link">
                  Manage Income
                </Link>
                <Link href="/expenses" className="nav-link">
                  See Expenses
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
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

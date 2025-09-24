// src/components/layout/Navbar.tsx
import Link from "next/link";
import NavLinks from "./NavLinks";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

const Navbar = async () => {
  const session = await getServerSession(authOptions);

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
          <NavLinks />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

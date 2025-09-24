// src/components/auth/LogoutButton.tsx
"use client";

import { signOut } from "next-auth/react";

const LogoutButton = () => {
  return (
    <button onClick={() => signOut({ callbackUrl: "/" })} className="nav-link">
      Logout
    </button>
  );
};

export default LogoutButton;
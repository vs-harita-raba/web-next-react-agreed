"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="flex items-center justify-between border-b border-foreground/10 px-6 py-4">
      <Link href="/" className="text-xl font-bold">
        Agreed
      </Link>
      <nav className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-foreground/60">
              {session.user?.name || session.user?.email}
            </span>
            <button
              onClick={() => signOut()}
              className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background transition hover:opacity-80"
            >
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/signin"
            className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background transition hover:opacity-80"
          >
            Sign In
          </Link>
        )}
      </nav>
    </header>
  );
}

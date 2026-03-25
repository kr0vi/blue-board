import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-xl font-bold text-zinc-900 "
            >
              Blue Board
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-zinc-700  hover:text-zinc-900 "
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              className="text-zinc-700 hover:text-zinc-900"
            >
              Dashboard
            </Link>
            <SignedOut>
              <Link
                href="/login"
                className="text-zinc-700 hover:text-zinc-900"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </SignedOut>
            <SignedIn>
             <UserButton></UserButton>
            </SignedIn>
          </div>
        </div>
      </div>
    </nav>
  );
}

import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full max-w-7xl mx-auto px-6 md:px-10 py-10 flex items-center justify-between z-20">
      <div className="text-sm md:text-base font-bold tracking-widest">
        <Link href={"/"}>
        BLUE BOARD
        </Link>
      </div>
      <div className="flex items-center gap-6 md:gap-12 text-[11px] md:text-xs font-semibold tracking-widest text-[#a6a6a6]">
        <SignedOut>
          <Link href="/sign-up" className="hover:text-white transition-colors">
            GET STARTED
          </Link>
        </SignedOut>
        <SignedIn>
          <Link
            href="/dashboard"
            className="hover:text-white transition-colors"
          >
            DASHBOARD
          </Link>
          <UserButton></UserButton>
        </SignedIn>

      </div>
    </nav>
  );
}

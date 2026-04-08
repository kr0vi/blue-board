import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1c1c1c] text-white pt-24 pb-8 px-6 md:px-10 border-t border-white/10 mt-40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 md:gap-8">
        
        {/* Left Side: Newsletter & Logo */}
        <div className="flex flex-col justify-between flex-1 gap-16">
          {/* Newsletter */}
          <div className="max-w-md">
            <h4 className="text-[10px] tracking-[0.2em] font-bold mb-5 uppercase text-white">
              made by <span className=""><Link href="https://krovi.dev">krovi</Link></span>
            </h4>
          </div>

          {/* Huge Logo text */}
          <div className="hidden md:block">
            <h1 className="text-[80px] lg:text-[150px] font-bold tracking-tighter leading-none text-white">
              blueboard.
            </h1>
          </div>
        </div>

        {/* Right Side: Links */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24 pt-2">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium">
              (PRODUCT)
            </h4>
            <Link href="/#features" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Features
            </Link>
            <Link href="/#about" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/#pricing" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Pricing
            </Link>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium">
              (RESOURCES)
            </h4>
            <Link href="/feedback" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Feedback
            </Link>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.15em] text-white/50 uppercase font-medium">
              (Developer)
            </h4>
            <Link href="/contact" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="https://github.com/kr0vi" target="_blank" className="text-sm font-medium text-white/90 hover:text-white transition-colors">
              Github
            </Link>
          </div>
        </div>
        
        {/* Mobile Logo Text */}
        <div className="block md:hidden mt-8">
            <h1 className="text-[60px] font-bold tracking-tighter leading-none text-white">
              blueboard.
            </h1>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-16 flex justify-between items-center pt-6 border-t border-white/10 text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} Blue Board. All rights reserved.</p>
        <p>Built by krovi.</p>
      </div>
    </footer>
  );
}

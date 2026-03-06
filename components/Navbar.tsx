import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full bg-bg-base/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
          <div className="w-3 h-3 border-2 border-bg-base rounded-sm" />
        </div>
        <span className="text-xl font-bold tracking-tight">FinBiz</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <Link href="#" className="hover:text-white transition-colors">
          Product
        </Link>
        <Link
          href="#"
          className="flex items-center gap-1 hover:text-white transition-colors"
        >
          Pages <ChevronDown className="w-4 h-4" />
        </Link>
        <Link href="#" className="hover:text-white transition-colors">
          Integrations
        </Link>
        <Link href="#" className="hover:text-white transition-colors">
          Blog
        </Link>
        <Link href="#" className="hover:text-white transition-colors">
          Pricing
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-5 py-2 text-sm font-medium bg-white/10 hover:bg-white/15 text-white rounded-full transition-colors">
          Get started
        </button>
      </div>
    </nav>
  );
}

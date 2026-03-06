import { Facebook, Github, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-6 py-20 max-w-7xl mx-auto w-full border-t border-white/5 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-16">
        <div className="md:col-span-4 lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-bg-base rounded-sm" />
            </div>
            <span className="text-xl font-bold tracking-tight">FinBiz</span>
          </div>
          <p className="text-sm text-white/50 max-w-sm leading-relaxed">
            Data analysis software is a type of software tool used for data
            analysis and reporting.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </Link>
            <Link
              href="#"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-2 flex flex-col gap-6">
          <h4 className="font-semibold">Company</h4>
          <ul className="flex flex-col gap-4 text-sm text-white/50">
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                Service
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                Resources
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                About us
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-2 flex flex-col gap-6">
          <h4 className="font-semibold">Help</h4>
          <ul className="flex flex-col gap-4 text-sm text-white/50">
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                Customer Support
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white hover:underline hover:underline-offset-4 transition-all">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-6">
          <h4 className="font-semibold">Subscribe to Newsletter</h4>
          <div className="flex w-full items-center bg-white/5 border border-white/10 rounded-full p-1.5">
            <input
              type="email"
              placeholder="Enter email address"
              className="flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40"
            />
            <button className="px-6 py-2 text-sm font-medium bg-primary text-black hover:bg-primary-hover rounded-full transition-colors whitespace-nowrap">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 text-center">
        <p className="text-xs text-white/40">
          © Copyright 2024, All Rights Reserved by FinBiz
        </p>
      </div>
    </footer>
  );
}

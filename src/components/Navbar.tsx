"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isDark = pathname === "/3d";

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-sm transition-all duration-300 ${
        isDark
          ? `bg-gray-950/90 ${scrolled ? "border-b border-white/[0.06]" : ""}`
          : `bg-white/95 ${scrolled ? "shadow-sm border-b border-slate-100" : ""}`
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-8 sm:px-12 lg:px-16 h-16">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5 shrink-0">
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300 group-hover:scale-110"
          >
            <rect width="32" height="32" rx="8" fill="#4f46e5" />
            <path
              d="M10 22V10l6 4-6 4v4zm6-4l6-4v12l-6-4z"
              fill="white"
              fillOpacity="0.95"
            />
          </svg>
          <span className={`text-lg font-semibold tracking-tight transition-colors duration-200 group-hover:text-primary ${isDark ? "text-white" : "text-slate-900"}`}>
            Forge<span className="text-primary">JS</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/#features"
            className={`nav-link text-sm font-medium transition-colors duration-200 py-1 ${isDark ? "text-gray-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}
          >
            Features
          </Link>
          <Link
            href="/components"
            className={`nav-link text-sm font-medium transition-colors duration-200 py-1 ${
              pathname === "/components"
                ? "text-primary active"
                : isDark ? "text-gray-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Components
          </Link>
          <Link
            href="/3d"
            className={`nav-link text-sm font-medium transition-colors duration-200 py-1 ${
              pathname === "/3d"
                ? "text-indigo-400 active"
                : isDark ? "text-gray-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            ThreeUI
          </Link>
          <Link
            href="/docs"
            className={`nav-link text-sm font-medium transition-colors duration-200 py-1 ${
              pathname === "/docs"
                ? "text-primary active"
                : isDark ? "text-gray-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Documentation
          </Link>
          <a
            href="https://github.com/sahachamod/Forgejs"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-200 ${isDark ? "border-white/[0.1] text-gray-300 hover:bg-white/[0.06] hover:border-white/[0.2]" : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm"}`}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 -mr-2 transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}
          aria-label="Toggle menu"
        >
          <div className="relative h-5 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                mobileOpen ? "top-2.5 rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 block h-0.5 w-5 bg-current transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                mobileOpen ? "top-2.5 -rotate-45" : "top-4"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? `max-h-80 border-t ${isDark ? "border-white/[0.06]" : "border-slate-100"}` : "max-h-0"
        }`}
      >
        <div className={`flex flex-col px-6 py-4 gap-1 ${isDark ? "bg-gray-950" : "bg-white"}`}>
          <Link
            href="/#features"
            onClick={() => setMobileOpen(false)}
            className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isDark ? "text-gray-400 hover:bg-white/[0.06] hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
          >
            Features
          </Link>
          <Link
            href="/components"
            onClick={() => setMobileOpen(false)}
            className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              pathname === "/components"
                ? isDark ? "text-indigo-400 bg-indigo-500/10" : "text-primary bg-indigo-50"
                : isDark ? "text-gray-400 hover:bg-white/[0.06] hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            Components
          </Link>
          <Link
            href="/3d"
            onClick={() => setMobileOpen(false)}
            className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              pathname === "/3d"
                ? isDark ? "text-indigo-400 bg-indigo-500/10" : "text-primary bg-indigo-50"
                : isDark ? "text-gray-400 hover:bg-white/[0.06] hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            ThreeUI
          </Link>
          <Link
            href="/docs"
            onClick={() => setMobileOpen(false)}
            className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              pathname === "/docs"
                ? isDark ? "text-indigo-400 bg-indigo-500/10" : "text-primary bg-indigo-50"
                : isDark ? "text-gray-400 hover:bg-white/[0.06] hover:text-white" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            Documentation
          </Link>
          <a
            href="https://github.com/sahachamod/Forgejs"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${isDark ? "border-white/[0.1] text-gray-300 hover:bg-white/[0.06]" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}

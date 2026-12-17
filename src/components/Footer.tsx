"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isDark = pathname === "/3d";

  return (
    <footer className={`border-t ${isDark ? "border-white/[0.06] bg-gray-950" : "border-slate-200 bg-white"}`}>
      <div className="mx-auto max-w-6xl px-8 sm:px-12 lg:px-16 py-14">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="32" height="32" rx="8" fill="#4f46e5" />
                <path
                  d="M10 22V10l6 4-6 4v4zm6-4l6-4v12l-6-4z"
                  fill="white"
                  fillOpacity="0.95"
                />
              </svg>
              <span className={`text-base font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                Forge<span className="text-primary">JS</span>
              </span>
            </Link>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? "text-gray-500" : "text-slate-500"}`}>
              The full-stack TypeScript framework. Fastify + React + Tailwind
              with 116 UI components and 126 3D components.
            </p>
          </div>

          {/* Framework */}
          <div>
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-gray-500" : "text-slate-400"}`}>
              Framework
            </h3>
            <ul className="mt-3 space-y-2.5">
              {[
                { href: "/docs#introduction", label: "Introduction" },
                { href: "/docs#installation", label: "Installation" },
                { href: "/docs#project-structure", label: "Project Structure" },
                { href: "/docs#cli-reference", label: "CLI Reference" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`text-sm transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-gray-500" : "text-slate-400"}`}>
              Features
            </h3>
            <ul className="mt-3 space-y-2.5">
              {[
                { href: "/docs#authentication", label: "Authentication" },
                { href: "/docs#database", label: "Database" },
                { href: "/docs#ui-components", label: "116 UI Components" },
                { href: "/docs#threeui-components", label: "126 3D Components" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`text-sm transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className={`text-xs font-semibold uppercase tracking-wider ${isDark ? "text-gray-500" : "text-slate-400"}`}>
              Community
            </h3>
            <ul className="mt-3 space-y-2.5">
              {[
                { href: "https://github.com/sahachamod/Forgejs", label: "GitHub" },
                { href: "https://www.npmjs.com/package/@sahan_chamod/forgejs", label: "npm" },
                { href: "https://github.com/sahachamod/Forgejs/issues", label: "Issues" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={`text-sm transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row ${isDark ? "border-white/[0.06]" : "border-slate-100"}`}>
          <p className={`text-xs ${isDark ? "text-gray-600" : "text-slate-400"}`}>
            &copy; 2025 ForgeJS. Released under the MIT License.
          </p>
          <p className={`text-xs ${isDark ? "text-gray-600" : "text-slate-400"}`}>
            Built by{" "}
            <a
              href="https://github.com/sahachamod"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${isDark ? "text-gray-500 hover:text-gray-300" : "text-slate-500 hover:text-slate-700"}`}
            >
              Sahan Chamod
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

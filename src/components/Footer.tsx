import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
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
              <span className="text-base font-semibold text-slate-900">
                Forge<span className="text-primary">JS</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              The full-stack TypeScript framework. Fastify + React + Tailwind
              with 116 UI components and 126 3D components.
            </p>
          </div>

          {/* Framework */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Framework
            </h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Link
                  href="/docs#introduction"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Introduction
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#installation"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#project-structure"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Project Structure
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#cli-reference"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  CLI Reference
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Features
            </h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Link
                  href="/docs#authentication"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Authentication
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#database"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Database
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#ui-components"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  116 UI Components
                </Link>
              </li>
              <li>
                <Link
                  href="/docs#threeui-components"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  126 3D Components
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Community
            </h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href="https://github.com/sahachamod/Forgejs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@sahan_chamod/forgejs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  npm
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/sahachamod/Forgejs/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Issues
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-xs text-slate-400">
            &copy; 2025 ForgeJS. Released under the MIT
            License.
          </p>
          <p className="text-xs text-slate-400">
            Built by{" "}
            <a
              href="https://github.com/sahachamod"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-700 transition-colors"
            >
              Sahan Chamod
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

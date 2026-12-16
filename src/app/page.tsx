import Link from "next/link";

const features = [
  {
    title: "Fastify API",
    description:
      "Lightning-fast HTTP server with schema validation, OpenAPI/Swagger docs at /docs, and a convention-driven folder layout.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    color: "text-amber-600 bg-amber-50",
  },
  {
    title: "React + Tailwind",
    description:
      "Vite-powered React frontend with Tailwind CSS, 116 mobile-responsive UI components, and 126 interactive 3D components via ThreeUI.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    color: "text-sky-600 bg-sky-50",
  },
  {
    title: "Authentication",
    description:
      "Session or JWT auth with argon2id hashing, CSRF protection, RBAC, refresh-token revocation, audit logging, and OIDC SSO with PKCE.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    title: "Multi-Database",
    description:
      "PostgreSQL, MySQL, or SQLite via Knex, MongoDB via Mongoose. Migrations, seeders, factories, and relation helpers included.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125v-3.75" />
      </svg>
    ),
    color: "text-violet-600 bg-violet-50",
  },
  {
    title: "Security First",
    description:
      "Helmet headers, rate limiting, CORS allowlisting, schema validation, SBOM generation, CodeQL analysis, and Dependabot — all wired in.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    color: "text-rose-600 bg-rose-50",
  },
  {
    title: "Observability",
    description:
      "Prometheus metrics at /metrics, OpenTelemetry distributed tracing, and Sentry-style error tracking — all inert until configured.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    color: "text-indigo-600 bg-indigo-50",
  },
  {
    title: "Job Queues",
    description:
      "BullMQ + Redis background jobs with retries, exponential backoff, and dead-letter queue. Plus in-process event/listener system.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
      </svg>
    ),
    color: "text-teal-600 bg-teal-50",
  },
  {
    title: "16 Generators",
    description:
      "Scaffold controllers, models, middleware, services, routes, jobs, events, listeners, policies, tests, migrations, seeders, and more.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    color: "text-pink-600 bg-pink-50",
  },
];

const steps = [
  {
    step: "1",
    label: "Create your project",
    code: "npx @sahan_chamod/forgejs new my-app --db sqlite --auth jwt",
  },
  {
    step: "2",
    label: "Install dependencies",
    code: "cd my-app && npm install",
  },
  {
    step: "3",
    label: "Start developing",
    code: "forgejs dev",
  },
];

const componentCategories = [
  {
    name: "Layout",
    count: 15,
    items: ["Navbar", "Sidebar", "Footer", "Breadcrumb", "Stepper", "PageHeader", "Divider", "Container", "Stack", "AspectRatio", "ScrollArea", "Collapsible", "Resizable", "BottomNav", "MegaMenu"],
  },
  {
    name: "Forms",
    count: 21,
    items: ["Button", "Input", "Dropdown", "Checkbox", "RadioGroup", "Switch", "Textarea", "Select", "Slider", "SearchInput", "PasswordInput", "FileDropzone", "NumberInput", "PinInput", "TagsInput", "ToggleGroup", "Combobox", "FormField", "FileButton", "ColorSwatch", "DatePicker"],
  },
  {
    name: "Surfaces",
    count: 11,
    items: ["Card", "Modal", "Tabs", "Accordion", "Drawer", "Popover", "ConfirmDialog", "Sheet", "CommandPalette", "ContextMenu", "HoverCard"],
  },
  {
    name: "Feedback",
    count: 15,
    items: ["Alert", "Badge", "Toast", "Spinner", "Tooltip", "Progress", "Skeleton", "EmptyState", "Banner", "Callout", "Countdown", "LoadingOverlay", "InlineAlert", "NotificationItem"],
  },
  {
    name: "Data Display",
    count: 24,
    items: ["Avatar", "AvatarGroup", "Table", "Pagination", "StatCard", "Rating", "Timeline", "DescriptionList", "Chip", "TreeView", "Calendar", "List", "PricingCard", "TestimonialCard", "FeatureCard", "UserCard", "MetricBar", "ActivityFeed", "FileList", "SortableHeader", "KanbanColumn", "Stat", "ComparisonTable", "Marquee"],
  },
  {
    name: "Utility",
    count: 9,
    items: ["CopyButton", "Kbd", "CodeBlock", "Truncate", "Highlight", "ScrollToTop", "ThemeSwitcher", "VisuallyHidden", "StepperForm"],
  },
  {
    name: "Charts",
    count: 11,
    items: ["BarChart", "HorizontalBarChart", "LineChart", "MultiLineChart", "AreaChart", "DonutChart", "PieChart", "Sparkline", "ProgressRing", "RadarChart", "Heatmap"],
  },
  {
    name: "Pages",
    count: 10,
    items: ["SignIn", "SignUp", "ForgotPassword", "Landing", "AdminDashboard", "SuperAdminDashboard", "SearchDashboard", "UserProfile", "NavbarDark", "DashboardSidebar"],
  },
];

const threeUICategories = [
  {
    name: "Sections",
    count: 20,
    icon: "📐",
    description: "Testimonials, footers, pricing tables, features, FAQs, CTAs, timelines, case studies — full website sections with 3D motion",
  },
  {
    name: "Landing Pages",
    count: 18,
    icon: "🖥️",
    description: "Complete landing pages — DOH! Donuts, NEST Architecture, ELYTRA, KVELD Guitar Showroom, Forma AI, AZURA Yacht, and more",
  },
  {
    name: "Buttons",
    count: 17,
    icon: "🔘",
    description: "Glass AI, Liquid Metal, Shader Rectangle, Thermo, Day/Night toggle, and more — with WebGL shaders and advanced hover effects",
  },
  {
    name: "3D Assets",
    count: 12,
    icon: "🎮",
    description: "KVELD Guitars, HORIZON/0 Interceptor, VANTA Motorcycle, Mosey Robot, Apple Devices — photorealistic 3D models with orbit controls",
  },
  {
    name: "Backgrounds",
    count: 12,
    icon: "🌌",
    description: "Constellation Field, Portal Field, ASCII Field, Orrery, Cathode Workstation, CRT, Laser Matrix — animated WebGL backgrounds",
  },
  {
    name: "Text Animation",
    count: 8,
    icon: "🔤",
    description: "Typography Vortex, Particle Wordmark, Semantic Bloom, Audio Wordmark — kinetic text with 3D transforms and particle systems",
  },
  {
    name: "Hero",
    count: 10,
    icon: "🦸",
    description: "Aster Halftone Bloom, ThreeUI Rings, Skyfield, Foldwork, Quadrix, Cinder K1 — immersive hero sections with GPU effects",
  },
  {
    name: "Three.js",
    count: 12,
    icon: "🧊",
    description: "Halcyon Card, Liquid Clock, Iridis, Hourglass Loader, Sylva Living World, Sunset Valley — standalone Three.js scenes",
  },
  {
    name: "UI Elements",
    count: 8,
    icon: "✨",
    description: "Brand Orbs, Skeuomorphic Toggle, Wireframe Forms, Diagnostics Panel, Animated Dock, Engraved Certificate",
  },
  {
    name: "CSS",
    count: 4,
    icon: "🎨",
    description: "Performance Gauges, Uplink Loader, Koi Studies — pure CSS animations, no JavaScript required",
  },
  {
    name: "Motion Design",
    count: 5,
    icon: "🎬",
    description: "ThreeUI Launch Film, Finance Promo, Perspective UI, React Orbits — cinematic motion design sequences",
  },
];

const generators = [
  { cmd: "make:controller", desc: "CRUD skeleton that works immediately" },
  { cmd: "make:middleware", desc: "Custom middleware with correct signature" },
  { cmd: "make:model", desc: "Knex (SQL) or Mongoose (MongoDB) model" },
  { cmd: "make:service", desc: "Business logic service class" },
  { cmd: "make:request", desc: "ajv validation schema" },
  { cmd: "make:job", desc: "BullMQ background job, auto-registered" },
  { cmd: "make:event", desc: "Domain event" },
  { cmd: "make:listener", desc: "Wired to an event" },
  { cmd: "make:policy", desc: "Authorization policy" },
  { cmd: "make:route", desc: "Resourceful route, auto-registered" },
  { cmd: "make:migration", desc: "Knex migration (SQL drivers)" },
  { cmd: "make:seeder", desc: "Database seeder" },
  { cmd: "make:test", desc: "Feature test with happy-path, validation, 404, auth stubs" },
  { cmd: "make:auth", desc: "Add or replace auth strategy" },
  { cmd: "make:auth-pages", desc: "Ready-made SignUp/SignIn screens" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-gradient">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 pt-20 pb-20 sm:pt-28 sm:pb-28">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="hero-text max-w-lg">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                Build full-stack apps{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  at forging speed
                </span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                ForgeJS scaffolds a production-ready Fastify API and React
                frontend as a single workspace — with auth, database, security,
                116 UI components, and 126 interactive 3D components wired from
                the start.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/docs"
                  className="group inline-flex items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-200 hover:bg-primary-dark hover:shadow-md hover:shadow-indigo-300 transition-all duration-200"
                >
                  Get Started
                  <svg className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <a
                  href="https://github.com/sahachamod/Forgejs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  View on GitHub
                </a>
              </div>
            </div>

            {/* Terminal */}
            <div className="hero-terminal terminal-glow rounded-xl border border-slate-200/80 bg-code-bg overflow-hidden">
              <div className="flex items-center gap-1.5 border-b border-slate-700/50 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                <span className="ml-3 text-xs text-slate-500">Terminal</span>
              </div>
              <div className="p-5 font-mono text-[13px] leading-relaxed">
                <div className="text-slate-400">
                  <span className="text-green-400">$</span>{" "}
                  <span className="text-code-text">
                    npx @sahan_chamod/forgejs new my-app
                  </span>
                </div>
                <div className="mt-3 text-slate-400">
                  <span className="text-slate-500">?</span> Database:{" "}
                  <span className="text-indigo-400">PostgreSQL</span>
                </div>
                <div className="text-slate-400">
                  <span className="text-slate-500">?</span> Authentication:{" "}
                  <span className="text-indigo-400">JWT</span>
                </div>
                <div className="mt-3 text-slate-400">
                  <span className="text-green-400">✓</span>{" "}
                  <span className="text-code-text">
                    Project created successfully
                  </span>
                </div>
                <div className="text-slate-400">
                  <span className="text-green-400">✓</span>{" "}
                  <span className="text-code-text">
                    Authentication configured
                  </span>
                </div>
                <div className="text-slate-400">
                  <span className="text-green-400">✓</span>{" "}
                  <span className="text-code-text">Database connected</span>
                </div>
                <div className="text-slate-400">
                  <span className="text-green-400">✓</span>{" "}
                  <span className="text-code-text">116 UI + 126 3D components ready</span>
                </div>
                <div className="mt-3 text-slate-400">
                  <span className="text-green-400">$</span>{" "}
                  <span className="text-code-text">forgejs dev</span>
                </div>
                <div className="mt-1 text-slate-400">
                  <span className="text-blue-400">[api]</span> Server running
                  on{" "}
                  <span className="text-code-text">
                    http://localhost:4000
                  </span>
                </div>
                <div className="text-slate-400">
                  <span className="text-purple-400">[web]</span> App running on{" "}
                  <span className="text-code-text">
                    http://localhost:5173
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
      </section>

      {/* Stats Banner */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { value: "116", label: "UI Components" },
              { value: "126", label: "3D Components" },
              { value: "16", label: "Code Generators" },
              { value: "4", label: "Database Drivers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12 hero-fade">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need, nothing you don&apos;t
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              A complete application stack from day one — spend time building
              features, not wiring infrastructure.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="feature-card animate-card rounded-xl border border-slate-200 bg-white p-5"
                style={{ animationDelay: `${0.3 + i * 0.06}s` }}
              >
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${f.color}`}>
                  {f.icon}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section id="quickstart" className="relative border-t border-slate-100 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Up and running in three steps
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Go from zero to a full-stack application with authentication,
                database, and UI in under a minute.
              </p>

              <div className="mt-8 space-y-5">
                {steps.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white mt-0.5">
                      {s.step}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 mb-2">
                        {s.label}
                      </p>
                      <div className="rounded-lg bg-code-bg px-4 py-2.5 overflow-x-auto">
                        <code className="text-[13px] text-code-text whitespace-nowrap">
                          <span className="text-green-400 select-none">$ </span>
                          {s.code}
                        </code>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture preview */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900 mb-1">
                One workspace, two apps
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Every ForgeJS project is an npm workspace with a Fastify API and a React frontend.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">apps/api</p>
                      <p className="text-[10px] text-slate-500">Fastify Server</p>
                    </div>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-slate-500">
                    <div>├─ Http/Controllers</div>
                    <div>├─ Middleware</div>
                    <div>├─ Models</div>
                    <div>├─ Services</div>
                    <div>├─ Events / Listeners</div>
                    <div>├─ Jobs / Policies</div>
                    <div>└─ routes</div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-md bg-purple-100 text-purple-600">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">apps/web</p>
                      <p className="text-[10px] text-slate-500">React + Vite + Tailwind</p>
                    </div>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-slate-500">
                    <div>├─ components/ui</div>
                    <div>├─ components/3d</div>
                    <div>├─ pages</div>
                    <div>├─ layouts</div>
                    <div>├─ hooks</div>
                    <div>└─ assets</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="h-px flex-1 bg-slate-200" />
                <div className="rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-semibold text-indigo-700">
                  forgejs CLI
                </div>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UI Components */}
      <section id="components" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              116 prebuilt UI components
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Mobile-responsive Tailwind components across 8 categories. Add or
              remove with a single command. Visual gallery at{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-mono text-slate-700">/components</code>.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {componentCategories.map((cat) => (
              <div key={cat.name} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {cat.name}
                  </h3>
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-600">
                    {cat.count}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.slice(0, 8).map((item) => (
                    <span key={item} className="rounded-md bg-slate-50 border border-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      {item}
                    </span>
                  ))}
                  {cat.items.length > 8 && (
                    <span className="rounded-md bg-slate-50 border border-slate-100 px-2 py-0.5 text-xs text-slate-400">
                      +{cat.items.length - 8} more
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="inline-block rounded-lg bg-code-bg px-4 py-2.5 font-mono text-[13px]">
              <span className="text-green-400 select-none">$ </span>
              <span className="text-code-text">
                forgejs ui:add navbar sidebar button card modal datepicker
              </span>
            </div>
            <Link
              href="/components"
              className="group inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
            >
              View all 116 components
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ThreeUI 3D Components */}
      <section id="threeui" className="border-t border-slate-100 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 mb-4">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
              Powered by ThreeUI
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              126 interactive 3D components
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              GPU-optimized Three.js components included by default. IntersectionObserver keeps only 4-8 active WebGL contexts at a time. Live gallery at{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-mono text-slate-700">/3d</code>.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {threeUICategories.map((cat) => (
              <div key={cat.name} className="rounded-xl border border-slate-200 bg-white p-4 hover:border-violet-200 hover:shadow-sm transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                    <span>{cat.icon}</span>
                    {cat.name}
                  </h3>
                  <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-600">
                    {cat.count}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">{cat.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/3d"
              className="group inline-flex items-center gap-2 rounded-lg border border-violet-200 bg-white px-5 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-50 hover:border-violet-300 transition-all duration-200"
            >
              Browse all 126 3D components
              <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Database Designer */}
      <section id="db-designer" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 mb-4">
                Dev Tool
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Visual Database Designer
              </h2>
              <p className="mt-3 text-base text-slate-600 sm:text-lg">
                Design your database schema visually at{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-mono text-slate-700">/dev/database</code>{" "}
                — no SQL required.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Three tabs: Add Table, SQL Editor, ERD",
                  "Create tables visually with column types, keys, defaults",
                  "Import SQL — paste CREATE TABLE statements",
                  "Export schema as SQL ready for migrations",
                  "Define one-to-one, one-to-many, many-to-many relationships",
                  "Auto-layout ERD with drag-and-drop positioning",
                  "Color-coded relation lines",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <svg className="h-4 w-4 shrink-0 mt-0.5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 text-sky-600">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125v-3.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">/dev/database</p>
                  <p className="text-[11px] text-slate-500">Entity Relationship Designer</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-700">users</span>
                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">PK</span>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-slate-500">
                    <div>id: serial</div>
                    <div>name: varchar(255)</div>
                    <div>email: varchar(255) unique</div>
                    <div>created_at: timestamp</div>
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <div className="h-px w-8 bg-indigo-300" />
                    <span className="font-medium text-indigo-500">1:N</span>
                    <div className="h-px w-8 bg-indigo-300" />
                  </div>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-700">posts</span>
                    <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">PK+FK</span>
                  </div>
                  <div className="space-y-1 font-mono text-[11px] text-slate-500">
                    <div>id: serial</div>
                    <div>title: varchar(255)</div>
                    <div>user_id: integer → users.id</div>
                    <div>published_at: timestamp</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Generators */}
      <section id="generators" className="border-t border-slate-100 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              16 code generators
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Every generator produces working code — not empty stubs. Controllers come with CRUD, tests come with happy-path and edge cases.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {generators.map((g) => (
              <div key={g.cmd} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
                <code className="shrink-0 rounded bg-code-bg px-2 py-1 text-xs text-code-text font-mono">
                  {g.cmd}
                </code>
                <span className="text-sm text-slate-500 truncate">{g.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production & Security */}
      <section id="production" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Production-ready from day one
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Security hardening, supply-chain protection, observability, and DevOps — all on by default.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600 mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-3">Production Hardening</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>Helmet security headers</li>
                <li>Rate limiting</li>
                <li>Schema validation</li>
                <li>Allowlisted CORS origin</li>
                <li>Redis-backed sessions</li>
                <li>Path-traversal-safe file storage</li>
                <li>Vitest testing framework</li>
                <li>Docker + CI included</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75M3.75 21.75h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H3.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-3">Supply-Chain Security</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>CI fails on high/critical vulns</li>
                <li>CycloneDX SBOM on every CI run</li>
                <li>CodeQL static analysis</li>
                <li>Dependabot for npm &amp; GitHub Actions</li>
                <li>Sanitized CLI inputs</li>
                <li>Audit command for readiness checks</li>
                <li>gh:protect for branch protection</li>
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600 mb-4">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-slate-900 mb-3">App-Layer Building Blocks</h3>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>BullMQ + Redis job queue</li>
                <li>In-process event/listener system</li>
                <li>Gate.authorize() policies</li>
                <li>Redis-backed cache</li>
                <li>Mail service (log + SMTP)</li>
                <li>Local file storage</li>
                <li>OpenAPI/Swagger docs at /docs</li>
                <li>Built-in documentation page</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-20 sm:py-24">
          <div className="cta-gradient rounded-2xl px-8 py-14 text-center sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ready to start building?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-slate-600 sm:text-lg">
              Go from an empty directory to a production-grade full-stack app
              with 219 components in under a minute.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/docs"
                className="group inline-flex items-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white shadow-sm shadow-indigo-200 hover:bg-primary-dark hover:shadow-md hover:shadow-indigo-300 transition-all duration-200"
              >
                Read the Documentation
                <svg className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="https://github.com/sahachamod/Forgejs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                Star on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

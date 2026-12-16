"use client";

import { useState, useEffect } from "react";

const sections = [
  {
    title: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction" },
      { id: "installation", label: "Installation" },
      { id: "project-structure", label: "Project Structure" },
      { id: "running-the-app", label: "Running the App" },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { id: "database", label: "Database" },
      { id: "authentication", label: "Authentication" },
      { id: "controllers", label: "Controllers & Routes" },
      { id: "models", label: "Models" },
      { id: "middleware", label: "Middleware" },
      { id: "services", label: "Services" },
    ],
  },
  {
    title: "Advanced",
    items: [
      { id: "events-listeners", label: "Events & Listeners" },
      { id: "jobs-queues", label: "Jobs & Queues" },
      { id: "policies", label: "Policies & Authorization" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { id: "ui-components", label: "UI Components" },
      { id: "threeui-components", label: "ThreeUI 3D Components" },
      { id: "material-ui", label: "Material UI" },
    ],
  },
  {
    title: "Dev Tools",
    items: [
      { id: "database-designer", label: "Visual Database Designer" },
      { id: "component-gallery", label: "Component Gallery" },
      { id: "docs-page", label: "Built-in Docs Page" },
    ],
  },
  {
    title: "Production",
    items: [
      { id: "testing", label: "Testing" },
      { id: "production-audit", label: "Production Audit" },
      { id: "supply-chain", label: "Supply-Chain Security" },
      { id: "observability", label: "Observability" },
      { id: "deployment", label: "Deployment" },
      { id: "cli-reference", label: "CLI Reference" },
      { id: "full-workflow", label: "Full Workflow" },
    ],
  },
];

export default function DocsSidebar() {
  const [activeId, setActiveId] = useState("introduction");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = sections.flatMap((s) => s.items.map((i) => i.id));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white shadow-lg active:scale-95 transition-all duration-200 hover:shadow-xl"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
        </svg>
        Sections
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/20"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-72 overflow-y-auto border-r border-slate-200 bg-white px-6 py-8 transition-transform duration-200 lg:sticky lg:block`}
      >
        <nav>
          {sections.map((group) => (
            <div key={group.title} className="mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                {group.title}
              </h4>
              <ul className="space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleClick(item.id)}
                      className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                        activeId === item.id
                          ? "bg-indigo-50 font-medium text-primary-dark"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}

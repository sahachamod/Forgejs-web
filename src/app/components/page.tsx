"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";

const allComponents = [
  { name: "Navbar", category: "Layout", description: "Responsive navigation bar with mobile hamburger menu" },
  { name: "Sidebar", category: "Layout", description: "Collapsible sidebar with nested navigation links" },
  { name: "Footer", category: "Layout", description: "Site footer with multi-column link layout" },
  { name: "Breadcrumb", category: "Layout", description: "Hierarchical breadcrumb trail navigation" },
  { name: "Stepper", category: "Layout", description: "Multi-step progress indicator" },
  { name: "PageHeader", category: "Layout", description: "Page title section with actions and breadcrumbs" },
  { name: "Divider", category: "Layout", description: "Horizontal or vertical content separator" },
  { name: "Container", category: "Layout", description: "Max-width centered content wrapper" },
  { name: "Stack", category: "Layout", description: "Vertical or horizontal flex stack with spacing" },
  { name: "AspectRatio", category: "Layout", description: "Maintains a fixed aspect ratio for content" },
  { name: "ScrollArea", category: "Layout", description: "Custom scrollbar container for overflow content" },
  { name: "Collapsible", category: "Layout", description: "Expandable/collapsible content section" },
  { name: "Resizable", category: "Layout", description: "Draggable resize handles for panel layouts" },
  { name: "BottomNav", category: "Layout", description: "Mobile bottom tab navigation bar" },
  { name: "MegaMenu", category: "Layout", description: "Full-width dropdown menu with columns" },
  { name: "Button", category: "Forms", description: "Primary, secondary, outline, and ghost button variants" },
  { name: "Input", category: "Forms", description: "Text input with label, error, and helper text" },
  { name: "Dropdown", category: "Forms", description: "Dropdown menu with keyboard navigation" },
  { name: "Checkbox", category: "Forms", description: "Checkbox with label and indeterminate state" },
  { name: "RadioGroup", category: "Forms", description: "Radio button group with accessible labels" },
  { name: "Switch", category: "Forms", description: "Toggle switch for boolean values" },
  { name: "Textarea", category: "Forms", description: "Multi-line text input with auto-resize" },
  { name: "Select", category: "Forms", description: "Native-style select dropdown with custom styling" },
  { name: "Slider", category: "Forms", description: "Range slider with single or dual thumbs" },
  { name: "SearchInput", category: "Forms", description: "Search field with icon and clear button" },
  { name: "PasswordInput", category: "Forms", description: "Password field with show/hide toggle" },
  { name: "FileDropzone", category: "Forms", description: "Drag-and-drop file upload area" },
  { name: "NumberInput", category: "Forms", description: "Numeric input with increment/decrement controls" },
  { name: "PinInput", category: "Forms", description: "One-time code input with separate digit fields" },
  { name: "TagsInput", category: "Forms", description: "Tag/chip input for multiple values" },
  { name: "ToggleGroup", category: "Forms", description: "Segmented toggle button group" },
  { name: "Combobox", category: "Forms", description: "Searchable select with autocomplete" },
  { name: "FormField", category: "Forms", description: "Form field wrapper with label, error, and description" },
  { name: "FileButton", category: "Forms", description: "Styled file upload button trigger" },
  { name: "ColorSwatch", category: "Forms", description: "Color picker swatch selector" },
  { name: "DatePicker", category: "Forms", description: "Calendar-based date selection input" },
  { name: "Card", category: "Surfaces", description: "Content container with header, body, and footer" },
  { name: "Modal", category: "Surfaces", description: "Dialog overlay with backdrop and close handling" },
  { name: "Tabs", category: "Surfaces", description: "Tabbed content navigation with panels" },
  { name: "Accordion", category: "Surfaces", description: "Expandable content panels in a group" },
  { name: "Drawer", category: "Surfaces", description: "Slide-in panel from any edge of the screen" },
  { name: "Popover", category: "Surfaces", description: "Floating content anchored to a trigger element" },
  { name: "ConfirmDialog", category: "Surfaces", description: "Confirmation modal with accept/cancel actions" },
  { name: "Sheet", category: "Surfaces", description: "Bottom sheet overlay for mobile interactions" },
  { name: "CommandPalette", category: "Surfaces", description: "Keyboard-driven command search interface" },
  { name: "ContextMenu", category: "Surfaces", description: "Right-click context menu with submenus" },
  { name: "HoverCard", category: "Surfaces", description: "Card that appears on hover over a trigger" },
  { name: "Alert", category: "Feedback", description: "Inline alert banner with icon and variants" },
  { name: "Badge", category: "Feedback", description: "Small status indicator label or count" },
  { name: "Toast", category: "Feedback", description: "Temporary notification popup with auto-dismiss" },
  { name: "Toaster", category: "Feedback", description: "Toast container provider with stacking and positioning" },
  { name: "Spinner", category: "Feedback", description: "Loading spinner with size variants" },
  { name: "Tooltip", category: "Feedback", description: "Hover tooltip with arrow and positioning" },
  { name: "Progress", category: "Feedback", description: "Linear progress bar with percentage" },
  { name: "Skeleton", category: "Feedback", description: "Loading placeholder with shimmer animation" },
  { name: "EmptyState", category: "Feedback", description: "Placeholder for empty lists or search results" },
  { name: "Banner", category: "Feedback", description: "Full-width announcement banner with dismiss" },
  { name: "Callout", category: "Feedback", description: "Highlighted information callout box" },
  { name: "Countdown", category: "Feedback", description: "Countdown timer display" },
  { name: "LoadingOverlay", category: "Feedback", description: "Full-screen loading overlay with spinner" },
  { name: "InlineAlert", category: "Feedback", description: "Compact inline alert for form fields" },
  { name: "NotificationItem", category: "Feedback", description: "Notification list item with avatar and timestamp" },
  { name: "Avatar", category: "Data Display", description: "User avatar with image, initials, or icon" },
  { name: "AvatarGroup", category: "Data Display", description: "Stacked avatar group with overflow count" },
  { name: "Table", category: "Data Display", description: "Data table with sorting and responsive layout" },
  { name: "Pagination", category: "Data Display", description: "Page navigation with prev/next and page numbers" },
  { name: "StatCard", category: "Data Display", description: "Statistic display card with trend indicator" },
  { name: "Rating", category: "Data Display", description: "Star rating display and input" },
  { name: "Timeline", category: "Data Display", description: "Vertical timeline with events and dates" },
  { name: "DescriptionList", category: "Data Display", description: "Key-value description list layout" },
  { name: "Chip", category: "Data Display", description: "Removable chip/tag element" },
  { name: "TreeView", category: "Data Display", description: "Hierarchical tree with expand/collapse" },
  { name: "Calendar", category: "Data Display", description: "Month calendar view with event markers" },
  { name: "List", category: "Data Display", description: "Styled list with icons and actions" },
  { name: "PricingCard", category: "Data Display", description: "Pricing tier card with features list" },
  { name: "TestimonialCard", category: "Data Display", description: "Customer testimonial with avatar and quote" },
  { name: "FeatureCard", category: "Data Display", description: "Feature highlight card with icon" },
  { name: "UserCard", category: "Data Display", description: "User profile card with avatar and details" },
  { name: "MetricBar", category: "Data Display", description: "Horizontal metric bar with label and value" },
  { name: "ActivityFeed", category: "Data Display", description: "Activity stream with timestamps" },
  { name: "FileList", category: "Data Display", description: "File listing with icons, sizes, and actions" },
  { name: "SortableHeader", category: "Data Display", description: "Table header with sort direction indicators" },
  { name: "KanbanColumn", category: "Data Display", description: "Kanban board column with draggable cards" },
  { name: "Stat", category: "Data Display", description: "Compact stat display with label and value" },
  { name: "ComparisonTable", category: "Data Display", description: "Feature comparison table with checkmarks" },
  { name: "Marquee", category: "Data Display", description: "Scrolling marquee text or content" },
  { name: "CopyButton", category: "Utility", description: "Click-to-copy button with confirmation" },
  { name: "Kbd", category: "Utility", description: "Keyboard shortcut display element" },
  { name: "CodeBlock", category: "Utility", description: "Syntax-highlighted code block with copy" },
  { name: "Truncate", category: "Utility", description: "Text truncation with expand/collapse" },
  { name: "Highlight", category: "Utility", description: "Text highlighter for search matches" },
  { name: "ScrollToTop", category: "Utility", description: "Floating scroll-to-top button" },
  { name: "ThemeSwitcher", category: "Utility", description: "Light/dark/system theme toggle" },
  { name: "VisuallyHidden", category: "Utility", description: "Accessible screen-reader-only content" },
  { name: "StepperForm", category: "Utility", description: "Multi-step form wizard with validation" },
  { name: "BarChart", category: "Charts", description: "Vertical bar chart with labels and tooltips" },
  { name: "HorizontalBarChart", category: "Charts", description: "Horizontal bar chart for ranking data" },
  { name: "LineChart", category: "Charts", description: "Single-line chart with data points" },
  { name: "MultiLineChart", category: "Charts", description: "Multi-series line chart with legend" },
  { name: "AreaChart", category: "Charts", description: "Filled area chart with gradient" },
  { name: "DonutChart", category: "Charts", description: "Donut chart with center label" },
  { name: "PieChart", category: "Charts", description: "Pie chart with percentage labels" },
  { name: "Sparkline", category: "Charts", description: "Inline mini chart for trends" },
  { name: "ProgressRing", category: "Charts", description: "Circular progress indicator" },
  { name: "RadarChart", category: "Charts", description: "Radar/spider chart for multi-axis data" },
  { name: "Heatmap", category: "Charts", description: "Grid heatmap with color intensity" },
  { name: "SignIn", category: "Pages", description: "Complete sign-in page with form and social auth" },
  { name: "SignUp", category: "Pages", description: "Registration page with password strength indicator" },
  { name: "ForgotPassword", category: "Pages", description: "Password reset request page" },
  { name: "Landing", category: "Pages", description: "Marketing landing page with hero and features" },
  { name: "AdminDashboard", category: "Pages", description: "Admin dashboard with stats, charts, and tables" },
  { name: "SuperAdminDashboard", category: "Pages", description: "Super admin panel with system-level controls" },
  { name: "SearchDashboard", category: "Pages", description: "Search results page with filters and sorting" },
  { name: "UserProfile", category: "Pages", description: "User profile page with avatar and settings" },
  { name: "NavbarDark", category: "Pages", description: "Dark-themed navigation bar variant" },
  { name: "DashboardSidebar", category: "Pages", description: "Dashboard sidebar with collapsible groups" },
];

const categories = ["All", "Layout", "Forms", "Surfaces", "Feedback", "Data Display", "Utility", "Charts", "Pages"];
const ITEMS_PER_PAGE = 12;
const categoryColors: Record<string, string> = {
  Layout: "bg-blue-50 text-blue-700 border-blue-200",
  Forms: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Surfaces: "bg-violet-50 text-violet-700 border-violet-200",
  Feedback: "bg-amber-50 text-amber-700 border-amber-200",
  "Data Display": "bg-sky-50 text-sky-700 border-sky-200",
  Utility: "bg-slate-100 text-slate-700 border-slate-200",
  Charts: "bg-rose-50 text-rose-700 border-rose-200",
  Pages: "bg-indigo-50 text-indigo-700 border-indigo-200",
};

/* ─── Live interactive preview components ─── */

function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <button onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${on ? "bg-indigo-600" : "bg-gray-300"}`}>
      <span className={`block w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 absolute top-0.5 ${on ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}
function CheckboxDemo() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <div className="space-y-2">
      {[{ label: "Notifications", val: a, set: setA }, { label: "Dark mode", val: b, set: setB }].map((c) => (
        <label key={c.label} className="flex items-center gap-2 cursor-pointer select-none">
          <input type="checkbox" checked={c.val} onChange={() => c.set(!c.val)} className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
          <span className="text-xs text-gray-700">{c.label}</span>
        </label>
      ))}
    </div>
  );
}
function RadioDemo() {
  const [v, setV] = useState("sm");
  return (
    <div className="flex gap-3">
      {["sm", "md", "lg"].map((s) => (
        <label key={s} className="flex items-center gap-1.5 cursor-pointer select-none">
          <input type="radio" name="radio-demo" checked={v === s} onChange={() => setV(s)} className="w-3.5 h-3.5 text-indigo-600 focus:ring-indigo-500" />
          <span className="text-xs text-gray-700 uppercase">{s}</span>
        </label>
      ))}
    </div>
  );
}
function TabsDemo() {
  const [t, setT] = useState(0);
  const tabs = ["Overview", "Details", "Reviews"];
  return (
    <div className="w-full">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setT(i)} className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${i === t ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>{tab}</button>
        ))}
      </div>
      <div className="p-2 text-[11px] text-gray-600">{["Product overview content", "Technical details here", "Customer reviews"][t]}</div>
    </div>
  );
}
function AccordionDemo() {
  const [open, setOpen] = useState(0);
  return (
    <div className="w-full space-y-1">
      {["What is ForgeJS?", "How to install?", "Pricing"].map((q, i) => (
        <div key={q} className="border border-gray-200 rounded-lg overflow-hidden">
          <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between px-3 py-1.5 text-xs font-medium text-gray-800 hover:bg-gray-50">
            {q}
            <span className={`transition-transform ${open === i ? "rotate-180" : ""}`}>&#9662;</span>
          </button>
          {open === i && <div className="px-3 pb-2 text-[11px] text-gray-500">Lorem ipsum dolor sit amet, consectetur adipiscing.</div>}
        </div>
      ))}
    </div>
  );
}
function ModalDemo() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(true)} className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700 active:scale-95 transition-all">Open Modal</button>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShow(false)}>
          <div className="bg-white rounded-xl shadow-2xl p-5 w-72 mx-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Confirm Action</h3>
            <p className="text-xs text-gray-500 mb-4">Are you sure you want to continue?</p>
            <div className="flex gap-2 justify-end">
              <button onClick={() => setShow(false)} className="px-3 py-1.5 text-xs text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50">Cancel</button>
              <button onClick={() => setShow(false)} className="px-3 py-1.5 text-xs text-white bg-indigo-600 rounded-md hover:bg-indigo-700">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
function TooltipDemo() {
  return (
    <div className="relative group inline-block">
      <button className="px-3 py-1.5 text-xs text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50">Hover me</button>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-gray-900 text-white text-[10px] rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Tooltip content
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
      </div>
    </div>
  );
}
function SliderDemo() {
  const [v, setV] = useState(60);
  return (
    <div className="w-full">
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} className="w-full h-2 rounded-full appearance-none bg-gray-200 accent-indigo-600 cursor-pointer" />
      <div className="text-[11px] text-gray-500 mt-1">Value: {v}%</div>
    </div>
  );
}
function NumberInputDemo() {
  const [v, setV] = useState(5);
  return (
    <div className="inline-flex items-center border border-gray-300 rounded-lg overflow-hidden">
      <button onClick={() => setV(Math.max(0, v - 1))} className="px-2.5 py-1 text-gray-500 hover:bg-gray-100 text-sm font-medium">−</button>
      <span className="px-3 py-1 text-sm font-semibold text-gray-800 border-x border-gray-300 min-w-[36px] text-center">{v}</span>
      <button onClick={() => setV(v + 1)} className="px-2.5 py-1 text-gray-500 hover:bg-gray-100 text-sm font-medium">+</button>
    </div>
  );
}
function RatingDemo() {
  const [r, setR] = useState(3);
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <button key={i} onClick={() => setR(i)} className={`text-lg transition-colors ${i <= r ? "text-amber-400" : "text-gray-300"} hover:text-amber-400`}>&#9733;</button>
      ))}
    </div>
  );
}
function ToggleGroupDemo() {
  const [v, setV] = useState("list");
  return (
    <div className="inline-flex rounded-lg border border-gray-200 overflow-hidden">
      {["grid", "list", "table"].map((s) => (
        <button key={s} onClick={() => setV(s)} className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors ${v === s ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}>{s}</button>
      ))}
    </div>
  );
}
function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full border border-gray-200 rounded-lg">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-gray-800">
        Advanced Settings
        <span className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}>&#9662;</span>
      </button>
      {open && <div className="px-3 pb-2 text-[11px] text-gray-500 border-t border-gray-100 pt-2">Auto-save enabled. Debug mode off.</div>}
    </div>
  );
}
function ToastDemo() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => { setShow(true); setTimeout(() => setShow(false), 2000); }} className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700 active:scale-95 transition-all">Show Toast</button>
      {show && (
        <div className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-xl border border-gray-200 px-4 py-3 flex items-center gap-2 animate-[slideUp_0.3s_ease-out]">
          <span className="w-5 h-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center">✓</span>
          <span className="text-sm text-gray-800 font-medium">Saved successfully!</span>
        </div>
      )}
    </>
  );
}
function ChipDemo() {
  const [chips, setChips] = useState(["React", "TypeScript", "Tailwind"]);
  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((c) => (
        <span key={c} className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-700 text-xs px-2.5 py-0.5 rounded-full font-medium">
          {c}
          <button onClick={() => setChips(chips.filter((x) => x !== c))} className="text-indigo-400 hover:text-indigo-700">×</button>
        </span>
      ))}
    </div>
  );
}
function PaginationDemo() {
  const [p, setP] = useState(2);
  return (
    <div className="flex items-center gap-1">
      <button onClick={() => setP(Math.max(1, p-1))} className="px-2 py-1 text-xs text-gray-500 border border-gray-200 rounded hover:bg-gray-50">‹</button>
      {[1,2,3,4,5].map((n) => (
        <button key={n} onClick={() => setP(n)} className={`w-7 h-7 text-xs rounded font-medium transition-colors ${n === p ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>{n}</button>
      ))}
      <button onClick={() => setP(Math.min(5, p+1))} className="px-2 py-1 text-xs text-gray-500 border border-gray-200 rounded hover:bg-gray-50">›</button>
    </div>
  );
}
function ThemeSwitcherDemo() {
  const [m, setM] = useState<"light"|"dark">("light");
  return (
    <button onClick={() => setM(m === "light" ? "dark" : "light")} className={`w-9 h-9 rounded-full flex items-center justify-center text-lg transition-colors ${m === "dark" ? "bg-gray-800 text-yellow-300" : "bg-yellow-100 text-yellow-600"}`}>
      {m === "dark" ? "☽" : "☀"}
    </button>
  );
}

function LivePreview({ name }: { name: string }) {
  switch (name) {
    // ── Layout ──
    case "Navbar":
      return (
        <nav className="w-full bg-white rounded-lg shadow-sm border border-gray-200 px-3 py-2 flex items-center">
          <div className="w-6 h-6 rounded-md bg-indigo-600" />
          <div className="flex gap-3 ml-auto items-center">
            <span className="text-[11px] text-gray-500 hover:text-gray-900 cursor-pointer">Home</span>
            <span className="text-[11px] text-gray-500 hover:text-gray-900 cursor-pointer">About</span>
            <span className="text-[11px] text-gray-500 hover:text-gray-900 cursor-pointer">Blog</span>
            <button className="px-2.5 py-1 bg-indigo-600 text-white text-[10px] rounded-md hover:bg-indigo-700">Sign up</button>
          </div>
        </nav>
      );
    case "Sidebar":
      return (
        <div className="flex w-full h-full rounded-lg border border-gray-200 overflow-hidden">
          <div className="w-28 bg-gray-50 border-r border-gray-200 p-2 flex flex-col gap-0.5">
            <div className="text-[10px] font-semibold text-gray-800 mb-1">Menu</div>
            {["Dashboard","Users","Settings","Reports"].map((x,i) => <div key={x} className={`px-2 py-1 rounded text-[10px] cursor-pointer ${i===0 ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-500 hover:bg-gray-100"}`}>{x}</div>)}
          </div>
          <div className="flex-1 p-2"><div className="text-[10px] font-medium text-gray-700">Dashboard</div><div className="text-[9px] text-gray-400 mt-0.5">Content area</div></div>
        </div>
      );
    case "Footer":
      return (
        <footer className="w-full bg-gray-900 rounded-lg px-4 py-3">
          <div className="flex gap-6">
            <div><div className="text-[9px] font-semibold text-white/70 uppercase mb-1">Product</div>{["Features","Pricing"].map(x => <div key={x} className="text-[9px] text-white/40 hover:text-white/70 cursor-pointer">{x}</div>)}</div>
            <div><div className="text-[9px] font-semibold text-white/70 uppercase mb-1">Company</div>{["About","Blog"].map(x => <div key={x} className="text-[9px] text-white/40 hover:text-white/70 cursor-pointer">{x}</div>)}</div>
            <div><div className="text-[9px] font-semibold text-white/70 uppercase mb-1">Legal</div>{["Privacy","Terms"].map(x => <div key={x} className="text-[9px] text-white/40 hover:text-white/70 cursor-pointer">{x}</div>)}</div>
          </div>
        </footer>
      );
    case "Breadcrumb":
      return (
        <nav className="flex items-center gap-1.5 text-xs">
          <a className="text-indigo-600 hover:underline cursor-pointer">Home</a><span className="text-gray-300">/</span>
          <a className="text-indigo-600 hover:underline cursor-pointer">Products</a><span className="text-gray-300">/</span>
          <span className="text-gray-500">Details</span>
        </nav>
      );
    case "Stepper":
      return (
        <div className="flex items-center gap-0">
          {[{n:1,done:true},{n:2,done:true},{n:3,done:false}].map((s,i) => (
            <div key={i} className="flex items-center">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${s.done ? "bg-indigo-600 text-white" : "border-2 border-gray-300 text-gray-400"}`}>{s.done ? "✓" : s.n}</div>
              {i < 2 && <div className={`w-10 h-0.5 ${s.done ? "bg-indigo-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>
      );
    case "PageHeader":
      return (
        <div className="w-full flex items-center justify-between">
          <div><div className="text-sm font-bold text-gray-900">Page Title</div><div className="text-[11px] text-gray-500">Subtitle description here</div></div>
          <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700">Action</button>
        </div>
      );
    case "Divider":
      return (
        <div className="w-full space-y-2">
          <div className="text-xs text-gray-600">Section A</div>
          <hr className="border-gray-200" />
          <div className="text-xs text-gray-600">Section B</div>
        </div>
      );
    case "Container":
      return (
        <div className="w-full border border-dashed border-gray-300 rounded-lg p-3">
          <div className="max-w-[140px] mx-auto bg-indigo-50 rounded p-2 text-center text-[10px] text-indigo-600 font-medium">max-w centered content</div>
        </div>
      );
    case "Stack":
      return (
        <div className="flex gap-2">
          <div className="flex flex-col gap-1.5">{[1,2,3].map(i => <div key={i} className="w-16 h-5 rounded bg-indigo-100 border border-indigo-200 text-[8px] text-indigo-600 flex items-center justify-center">Item {i}</div>)}</div>
          <div className="flex gap-1.5 items-start">{[1,2,3].map(i => <div key={i} className="w-12 h-8 rounded bg-emerald-100 border border-emerald-200 text-[8px] text-emerald-600 flex items-center justify-center">H{i}</div>)}</div>
        </div>
      );
    case "AspectRatio":
      return (
        <div className="w-28 bg-gray-100 rounded border border-gray-200 relative" style={{aspectRatio:"16/9"}}>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-400 font-medium">16:9</div>
        </div>
      );
    case "ScrollArea":
      return (
        <div className="w-full max-w-[180px] h-20 overflow-y-auto rounded border border-gray-200 bg-white p-2 text-[11px] text-gray-600 scrollbar-thin">
          {Array.from({length:8},(_, i) => <div key={i} className="py-1 border-b border-gray-100 last:border-0">Scrollable item {i+1}</div>)}
        </div>
      );
    case "Resizable":
      return (
        <div className="flex w-full h-16 rounded border border-gray-200 overflow-hidden">
          <div className="flex-1 bg-blue-50 p-1.5 text-[9px] text-blue-600">Panel A</div>
          <div className="w-1.5 bg-gray-300 cursor-col-resize hover:bg-indigo-400 transition-colors" />
          <div className="flex-1 bg-green-50 p-1.5 text-[9px] text-green-600">Panel B</div>
        </div>
      );
    case "BottomNav":
      return (
        <div className="w-full bg-white rounded-xl shadow-lg border border-gray-200 px-2 py-1.5 flex items-center justify-around">
          {[{icon:"🏠",label:"Home",active:true},{icon:"🔍",label:"Search"},{icon:"❤️",label:"Favs"},{icon:"👤",label:"Profile"}].map(x => (
            <button key={x.label} className={`flex flex-col items-center gap-0.5 px-2 py-0.5 rounded-lg ${x.active ? "text-indigo-600" : "text-gray-400"}`}>
              <span className="text-sm">{x.icon}</span><span className="text-[8px] font-medium">{x.label}</span>
            </button>
          ))}
        </div>
      );
    case "MegaMenu":
      return (
        <div className="w-full">
          <div className="flex gap-3 mb-1">{["Products","Solutions","Resources"].map(x => <span key={x} className="text-[11px] text-gray-600 hover:text-indigo-600 cursor-pointer">{x}</span>)}</div>
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-2 flex gap-3">
            {["Analytics","Security","DevTools"].map(cat => <div key={cat} className="flex-1"><div className="text-[9px] font-semibold text-gray-800 mb-1">{cat}</div><div className="text-[8px] text-gray-400">Feature 1</div><div className="text-[8px] text-gray-400">Feature 2</div></div>)}
          </div>
        </div>
      );

    // ── Surfaces (missing ones) ──
    case "Drawer":
      return (
        <div className="relative w-full h-20 rounded-lg bg-gray-100 overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-white shadow-xl border-l border-gray-200 p-2">
            <div className="text-[10px] font-semibold text-gray-800">Drawer</div>
            <div className="text-[9px] text-gray-400 mt-0.5">Slide-in panel</div>
          </div>
        </div>
      );
    case "ConfirmDialog":
      return (
        <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-3 w-44">
          <div className="text-xs font-semibold text-gray-900">Delete item?</div>
          <div className="text-[10px] text-gray-500 mt-0.5 mb-2">This cannot be undone.</div>
          <div className="flex gap-1.5 justify-end"><button className="px-2 py-1 text-[10px] text-gray-600 border border-gray-200 rounded hover:bg-gray-50">Cancel</button><button className="px-2 py-1 text-[10px] text-white bg-red-600 rounded hover:bg-red-700">Delete</button></div>
        </div>
      );
    case "Sheet":
      return (
        <div className="relative w-full h-20 rounded-lg bg-gray-100 overflow-hidden">
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl shadow-xl border-t border-gray-200 p-2">
            <div className="w-8 h-1 rounded-full bg-gray-300 mx-auto mb-1.5" />
            <div className="text-[10px] text-gray-600">Bottom sheet content</div>
          </div>
        </div>
      );
    case "HoverCard":
      return (
        <div className="relative group inline-block">
          <span className="text-xs text-indigo-600 underline cursor-pointer">Hover me</span>
          <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 p-2.5 w-40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <div className="text-[10px] font-semibold text-gray-800">Hover Card</div>
            <div className="text-[9px] text-gray-500 mt-0.5">Shows details on hover</div>
          </div>
        </div>
      );

    // ── Feedback (missing ones) ──
    case "Toaster":
      return (
        <div className="space-y-1.5 w-44">
          {["Saved!","Uploaded","Synced"].map((m,i) => <div key={m} className="bg-white rounded-lg shadow-md border border-gray-200 px-2.5 py-1.5 flex items-center gap-1.5 text-[11px]" style={{opacity: 1-i*0.25}}><span className="text-green-500">✓</span><span className="text-gray-700">{m}</span></div>)}
        </div>
      );
    case "EmptyState":
      return (
        <div className="text-center py-2"><div className="text-2xl mb-1">📭</div><div className="text-xs font-medium text-gray-700">No results found</div><div className="text-[10px] text-gray-400">Try adjusting your search</div></div>
      );
    case "Callout":
      return (
        <div className="w-full max-w-[200px] bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-start gap-2">
          <span className="text-amber-500 mt-0.5">⚠️</span>
          <div><div className="text-xs font-semibold text-amber-800">Warning</div><div className="text-[11px] text-amber-600">Please review before continuing.</div></div>
        </div>
      );
    case "Countdown":
      return (
        <div className="flex gap-2">{[{v:"02",l:"hrs"},{v:"34",l:"min"},{v:"56",l:"sec"}].map(x => <div key={x.l} className="text-center"><div className="text-lg font-bold text-gray-900 bg-gray-100 rounded-lg w-10 h-10 flex items-center justify-center">{x.v}</div><div className="text-[8px] text-gray-400 mt-0.5 uppercase">{x.l}</div></div>)}</div>
      );
    case "LoadingOverlay":
      return (
        <div className="relative w-full h-20 rounded-lg bg-white border border-gray-200 overflow-hidden">
          <div className="absolute inset-0 bg-white/80 flex items-center justify-center"><div className="w-5 h-5 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" /></div>
          <div className="p-2 text-[10px] text-gray-300">Content behind overlay</div>
        </div>
      );
    case "InlineAlert":
      return (
        <div className="flex items-center gap-1.5 text-[11px] text-red-600"><span>⚠</span>This field is required</div>
      );

    // ── Data Display (missing ones) ──
    case "Timeline":
      return (
        <div className="space-y-0 relative pl-4">
          <div className="absolute left-[5px] top-1 bottom-1 w-px bg-gray-200" />
          {[{t:"Deployed",d:"2m ago",c:true},{t:"Reviewed",d:"1h ago"},{t:"Created",d:"3h ago"}].map((e,i) => (
            <div key={i} className="relative flex items-start gap-2 py-1.5">
              <div className={`absolute left-[-16px] top-2 w-2.5 h-2.5 rounded-full border-2 ${e.c ? "bg-indigo-600 border-indigo-600" : "bg-white border-gray-300"}`} />
              <div><div className="text-[11px] font-medium text-gray-800">{e.t}</div><div className="text-[9px] text-gray-400">{e.d}</div></div>
            </div>
          ))}
        </div>
      );
    case "DescriptionList":
      return (
        <dl className="w-full max-w-[180px] space-y-1.5">
          {[["Name","ForgeJS"],["Version","2.1.0"],["License","MIT"]].map(([k,v]) => <div key={k} className="flex justify-between"><dt className="text-[11px] text-gray-500">{k}</dt><dd className="text-[11px] font-medium text-gray-800">{v}</dd></div>)}
        </dl>
      );
    case "TreeView":
      return (
        <div className="text-[11px] text-gray-700 space-y-0.5">
          <div className="font-medium">📁 src</div>
          <div className="pl-4">📁 components</div>
          <div className="pl-8">📄 Button.tsx</div>
          <div className="pl-8">📄 Input.tsx</div>
          <div className="pl-4">📁 pages</div>
          <div className="pl-8">📄 index.tsx</div>
        </div>
      );
    case "Calendar":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-2 w-fit">
          <div className="text-[10px] text-center font-semibold text-gray-700 mb-1">December 2026</div>
          <div className="grid grid-cols-7 gap-0.5">{["S","M","T","W","T","F","S"].map((d,i) => <div key={i} className="w-4 h-3.5 text-[7px] text-gray-400 flex items-center justify-center font-medium">{d}</div>)}
          {Array.from({length:21},(_, i) => <div key={i} className={`w-4 h-3.5 text-[7px] flex items-center justify-center rounded cursor-pointer ${i===15 ? "bg-indigo-600 text-white font-bold" : "text-gray-600 hover:bg-indigo-50"}`}>{i+1}</div>)}</div>
        </div>
      );
    case "List":
      return (
        <div className="w-full max-w-[180px] space-y-0.5">{["Dashboard","Settings","Profile"].map((x,i) => <div key={x} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer ${i===0?"bg-indigo-50 text-indigo-700":"text-gray-600 hover:bg-gray-50"} text-xs`}><span>{["📊","⚙️","👤"][i]}</span>{x}</div>)}</div>
      );
    case "KanbanColumn":
      return (
        <div className="flex gap-2">
          {[{t:"To Do",n:3},{t:"In Progress",n:2},{t:"Done",n:1}].map(col => (
            <div key={col.t} className="w-20 bg-gray-50 rounded-lg p-1.5 border border-gray-200">
              <div className="text-[8px] font-semibold text-gray-600 mb-1">{col.t}</div>
              {Array.from({length:col.n},(_, i) => <div key={i} className="bg-white rounded shadow-sm p-1 mb-1 border border-gray-100"><div className="w-full h-1.5 rounded bg-gray-200" /></div>)}
            </div>
          ))}
        </div>
      );
    case "Stat":
      return <div className="text-center"><div className="text-2xl font-bold text-gray-900">2,847</div><div className="text-[11px] text-gray-500">Active Users</div></div>;
    case "MetricBar":
      return (
        <div className="w-full max-w-[180px] space-y-1.5">
          {[{l:"CPU",v:72,c:"bg-indigo-500"},{l:"RAM",v:45,c:"bg-emerald-500"},{l:"Disk",v:89,c:"bg-amber-500"}].map(m => (
            <div key={m.l}><div className="flex justify-between text-[10px] mb-0.5"><span className="text-gray-600">{m.l}</span><span className="text-gray-800 font-medium">{m.v}%</span></div><div className="w-full h-1.5 bg-gray-200 rounded-full"><div className={`h-full ${m.c} rounded-full`} style={{width:`${m.v}%`}} /></div></div>
          ))}
        </div>
      );
    case "Marquee":
      return (
        <div className="w-full overflow-hidden"><div className="whitespace-nowrap text-xs text-gray-500 animate-[marquee_8s_linear_infinite]">🚀 ForgeJS v2.1 released — 116 UI components — 103 3D components — Visual Database Designer — </div></div>
      );

    // ── Utility (missing) ──
    case "Truncate":
      return (
        <div className="w-36"><div className="text-xs text-gray-700 truncate">This is a very long text that gets truncated when it overflows the container</div></div>
      );
    case "Highlight":
      return (
        <div className="text-xs text-gray-700">Search for <mark className="bg-yellow-200 px-0.5 rounded">ForgeJS</mark> in the docs</div>
      );
    case "ScrollToTop":
      return (
        <button className="w-9 h-9 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center hover:bg-indigo-700 active:scale-90 transition-all text-sm">↑</button>
      );
    case "VisuallyHidden":
      return (
        <div className="text-center"><div className="text-xs text-gray-700 mb-1">Label visible</div><div className="text-[10px] text-gray-400 italic border border-dashed border-gray-300 rounded px-2 py-1">sr-only content (hidden visually)</div></div>
      );
    case "StepperForm":
      return (
        <div className="w-full max-w-[200px]"><div className="flex items-center justify-between mb-2">{["Info","Payment","Done"].map((s,i) => <div key={s} className={`text-[9px] font-medium ${i===0?"text-indigo-600":"text-gray-400"}`}>{s}</div>)}</div><div className="w-full h-1.5 bg-gray-200 rounded-full"><div className="h-full w-1/3 bg-indigo-600 rounded-full" /></div></div>
      );

    // ── Charts (missing) ──
    case "HorizontalBarChart":
      return (
        <div className="w-full max-w-[160px] space-y-1.5">
          {[{l:"React",w:"85%"},{l:"Vue",w:"65%"},{l:"Svelte",w:"40%"}].map(b => <div key={b.l} className="flex items-center gap-1.5"><span className="text-[9px] text-gray-500 w-10">{b.l}</span><div className="flex-1 h-3 bg-gray-100 rounded-full"><div className="h-full bg-indigo-500 rounded-full" style={{width:b.w}} /></div></div>)}
        </div>
      );
    case "MultiLineChart":
      return (
        <svg viewBox="0 0 140 60" className="w-36 h-16"><polyline points="5,45 25,30 45,38 65,12 85,25 105,8 135,22" fill="none" stroke="#6366f1" strokeWidth="2" /><polyline points="5,35 25,42 45,28 65,32 85,18 105,30 135,15" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" /></svg>
      );
    case "RadarChart":
      return (
        <svg viewBox="0 0 80 80" className="w-16 h-16"><polygon points="40,10 65,30 55,60 25,60 15,30" fill="none" stroke="#e5e7eb" strokeWidth="1" /><polygon points="40,20 55,32 50,52 30,52 25,32" fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.5" /></svg>
      );

    // ── Pages (missing) ──
    case "SignUp":
      return (
        <div className="w-full max-w-[180px] mx-auto space-y-1.5">
          <div className="text-xs font-semibold text-gray-800 text-center">Create Account</div>
          <div className="flex gap-1.5"><input placeholder="First" className="flex-1 px-2 py-1 text-[10px] border border-gray-300 rounded-md outline-none w-0" /><input placeholder="Last" className="flex-1 px-2 py-1 text-[10px] border border-gray-300 rounded-md outline-none w-0" /></div>
          <input placeholder="Email" className="w-full px-2 py-1 text-[10px] border border-gray-300 rounded-md outline-none" />
          <button className="w-full py-1 bg-indigo-600 text-white text-[10px] rounded-md hover:bg-indigo-700">Create</button>
        </div>
      );
    case "ForgotPassword":
      return (
        <div className="w-full max-w-[180px] mx-auto space-y-1.5 text-center">
          <div className="text-xs font-semibold text-gray-800">Reset Password</div>
          <div className="text-[10px] text-gray-500">Enter your email to reset</div>
          <input placeholder="you@example.com" className="w-full px-2 py-1 text-[10px] border border-gray-300 rounded-md outline-none" />
          <button className="w-full py-1 bg-indigo-600 text-white text-[10px] rounded-md hover:bg-indigo-700">Send Link</button>
        </div>
      );
    case "Landing":
      return (
        <div className="text-center w-full">
          <div className="text-sm font-bold text-gray-900">Build Faster</div>
          <div className="text-[10px] text-gray-500 mt-0.5">The full-stack framework</div>
          <button className="mt-1.5 px-3 py-1 bg-indigo-600 text-white text-[10px] rounded-md hover:bg-indigo-700">Get Started →</button>
        </div>
      );
    case "SearchDashboard":
      return (
        <div className="w-full max-w-[200px]">
          <div className="relative mb-1.5"><input placeholder="Search..." className="w-full pl-6 pr-2 py-1 text-[10px] border border-gray-300 rounded-md outline-none" /><span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-400">🔍</span></div>
          {[1,2].map(i => <div key={i} className="bg-gray-50 rounded px-2 py-1.5 mb-1 text-[10px] text-gray-600 border border-gray-100">Result item {i}</div>)}
        </div>
      );
    case "UserProfile":
      return (
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm flex items-center justify-center font-bold">JD</div>
          <div><div className="text-xs font-semibold text-gray-800">John Doe</div><div className="text-[10px] text-gray-500">john@example.com</div></div>
        </div>
      );
    case "NavbarDark":
      return (
        <nav className="w-full bg-gray-900 rounded-lg px-3 py-2 flex items-center">
          <div className="w-5 h-5 rounded bg-indigo-500" />
          <div className="flex gap-3 ml-auto items-center">
            <span className="text-[11px] text-gray-400 hover:text-white cursor-pointer">Home</span>
            <span className="text-[11px] text-gray-400 hover:text-white cursor-pointer">Docs</span>
            <button className="px-2 py-1 bg-indigo-600 text-white text-[10px] rounded-md">Sign in</button>
          </div>
        </nav>
      );
    case "DashboardSidebar":
      return (
        <div className="w-28 bg-gray-900 rounded-lg p-2 flex flex-col gap-0.5">
          <div className="text-[10px] font-semibold text-white mb-1">Dashboard</div>
          {["Overview","Analytics","Users","Settings"].map((x,i) => <div key={x} className={`px-2 py-1 rounded text-[10px] cursor-pointer ${i===0 ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-300"}`}>{x}</div>)}
        </div>
      );
    case "SuperAdminDashboard":
      return (
        <div className="flex w-full h-full gap-1.5">
          <div className="w-8 bg-red-900 rounded-l py-2 flex flex-col items-center gap-2">{[1,2,3].map(i => <div key={i} className="w-4 h-4 rounded bg-white/20" />)}</div>
          <div className="flex-1 p-1"><div className="text-[9px] font-semibold text-gray-700 mb-1">System Admin</div><div className="flex gap-1">{[1,2].map(i => <div key={i} className="flex-1 h-6 rounded bg-red-50 border border-red-200 p-1 text-[7px] text-red-600">Panel {i}</div>)}</div></div>
        </div>
      );

    case "PricingCard":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-2.5 w-32 text-center shadow-sm">
          <div className="text-[10px] font-semibold text-gray-700">Pro</div>
          <div className="text-lg font-bold text-gray-900 my-0.5">$19<span className="text-[10px] text-gray-400 font-normal">/mo</span></div>
          <button className="w-full py-1 bg-indigo-600 text-white text-[10px] rounded-md hover:bg-indigo-700 mt-1">Choose</button>
        </div>
      );
    case "TestimonialCard":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-2.5 w-44 shadow-sm">
          <div className="text-[10px] text-gray-500 italic">&ldquo;Best framework I have used.&rdquo;</div>
          <div className="flex items-center gap-1.5 mt-1.5"><div className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[7px] flex items-center justify-center font-bold">AK</div><div className="text-[9px] text-gray-700 font-medium">Alex K.</div></div>
        </div>
      );
    case "FeatureCard":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-2.5 w-40 shadow-sm">
          <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm mb-1.5">⚡</div>
          <div className="text-[11px] font-semibold text-gray-800">Fast builds</div>
          <div className="text-[9px] text-gray-500 mt-0.5">Sub-second HMR</div>
        </div>
      );
    case "UserCard":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-2.5 flex items-center gap-2 shadow-sm">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">JD</div>
          <div><div className="text-[11px] font-semibold text-gray-800">Jane Doe</div><div className="text-[9px] text-gray-500">Developer</div></div>
        </div>
      );
    case "ActivityFeed":
      return (
        <div className="w-full max-w-[180px] space-y-1.5">{[{a:"Alex pushed",t:"2m"},{a:"Sam reviewed",t:"1h"},{a:"Mia merged",t:"3h"}].map((x,i) => <div key={i} className="flex items-center gap-1.5 text-[10px]"><div className="w-4 h-4 rounded-full bg-gray-200" /><span className="text-gray-700">{x.a}</span><span className="text-gray-400 ml-auto">{x.t}</span></div>)}</div>
      );
    case "FileList":
      return (
        <div className="w-full max-w-[180px] space-y-0.5">{[{n:"index.tsx",s:"2.4 KB"},{n:"styles.css",s:"1.1 KB"},{n:"README.md",s:"820 B"}].map(f => <div key={f.n} className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-50 text-[10px]"><span>📄</span><span className="text-gray-800">{f.n}</span><span className="text-gray-400 ml-auto">{f.s}</span></div>)}</div>
      );
    case "SortableHeader":
      return (
        <div className="flex gap-0 border border-gray-200 rounded overflow-hidden">{[{l:"Name",s:"↑"},{l:"Date",s:""},{l:"Size",s:""}].map(h => <div key={h.l} className="flex-1 px-2 py-1.5 text-[10px] font-medium text-gray-600 bg-gray-50 border-r border-gray-200 last:border-0 cursor-pointer hover:bg-gray-100">{h.l} {h.s}</div>)}</div>
      );
    case "ComparisonTable":
      return (
        <table className="text-[9px] border border-gray-200 rounded overflow-hidden"><thead><tr className="bg-gray-50"><th className="px-2 py-1 text-gray-600 text-left">Feature</th><th className="px-2 py-1">Free</th><th className="px-2 py-1">Pro</th></tr></thead><tbody>{[["Auth","✓","✓"],["API","—","✓"],["Support","—","✓"]].map(([f,a,b]) => <tr key={f} className="border-t border-gray-100"><td className="px-2 py-1 text-gray-700">{f}</td><td className="px-2 py-1 text-center">{a}</td><td className="px-2 py-1 text-center text-indigo-600">{b}</td></tr>)}</tbody></table>
      );

    case "Button":
      return (
        <div className="flex flex-wrap gap-2">
          <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700 active:scale-95 transition-all shadow-sm">Primary</button>
          <button className="px-3 py-1.5 border border-gray-300 text-gray-700 text-xs rounded-md hover:bg-gray-50 active:scale-95 transition-all">Secondary</button>
          <button className="px-3 py-1.5 text-indigo-600 text-xs rounded-md hover:bg-indigo-50 active:scale-95 transition-all">Ghost</button>
        </div>
      );
    case "Input":
      return (
        <div className="w-full max-w-[180px]"><label className="text-[11px] font-medium text-gray-700 block mb-1">Email</label><input type="text" placeholder="you@example.com" className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all" /></div>
      );
    case "Checkbox": return <CheckboxDemo />;
    case "RadioGroup": return <RadioDemo />;
    case "Switch": return <SwitchDemo />;
    case "Textarea":
      return <textarea rows={2} placeholder="Type your message..." className="w-full max-w-[180px] px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none resize-none" />;
    case "Select":
      return (
        <select className="px-3 py-1.5 text-xs border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none">
          <option>Select framework...</option><option>React</option><option>Vue</option><option>Svelte</option>
        </select>
      );
    case "Slider": return <SliderDemo />;
    case "SearchInput":
      return (
        <div className="relative w-full max-w-[180px]">
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs">🔍</span>
          <input type="text" placeholder="Search..." className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none" />
        </div>
      );
    case "PasswordInput":
      return <input type="password" defaultValue="password123" className="w-full max-w-[180px] px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none" />;
    case "FileDropzone":
      return (
        <div className="w-full max-w-[180px] border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-400 hover:bg-indigo-50/30 transition-colors cursor-pointer">
          <div className="text-gray-400 text-lg mb-1">📁</div>
          <div className="text-[11px] text-gray-500">Drop files or click to upload</div>
        </div>
      );
    case "NumberInput": return <NumberInputDemo />;
    case "PinInput":
      return (
        <div className="flex gap-2">{[1,2,3,4].map((i) => <input key={i} maxLength={1} className="w-8 h-9 text-center text-sm font-semibold border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none" defaultValue={i <= 2 ? String(i + 3) : ""} />)}</div>
      );
    case "TagsInput":
      return <ChipDemo />;
    case "ToggleGroup": return <ToggleGroupDemo />;
    case "ColorSwatch":
      return (
        <div className="flex gap-2">{["bg-red-500","bg-orange-500","bg-amber-400","bg-green-500","bg-blue-500","bg-violet-500"].map((c,i) => <button key={i} className={`w-7 h-7 rounded-full ${c} ring-offset-2 hover:ring-2 hover:ring-gray-400 transition-all active:scale-90`} />)}</div>
      );
    case "DatePicker":
      return <input type="date" className="px-3 py-1.5 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none" />;
    case "Dropdown":
    case "Combobox":
      return (
        <select className="px-3 py-1.5 text-xs border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-indigo-200 outline-none">
          <option>Search or select...</option><option>Option A</option><option>Option B</option><option>Option C</option>
        </select>
      );
    case "FormField":
      return (
        <div className="w-full max-w-[180px]"><label className="text-[11px] font-medium text-gray-700 block mb-1">Username</label><input type="text" className="w-full px-3 py-1.5 text-xs border border-red-300 rounded-md bg-red-50 outline-none" defaultValue="ab" /><p className="text-[10px] text-red-500 mt-0.5">Must be at least 3 characters</p></div>
      );
    case "FileButton":
      return <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-md border border-gray-300 hover:bg-gray-200 active:scale-95 transition-all">📎 Upload File</button>;

    case "Card":
      return (
        <div className="w-full max-w-[180px] bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
          <div className="h-14 bg-gradient-to-r from-indigo-500 to-violet-500" />
          <div className="p-2.5"><div className="text-xs font-semibold text-gray-800">Card Title</div><div className="text-[11px] text-gray-500 mt-0.5">Card description goes here.</div></div>
        </div>
      );
    case "Modal": return <ModalDemo />;
    case "Tabs": return <TabsDemo />;
    case "Accordion": return <AccordionDemo />;
    case "Popover": return <TooltipDemo />;
    case "Tooltip": return <TooltipDemo />;
    case "Collapsible": return <CollapsibleDemo />;
    case "CommandPalette":
      return (
        <div className="w-full max-w-[200px] bg-white rounded-xl shadow-xl border border-gray-200 p-2">
          <div className="flex items-center gap-2 px-2 py-1.5 bg-gray-50 rounded-lg border border-gray-200 mb-1.5"><span className="text-gray-400 text-xs">🔍</span><span className="text-xs text-gray-400">Type a command...</span></div>
          <div className="text-[11px] text-gray-600 px-2 py-1 bg-indigo-50 rounded text-indigo-700 font-medium">Open file</div>
          <div className="text-[11px] text-gray-500 px-2 py-1">Search project</div>
          <div className="text-[11px] text-gray-500 px-2 py-1">Toggle theme</div>
        </div>
      );
    case "ContextMenu":
      return (
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-1 w-36">
          {["Cut","Copy","Paste"].map((x) => <div key={x} className="px-3 py-1.5 text-xs text-gray-700 rounded hover:bg-indigo-50 hover:text-indigo-700 cursor-pointer">{x}</div>)}
          <div className="border-t border-gray-100 my-1" />
          <div className="px-3 py-1.5 text-xs text-red-600 rounded hover:bg-red-50 cursor-pointer">Delete</div>
        </div>
      );

    case "Alert":
      return (
        <div className="w-full max-w-[200px] bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 flex items-start gap-2">
          <span className="text-blue-500 mt-0.5">ℹ️</span>
          <div><div className="text-xs font-semibold text-blue-800">Info</div><div className="text-[11px] text-blue-600">This is an informational alert.</div></div>
        </div>
      );
    case "Badge":
      return (
        <div className="flex gap-2 flex-wrap">
          <span className="bg-green-100 text-green-700 text-xs px-2.5 py-0.5 rounded-full font-medium">Active</span>
          <span className="bg-amber-100 text-amber-700 text-xs px-2.5 py-0.5 rounded-full font-medium">Pending</span>
          <span className="bg-red-100 text-red-700 text-xs px-2.5 py-0.5 rounded-full font-medium">Error</span>
        </div>
      );
    case "Toast": return <ToastDemo />;
    case "Spinner":
      return (
        <div className="flex gap-4 items-center">
          <div className="w-6 h-6 rounded-full border-[3px] border-indigo-600 border-t-transparent animate-spin" />
          <div className="w-5 h-5 rounded-full border-2 border-gray-400 border-t-transparent animate-spin" />
        </div>
      );
    case "Progress":
      return (
        <div className="w-full max-w-[180px]"><div className="flex justify-between text-[11px] text-gray-600 mb-1"><span>Progress</span><span>72%</span></div><div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden"><div className="h-full bg-indigo-600 rounded-full transition-all" style={{width:"72%"}} /></div></div>
      );
    case "Skeleton":
      return (
        <div className="w-full max-w-[180px] animate-pulse space-y-2">
          <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-gray-200" /><div className="flex-1 space-y-1.5"><div className="h-2 bg-gray-200 rounded w-3/4" /><div className="h-2 bg-gray-200 rounded w-1/2" /></div></div>
          <div className="h-16 bg-gray-200 rounded" />
        </div>
      );
    case "Banner":
      return <div className="w-full bg-indigo-600 rounded-lg px-3 py-2 flex items-center justify-between"><span className="text-xs text-white font-medium">🎉 New feature released!</span><button className="text-white/60 hover:text-white text-sm">×</button></div>;
    case "NotificationItem":
      return (
        <div className="w-full max-w-[200px] bg-white rounded-lg border border-gray-200 p-2.5 flex gap-2.5">
          <div className="w-8 h-8 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center font-bold flex-shrink-0">JD</div>
          <div><div className="text-xs text-gray-800"><b>Jane</b> commented on your PR</div><div className="text-[10px] text-gray-400 mt-0.5">2 min ago</div></div>
        </div>
      );

    case "Avatar":
      return (
        <div className="flex gap-2 items-center">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white text-sm flex items-center justify-center font-bold">JD</div>
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white text-sm flex items-center justify-center font-bold">AK</div>
          <div className="w-10 h-10 rounded-full bg-amber-500 text-white text-sm flex items-center justify-center font-bold">MR</div>
        </div>
      );
    case "AvatarGroup":
      return (
        <div className="flex -space-x-3">
          {["bg-indigo-600","bg-emerald-600","bg-amber-500","bg-rose-500"].map((c,i) => <div key={i} className={`w-9 h-9 rounded-full ${c} border-2 border-white text-white text-xs flex items-center justify-center font-bold`}>{["JD","AK","MR","SC"][i]}</div>)}
          <div className="w-9 h-9 rounded-full bg-gray-200 border-2 border-white text-xs text-gray-600 flex items-center justify-center font-bold">+3</div>
        </div>
      );
    case "Table":
      return (
        <table className="w-full max-w-[200px] text-xs border border-gray-200 rounded overflow-hidden">
          <thead><tr className="bg-gray-50"><th className="px-2 py-1.5 text-left font-medium text-gray-600">Name</th><th className="px-2 py-1.5 text-left font-medium text-gray-600">Role</th></tr></thead>
          <tbody>{[["Alex","Dev"],["Sam","PM"],["Mia","Design"]].map(([n,r]) => <tr key={n} className="border-t border-gray-100 hover:bg-gray-50"><td className="px-2 py-1.5 text-gray-800">{n}</td><td className="px-2 py-1.5 text-gray-500">{r}</td></tr>)}</tbody>
        </table>
      );
    case "Rating": return <RatingDemo />;
    case "Pagination": return <PaginationDemo />;
    case "StatCard":
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-3 w-32 shadow-sm">
          <div className="text-[10px] text-gray-500 uppercase tracking-wider">Revenue</div>
          <div className="text-lg font-bold text-gray-900 mt-0.5">$12.4k</div>
          <div className="text-[11px] text-green-600 font-medium">↑ 12.5%</div>
        </div>
      );
    case "Chip": return <ChipDemo />;

    case "Kbd":
      return (
        <div className="flex items-center gap-1.5">
          <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono text-gray-700 shadow-sm">⌘</kbd>
          <span className="text-gray-400 text-xs">+</span>
          <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono text-gray-700 shadow-sm">K</kbd>
        </div>
      );
    case "CodeBlock":
      return (
        <pre className="bg-gray-900 rounded-lg p-3 text-[11px] font-mono leading-relaxed overflow-hidden w-full max-w-[200px]">
          <code><span className="text-purple-400">const</span> <span className="text-blue-300">app</span> <span className="text-white">= </span><span className="text-green-400">forge</span><span className="text-white">();{"\n"}</span><span className="text-blue-300">app</span><span className="text-white">.</span><span className="text-yellow-300">listen</span><span className="text-white">(</span><span className="text-orange-300">3000</span><span className="text-white">);</span></code>
        </pre>
      );
    case "CopyButton":
      return <button className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 active:scale-95 transition-all"><span className="font-mono text-[11px]">npm i forgejs</span><span>📋</span></button>;
    case "ThemeSwitcher": return <ThemeSwitcherDemo />;

    case "BarChart":
      return (
        <svg viewBox="0 0 140 60" className="w-36 h-16"><rect x="5" y="20" width="14" height="40" rx="2" fill="#6366f1" opacity="0.9" /><rect x="25" y="8" width="14" height="52" rx="2" fill="#6366f1" opacity="0.7" /><rect x="45" y="30" width="14" height="30" rx="2" fill="#6366f1" opacity="0.9" /><rect x="65" y="5" width="14" height="55" rx="2" fill="#6366f1" /><rect x="85" y="15" width="14" height="45" rx="2" fill="#6366f1" opacity="0.8" /><rect x="105" y="25" width="14" height="35" rx="2" fill="#6366f1" opacity="0.6" /><rect x="125" y="12" width="14" height="48" rx="2" fill="#6366f1" opacity="0.75" /></svg>
      );
    case "LineChart":
      return (
        <svg viewBox="0 0 140 60" className="w-36 h-16"><polyline points="5,45 25,30 45,38 65,12 85,25 105,8 135,22" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />{[[5,45],[25,30],[45,38],[65,12],[85,25],[105,8],[135,22]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="3" fill="white" stroke="#6366f1" strokeWidth="2" />)}</svg>
      );
    case "PieChart":
      return (
        <svg viewBox="0 0 36 36" className="w-16 h-16"><circle cx="18" cy="18" r="15.9" fill="none" stroke="#6366f1" strokeWidth="5" strokeDasharray="40 60" strokeDashoffset="25" /><circle cx="18" cy="18" r="15.9" fill="none" stroke="#8b5cf6" strokeWidth="5" strokeDasharray="30 70" strokeDashoffset="85" /><circle cx="18" cy="18" r="15.9" fill="none" stroke="#c4b5fd" strokeWidth="5" strokeDasharray="30 70" strokeDashoffset="55" /></svg>
      );
    case "DonutChart":
      return (
        <svg viewBox="0 0 36 36" className="w-16 h-16"><circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" /><circle cx="18" cy="18" r="15.9" fill="none" stroke="#6366f1" strokeWidth="3" strokeDasharray="75 25" strokeDashoffset="25" strokeLinecap="round" /><text x="18" y="19.5" textAnchor="middle" className="text-[8px] font-bold" fill="#374151">75%</text></svg>
      );
    case "AreaChart":
      return (
        <svg viewBox="0 0 140 60" className="w-36 h-16"><defs><linearGradient id="area-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" /><stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" /></linearGradient></defs><polygon points="5,60 5,45 25,30 45,38 65,12 85,25 105,8 135,22 135,60" fill="url(#area-g)" /><polyline points="5,45 25,30 45,38 65,12 85,25 105,8 135,22" fill="none" stroke="#6366f1" strokeWidth="2" /></svg>
      );
    case "Sparkline":
      return (
        <div className="flex items-center gap-2"><svg viewBox="0 0 60 20" className="w-16 h-5"><polyline points="0,15 10,10 20,13 30,5 40,8 50,3 60,7" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" /></svg><span className="text-xs font-semibold text-green-600">+24%</span></div>
      );
    case "ProgressRing":
      return (
        <svg viewBox="0 0 36 36" className="w-14 h-14"><circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="2.5" /><circle cx="18" cy="18" r="15.9" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="65 35" strokeDashoffset="25" strokeLinecap="round" /><text x="18" y="19.5" textAnchor="middle" className="text-[7px] font-bold" fill="#374151">65%</text></svg>
      );
    case "Heatmap":
      return (
        <div className="grid grid-cols-7 gap-[3px]">{Array.from({length:28},(_, i) => { const o = [0.1,0.25,0.4,0.6,0.8,0.15]; return <div key={i} className="w-3 h-3 rounded-sm" style={{backgroundColor: `rgba(99,102,241,${o[i%o.length]})`}} />; })}</div>
      );

    case "SignIn":
      return (
        <div className="w-full max-w-[180px] mx-auto space-y-2">
          <div className="text-xs font-semibold text-gray-800 text-center">Sign In</div>
          <input type="text" placeholder="Email" className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-md outline-none focus:border-indigo-400" />
          <input type="password" placeholder="Password" className="w-full px-2.5 py-1.5 text-xs border border-gray-300 rounded-md outline-none focus:border-indigo-400" />
          <button className="w-full py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700">Sign in</button>
        </div>
      );
    case "AdminDashboard":
      return (
        <div className="flex w-full h-full gap-1.5">
          <div className="w-8 bg-gray-800 rounded-l py-2 flex flex-col items-center gap-2">{[1,2,3].map(i => <div key={i} className="w-4 h-4 rounded bg-white/20" />)}</div>
          <div className="flex-1 p-1"><div className="flex gap-1.5 mb-1.5">{[1,2,3].map(i => <div key={i} className="flex-1 h-7 rounded bg-gray-100 p-1"><div className="text-[8px] text-gray-500">Stat {i}</div><div className="text-[10px] font-bold text-gray-800">{[2847,156,"98%"][i-1]}</div></div>)}</div></div>
        </div>
      );

    default:
      return (
        <div className="text-center text-xs text-gray-400 py-2">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mx-auto mb-1.5 text-gray-300 text-lg">⬡</div>
          Interactive preview
        </div>
      );
  }
}

export default function ComponentsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = allComponents;
    if (activeCategory !== "All") result = result.filter((c) => c.category === activeCategory);
    if (search.trim()) { const q = search.toLowerCase(); result = result.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)); }
    return result;
  }, [activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const changePage = (page: number) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const changeCategory = (cat: string) => { setActiveCategory(cat); setCurrentPage(1); };
  const categoryCounts = useMemo(() => { const c: Record<string, number> = { All: allComponents.length }; for (const x of allComponents) c[x.category] = (c[x.category] || 0) + 1; return c; }, []);

  return (
    <div className="min-h-screen">
      <style>{`@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } } @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
      <section className="border-b border-slate-100 bg-gradient-to-b from-indigo-50/50 to-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 pt-12 pb-10">
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
            <Link href="/" className="hover:text-slate-700 transition-colors">Home</Link>
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            <span className="text-slate-900 font-medium">Components</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">UI Components</h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg max-w-2xl">116 mobile-responsive Tailwind components across 8 categories. Add any component with <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm font-mono text-slate-700">forgejs ui:add</code>.</p>
          <div className="mt-6 max-w-md"><div className="relative"><svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg><input type="text" placeholder="Search components..." value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all" /></div></div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-16 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => <button key={cat} onClick={() => changeCategory(cat)} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${activeCategory === cat ? "bg-primary text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}>{cat}<span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${activeCategory === cat ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>{categoryCounts[cat] || 0}</span></button>)}
        </div>
        <div className="flex items-center justify-between mb-6"><p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-700">{(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}</span> of <span className="font-medium text-slate-700">{filtered.length}</span> components</p></div>

        {paginated.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.map((comp) => (
              <div key={comp.name} className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-50 transition-all duration-200">
                <div className="h-36 bg-gradient-to-br from-slate-50 to-white border-b border-slate-100 flex items-center justify-center p-4 overflow-hidden">
                  <LivePreview name={comp.name} />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-slate-900">{comp.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${categoryColors[comp.category]}`}>{comp.category}</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed mb-3">{comp.description}</p>
                  <div className="rounded-lg bg-code-bg px-3 py-2 font-mono text-[11px] text-code-text"><span className="text-green-400 select-none">$ </span>forgejs ui:add {comp.name.toLowerCase()}</div>
                </div>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-16"><p className="text-slate-500">No components found.</p></div>}

        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-1.5">
            <button onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"><svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => <button key={page} onClick={() => changePage(page)} className={`h-9 w-9 rounded-lg text-sm font-medium transition-all ${page === currentPage ? "bg-primary text-white shadow-sm" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>{page}</button>)}
            <button onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all">Next<svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg></button>
          </div>
        )}
      </div>
    </div>
  );
}

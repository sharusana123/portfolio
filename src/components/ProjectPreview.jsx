import {
  Activity,
  BookOpen,
  CakeSlice,
  CheckCircle2,
  Code2,
  MapPin,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function ProjectPreview({ projectId }) {
  // 1. RAPL Learning App — Developer Docs & Tutorials Sidebar Template
  if (projectId === "rapl-learning") {
    return (
      <div className="w-full h-full bg-[#f8fafc] text-zinc-900 flex flex-col select-none">
        {/* Top Browser Bar */}
        <div className="px-4 py-2.5 bg-white border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 bg-zinc-100 px-3 py-0.5 rounded-full">
            rapl.dev/tutorials
          </span>
          <span className="text-[10px] font-bold text-indigo-600">v2.0</span>
        </div>

        {/* Sidebar + Tutorials Content */}
        <div className="flex-1 flex overflow-hidden">
          <div className="w-20 bg-white border-r border-zinc-200 p-2.5 flex flex-col gap-2 text-[10px] font-medium text-zinc-500">
            <div className="text-xs font-extrabold text-indigo-600 mb-1">RAPL</div>
            <div className="px-2 py-1 rounded-md">Docs</div>
            <div className="px-2 py-1 rounded-md bg-indigo-50 text-indigo-600 font-semibold">
              Tutorials
            </div>
            <div className="px-2 py-1 rounded-md">Playground</div>
            <div className="px-2 py-1 rounded-md">Reference</div>
          </div>

          <div className="flex-1 p-3.5 flex flex-col justify-between gap-3">
            <div>
              <h4 className="text-sm font-extrabold text-zinc-900">Tutorials</h4>
              <p className="text-[10px] text-zinc-500 mt-0.5 leading-snug">
                Learn core Java &amp; web concepts directly in your browser.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="rounded-xl bg-white border border-zinc-200 p-2.5 shadow-sm flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white flex items-center justify-center shrink-0">
                  <Terminal className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-zinc-900">Browser Playground</div>
                  <div className="text-[9px] text-indigo-600 font-medium">Start coding →</div>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-zinc-200 p-2.5 shadow-sm flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-zinc-900">RAPL AI Tutor</div>
                  <div className="text-[9px] text-indigo-600 font-medium">Guided lessons →</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Library Management System — Searchable Catalog & Records Table Template
  if (projectId === "library-management") {
    return (
      <div className="w-full h-full bg-[#0f172a] text-white flex flex-col justify-between p-4 select-none">
        {/* Header + Search */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <span className="text-xs font-bold tracking-tight">LibraryDB Admin</span>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              PostgreSQL
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-[10px] text-slate-400">
            <Search className="w-3.5 h-3.5 text-sky-400" />
            <span>Search 100+ books, ISBN, authors...</span>
          </div>
        </div>

        {/* Records List */}
        <div className="space-y-2 my-3">
          {[
            { title: "Atomic Habits", id: "#BK-104", status: "Available", badge: "bg-emerald-500/15 text-emerald-300" },
            { title: "The Alchemist", id: "#BK-118", status: "Issued", badge: "bg-amber-500/15 text-amber-300" },
            { title: "Deep Work", id: "#BK-142", status: "Available", badge: "bg-emerald-500/15 text-emerald-300" },
            { title: "Ikigai", id: "#BK-167", status: "Reserved", badge: "bg-sky-500/15 text-sky-300" },
          ].map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/70"
            >
              <div>
                <div className="text-[11px] font-semibold text-white">{book.title}</div>
                <div className="text-[9px] font-mono text-slate-400">{book.id} • REST API</div>
              </div>
              <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${book.badge}`}>
                {book.status}
              </span>
            </div>
          ))}
        </div>

        {/* Footer Strip */}
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
          <span>Total: 124 Records</span>
          <span className="text-sky-400">JDBC Connected</span>
        </div>
      </div>
    );
  }

  // 3. Cake Shop Application — Artisan Storefront & Live Cart Template
  if (projectId === "cake-shop") {
    return (
      <div className="w-full h-full bg-[#fffaf5] text-stone-900 flex flex-col justify-between p-4 select-none">
        {/* Store Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-rose-500">
              Artisan Bakery
            </div>
            <div className="text-sm font-extrabold text-stone-900">Sweet Crust POS</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
            <ShoppingBag className="w-4 h-4" />
          </div>
        </div>

        {/* Featured Item Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 p-3.5 text-white shadow-md my-2">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono uppercase bg-white/20 px-2 py-0.5 rounded-full">
                Best Seller
              </span>
              <div className="text-sm font-extrabold mt-1">Belgian Choco Truffle</div>
              <div className="text-[11px] text-rose-50">Dynamic Size Pricing • 1 kg</div>
            </div>
            <CakeSlice className="w-8 h-8 text-white/90" />
          </div>
        </div>

        {/* Menu List */}
        <div className="space-y-2">
          {[
            { name: "Red Velvet Classic", price: "₹780", qty: "1x" },
            { name: "Blueberry Cheesecake", price: "₹850", qty: "1x" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-stone-200 shadow-sm"
            >
              <div>
                <div className="text-[11px] font-bold text-stone-900">{item.name}</div>
                <div className="text-[10px] text-stone-500">{item.price}</div>
              </div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-600">
                {item.qty} Added
              </span>
            </div>
          ))}
        </div>

        {/* Checkout Bar */}
        <div className="mt-2 rounded-xl bg-stone-900 text-white px-3.5 py-2.5 flex items-center justify-between">
          <div>
            <div className="text-[9px] text-stone-400">SQL Billing Total</div>
            <div className="text-xs font-extrabold">₹1,630.00</div>
          </div>
          <span className="text-[10px] font-semibold px-3 py-1 rounded-full bg-rose-500 text-white">
            Generate Bill
          </span>
        </div>
      </div>
    );
  }

  // 4. Smart Hospital Drive — GPS Map & Road Telemetry Template
  if (projectId === "smart-hospital-drive") {
    return (
      <div className="w-full h-full bg-[#090d16] text-white flex flex-col justify-between p-4 select-none">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold">Hospital Drive GPS</span>
          </div>
          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
            ESP32 Active
          </span>
        </div>

        {/* Stylized Map / Radar Box */}
        <div className="relative flex-1 my-3 rounded-2xl bg-[#0e1628] border border-blue-500/20 overflow-hidden flex items-center justify-center p-3">
          {/* Grid lines */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Radar Circle */}
          <div className="w-28 h-28 rounded-full border border-emerald-400/30 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border border-blue-400/40 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-emerald-400/20 border border-emerald-400 flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              </div>
            </div>
          </div>
          <span className="absolute bottom-2.5 left-3 text-[9px] font-mono bg-black/70 px-2 py-0.5 rounded text-emerald-300">
            9.9252° N, 78.1198° E
          </span>
        </div>

        {/* Bottom Telemetry Split */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
            <div className="text-[9px] font-mono text-zinc-400">PARKING BAY</div>
            <div className="text-xs font-bold text-emerald-400 mt-0.5">Bay A1 Open</div>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-2.5">
            <div className="text-[9px] font-mono text-zinc-400">POTHOLE SCAN</div>
            <div className="text-xs font-bold text-blue-300 mt-0.5">Road Clear</div>
          </div>
        </div>
      </div>
    );
  }

  // 5. Milk Quality Detection System — Kept Exactly the Same
  return (
    <div className="w-full h-full bg-white text-zinc-900 flex flex-col justify-between p-5 select-none">
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-4 text-white space-y-2 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/20">
            Grade A Pure
          </span>
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div className="text-lg font-extrabold tracking-tight">Milk Quality Monitor</div>
        <div className="text-xs text-blue-50">ESP32 Multi-Sensor Telemetry</div>
      </div>

      <div className="grid grid-cols-2 gap-3 my-3">
        {[
          { icon: Activity, label: "pH Level", sub: "6.7 pH", color: "text-blue-600 bg-blue-50" },
          { icon: Sparkles, label: "TDS Value", sub: "310 ppm", color: "text-sky-600 bg-sky-50" },
          { icon: ShieldCheck, label: "Gas Sensor", sub: "Normal", color: "text-emerald-600 bg-emerald-50" },
          { icon: Activity, label: "Temperature", sub: "4.2 °C", color: "text-indigo-600 bg-indigo-50" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-3.5 flex flex-col items-center text-center gap-1.5 shadow-sm"
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-zinc-900">{item.label}</div>
              <div className="text-[10px] text-zinc-500">{item.sub}</div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-zinc-900">Quality Status</div>
          <div className="text-[10px] text-zinc-500">Live sensor calibration</div>
        </div>
        <span className="text-[10px] font-mono font-semibold text-emerald-600">VERIFIED</span>
      </div>
    </div>
  );
}

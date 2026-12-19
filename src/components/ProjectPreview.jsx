import { Activity, BookOpen, CakeSlice, MapPin, ShieldCheck, ShoppingBag, Thermometer } from "lucide-react";

export default function ProjectPreview({ projectId }) {
  if (projectId === "library-management") {
    return (
      <div className="w-full h-full bg-[#090d16] p-3 flex flex-col justify-between select-none">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-3 py-1.5 rounded-t-lg bg-white/[0.04] border border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 bg-black/40 px-2.5 py-0.5 rounded">
            library-portal.app/books
          </span>
          <span className="text-[9px] font-mono text-emerald-400">Spring Boot</span>
        </div>

        {/* Website Body */}
        <div className="flex-1 bg-[#0d1322] border-x border-b border-white/10 rounded-b-lg p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">Library Catalog</div>
                <div className="text-[9px] text-zinc-400">100+ Active Records • PostgreSQL</div>
              </div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded bg-blue-600 text-white font-medium">
              + Add Book
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { title: "Clean Code", author: "R. Martin", status: "Available" },
              { title: "Spring in Action", author: "C. Walls", status: "Issued" },
              { title: "Effective Java", author: "J. Bloch", status: "Available" },
            ].map((b) => (
              <div
                key={b.title}
                className="p-2 rounded-md bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="text-[10px] font-semibold text-white truncate">{b.title}</div>
                <div className="text-[8px] text-zinc-400">{b.author}</div>
                <span
                  className={`inline-block text-[8px] font-mono px-1.5 py-0.5 rounded ${
                    b.status === "Available"
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-amber-500/15 text-amber-300"
                  }`}
                >
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "cake-shop") {
    return (
      <div className="w-full h-full bg-[#0b0d14] p-3 flex flex-col justify-between select-none">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-3 py-1.5 rounded-t-lg bg-white/[0.04] border border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 bg-black/40 px-2.5 py-0.5 rounded">
            cakeshop-pos.app/orders
          </span>
          <span className="text-[9px] font-mono text-blue-300">Core Java</span>
        </div>

        {/* Website Body */}
        <div className="flex-1 bg-[#10131f] border-x border-b border-white/10 rounded-b-lg p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                <CakeSlice className="w-3.5 h-3.5 text-blue-300" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">Artisan Cake Store</div>
                <div className="text-[9px] text-zinc-400">Dynamic Pricing &amp; Billing</div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[9px] px-2 py-0.5 rounded bg-blue-600 text-white font-medium">
              <ShoppingBag className="w-2.5 h-2.5" />
              <span>Order (3)</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { name: "Choco Truffle", price: "₹650" },
              { name: "Red Velvet", price: "₹780" },
              { name: "Blueberry", price: "₹720" },
            ].map((c) => (
              <div
                key={c.name}
                className="p-2 rounded-md bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="text-[10px] font-semibold text-white truncate">{c.name}</div>
                <div className="text-[10px] font-mono text-blue-300">{c.price}</div>
                <div className="text-[8px] text-center py-0.5 rounded bg-white/10 text-zinc-200">
                  + Add
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === "smart-hospital-drive") {
    return (
      <div className="w-full h-full bg-[#070d16] p-3 flex flex-col justify-between select-none">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between px-3 py-1.5 rounded-t-lg bg-white/[0.04] border border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
            <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
            <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 bg-black/40 px-2.5 py-0.5 rounded">
            hospital-drive.iot/live
          </span>
          <span className="text-[9px] font-mono text-emerald-400">GPS Live</span>
        </div>

        {/* Website Body */}
        <div className="flex-1 bg-[#0b1320] border-x border-b border-white/10 rounded-b-lg p-3 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">Smart Hospital Drive</div>
                <div className="text-[9px] text-zinc-400">ESP32 Vehicle &amp; Parking Telemetry</div>
              </div>
            </div>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Route Clear
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 rounded-md bg-white/[0.03] border border-white/10">
              <div className="text-[9px] font-mono text-blue-300">PARKING ZONES</div>
              <div className="text-xs font-bold text-white mt-0.5">4 / 6 Open</div>
              <div className="text-[8px] text-zinc-400 mt-0.5">Bay A1, A2 Available</div>
            </div>
            <div className="p-2 rounded-md bg-white/[0.03] border border-white/10">
              <div className="text-[9px] font-mono text-sky-300">POTHOLE SENSOR</div>
              <div className="text-xs font-bold text-white mt-0.5">Active Scan</div>
              <div className="text-[8px] text-emerald-400 mt-0.5">GPS Synced</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#080c15] p-3 flex flex-col justify-between select-none">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-3 py-1.5 rounded-t-lg bg-white/[0.04] border border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
          <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
          <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-[10px] font-mono text-zinc-400 bg-black/40 px-2.5 py-0.5 rounded">
          milk-monitor.iot/sensors
        </span>
        <span className="text-[9px] font-mono text-emerald-400">ESP32</span>
      </div>

      {/* Website Body */}
      <div className="flex-1 bg-[#0c1220] border-x border-b border-white/10 rounded-b-lg p-3 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
              <Activity className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div>
              <div className="text-[11px] font-bold text-white">Milk Quality Monitor</div>
              <div className="text-[9px] text-zinc-400">Real-Time Multi-Sensor Feed</div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
            <ShieldCheck className="w-2.5 h-2.5" />
            Grade A
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: "pH", val: "6.7" },
            { label: "TDS", val: "310" },
            { label: "GAS", val: "OK" },
            { label: "TEMP", val: "4.2°C" },
          ].map((s) => (
            <div
              key={s.label}
              className="p-2 rounded-md bg-white/[0.03] border border-white/10 text-center"
            >
              <div className="text-[8px] font-mono text-blue-300">{s.label}</div>
              <div className="text-[11px] font-bold text-white mt-0.5">{s.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

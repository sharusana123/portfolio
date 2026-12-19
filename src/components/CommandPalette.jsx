import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FolderGit2,
  GraduationCap,
  Mail,
  Phone,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
        else onClose(true);
      } else if (e.key === "Escape" && open) {
        onClose(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyText = (key, value) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const actions = [
    {
      group: "Navigate",
      items: [
        { label: "Home & Overview", icon: Sparkles, href: "#home" },
        { label: "About & Education", icon: GraduationCap, href: "#about" },
        { label: "Technical Skills", icon: Code2, href: "#skills" },
        { label: "Experience Timeline", icon: User, href: "#experience" },
        { label: "Featured Projects", icon: FolderGit2, href: "#projects" },
        { label: "Contact & Socials", icon: Mail, href: "#contact" },
      ],
    },
    {
      group: "Quick Actions",
      items: [
        {
          label: `Copy Email (${profile.email})`,
          icon: copiedKey === "email" ? Check : Copy,
          onClick: () => copyText("email", profile.email),
        },
        {
          label: `Copy Phone (${profile.phone})`,
          icon: copiedKey === "phone" ? Check : Phone,
          onClick: () => copyText("phone", profile.phone),
        },
      ],
    },
  ];

  const filtered = actions
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-start justify-center pt-24 px-4"
      onClick={() => onClose(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#101015] border border-white/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section or copy contact info..."
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => onClose(false)}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-zinc-500 py-8">
              No matching commands found.
            </p>
          ) : (
            filtered.map((group) => (
              <div key={group.group}>
                <div className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                  {group.group}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    if (item.href) {
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => onClose(false)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors group"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="w-4 h-4 text-blue-400" />
                            {item.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-blue-400 transition-colors" />
                        </a>
                      );
                    }
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-emerald-400" />
                          {item.label}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-500">
                          Click
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

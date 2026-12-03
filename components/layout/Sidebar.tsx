"use client";
import { useEffect, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { NAV_GROUPS, NOTIFICATIONS, type NavItem, type ViewId } from "@/lib/nav";
import { LogoMark } from "@/components/ui/LogoMark";
import { Orb } from "@/components/ui/Orb";
import { Avatar } from "@/components/ui/Avatar";

const LBL: React.CSSProperties = { opacity: "var(--lbl)" };
const RAIL_ONLY: React.CSSProperties = { opacity: "calc(1 - var(--lbl))" };

function NavButton({ item, active, onClick }: { item: NavItem; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      className={`rail-anim group relative flex h-10 w-full items-center overflow-visible rounded-[16px] text-[13px] font-medium transition-colors duration-200 ${
        active ? "bg-white text-ink shadow-[0_8px_18px_-8px_rgba(60,20,10,0.55)]" : "text-white/90 hover:bg-white/12"
      }`}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center">
        <Icon size={16} strokeWidth={2.2} fill={active || item.id === "dashboard" ? "currentColor" : "none"} fillOpacity={active ? 1 : 0} />
        {item.badge && (
          <span className="absolute right-[7px] top-[7px] h-2 w-2 rounded-full ring-2 ring-[#a45a48]" style={{ background: item.badgeColor, ...RAIL_ONLY }} />
        )}
      </span>
      <span className="overflow-hidden whitespace-nowrap pr-3" style={LBL}>{item.label}</span>
      {item.badge && (
        <span
          className="ml-auto mr-3 grid h-[22px] min-w-[22px] place-items-center rounded-full px-1 text-[11px] font-semibold text-white"
          style={{ background: item.badgeColor, ...LBL }}
        >
          {item.badge}
        </span>
      )}
      <span className="rail-tip absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-ink shadow-lg">
        {item.label}
      </span>
    </button>
  );
}

function GroupTitle({ children }: { children: string }) {
  return (
    <div className="rail-anim overflow-hidden" style={{ height: "calc(var(--lbl) * 30px)", opacity: "var(--lbl)" }}>
      <div className="whitespace-nowrap px-3 pt-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">{children}</div>
    </div>
  );
}

function RailDivider() {
  return (
    <div className="flex items-center justify-center overflow-hidden" style={{ height: "calc((1 - var(--lbl)) * 16px)", opacity: "calc(1 - var(--lbl))" }}>
      <span className="h-px w-5 bg-white/25" />
    </div>
  );
}

const PHRASES = ["Ask or search…", "Show revenue by channel…"];

function SearchPill({ active }: { active: boolean }) {
  const [text, setText] = useState("Ask or search…");
  useEffect(() => {
    if (!active) return;
    let i = 0, c = 0, dir: 1 | -1 = -1, t: ReturnType<typeof setTimeout>;
    setText("");
    const tick = () => {
      const phrase = PHRASES[i];
      if (dir === 1) {
        c++; setText(phrase.slice(0, c));
        if (c >= phrase.length) { dir = -1; t = setTimeout(tick, 2200); return; }
        t = setTimeout(tick, 55 + Math.random() * 40);
      } else {
        c--; setText(phrase.slice(0, Math.max(c, 0)));
        if (c <= 0) { i = (i + 1) % PHRASES.length; dir = 1; t = setTimeout(tick, 350); return; }
        t = setTimeout(tick, 22);
      }
    };
    c = 0; dir = 1; t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div className="rail-anim relative flex h-11 items-center">
      <span className="absolute inset-y-0 left-0 right-0 rounded-full bg-[#7d3a2c]/45 ring-1 ring-white/10" style={LBL} />
      <span className="relative grid h-10 w-10 shrink-0 place-items-center"><Orb size={28} /></span>
      <span className="caret relative min-w-0 flex-1 overflow-hidden whitespace-nowrap text-[12.5px] font-medium text-white/90" style={LBL}>{text}</span>
      <kbd className="relative mr-2.5 rounded-md bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold text-white/85" style={LBL}>⌘K</kbd>
    </div>
  );
}

export function Sidebar({ view, onNav, open, onToggle, searchActive }: {
  view: ViewId; onNav: (v: ViewId) => void; open: boolean; onToggle: () => void; searchActive: boolean;
}) {
  return (
    <aside className="relative h-full" aria-label="Primary">
      <div className="glass-sidebar no-scrollbar flex h-full flex-col overflow-y-auto overflow-x-hidden rounded-[34px] px-3 py-3.5">
        {/* logo slot — the intro logo flies here */}
        <div className="rail-anim flex h-10 items-center">
          <span id="sidebar-logo-slot" className="relative grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-white opacity-0 shadow-[0_8px_18px_-8px_rgba(60,20,10,0.55)]">
            <LogoMark size={24} id="slot" />
          </span>
          <span className="ml-2.5 min-w-0 overflow-hidden whitespace-nowrap leading-tight" style={LBL}>
            <span className="block text-[14px] font-semibold text-white">Code XR</span>
            <span className="block text-[11px] text-white/55">Glass workspace</span>
          </span>
        </div>

        <div className="mt-2.5"><SearchPill active={searchActive} /></div>

        <nav className="mt-1 flex flex-1 flex-col">
          {NAV_GROUPS.map((g, gi) => (
            <div key={g.title}>
              {gi > 0 && <RailDivider />}
              <GroupTitle>{g.title}</GroupTitle>
              <div className="flex flex-col gap-1.5 pt-0.5">
                {g.items.map((it) => (
                  <NavButton key={it.id} item={it} active={view === it.id} onClick={() => onNav(it.id)} />
                ))}
              </div>
            </div>
          ))}
          <div className="flex-1" />
          <div className="rail-anim my-2 h-px bg-white/20" />
          <NavButton item={NOTIFICATIONS} active={view === "notifications"} onClick={() => onNav("notifications")} />
        </nav>

        <div className="rail-anim mt-2 flex h-10 items-center">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center">
            <Avatar name="C" i={1} size={30} />
            <span className="absolute bottom-[5px] right-[5px] h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#9a5240]" />
          </span>
          <span className="ml-1 min-w-0 flex-1 overflow-hidden whitespace-nowrap leading-tight" style={LBL}>
            <span className="block text-[12.5px] font-semibold text-white">Code XR</span>
            <span className="block text-[10.5px] text-white/55">hello@codexr.studio</span>
          </span>
          <span className="mr-2 text-white/50" style={LBL}>···</span>
        </div>
      </div>

      <button
        onClick={onToggle}
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        className="absolute -right-3 top-[22px] z-20 grid h-6 w-6 place-items-center rounded-full bg-white text-ink shadow-[0_6px_14px_-4px_rgba(60,20,10,0.6)] transition-transform hover:scale-110"
      >
        <ChevronLeft size={14} strokeWidth={2.6} style={{ transform: "rotate(calc((1 - var(--lbl)) * 180deg))" }} />
      </button>
    </aside>
  );
}

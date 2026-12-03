"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence } from "motion/react";
import { BootContext } from "@/lib/boot";
import { NAV_GROUPS, NOTIFICATIONS, type ViewId } from "@/lib/nav";
import { Sidebar } from "@/components/layout/Sidebar";
import { IntroLayer } from "@/components/intro/IntroLayer";
import { DashboardView } from "@/components/dashboard/DashboardView";
import { AnalyticsView } from "@/components/analytics/AnalyticsView";
import { PlaceholderView } from "@/components/views/PlaceholderView";

const SIDEBAR_OPEN = "232px";
const SIDEBAR_RAIL = "64px";

const TITLES = Object.fromEntries([...NAV_GROUPS.flatMap((g) => g.items), NOTIFICATIONS].map((i) => [i.id, i.label]));

/**
 * Boot timeline (seconds)
 *  0.00 – 2.40  Intro: glow, logo strokes draw, CODE XR resolves + shimmer, progress line fills
 *  2.45 – 2.85  Wordmark, subtitle and line leave
 *  2.70 – 3.70  Logo tile shrinks and flies to the top-left slot of the sidebar
 *  2.75 – 4.45  Iris opens (blurred feathered circle) → dashboard revealed, scale 1.07 → 1
 *  3.10         `ready` → cards stagger in, numbers scramble, ring fills, avatars pop
 *  3.20 – 4.00  Rail icons stagger in
 *  5.60         Sidebar expands (232px) and the search pill starts typing
 */
export function AppShell() {
  const [view, setView] = useState<ViewId>("dashboard");
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sbFirst = useRef(true);

  /* ------------------------------ boot ------------------------------ */
  useLayoutEffect(() => {
    const intro = introRef.current, app = appRef.current;
    const slot = document.getElementById("sidebar-logo-slot");
    if (!intro || !app || !slot) return;
    const $ = (k: string) => intro.querySelector<HTMLElement>(`[data-intro="${k}"]`)!;
    const $$ = (k: string) => Array.from(intro.querySelectorAll<HTMLElement>(`[data-intro="${k}"]`));
    const overlay = $("overlay"), flyer = $("flyer"), tile = $("tile"), glow = $("glow"),
      sub = $("sub"), bar = $("bar"), track = $("track"), letters = $$("letter");
    const strokes = flyer.querySelectorAll(".lm-bar");
    const dot = flyer.querySelector(".lm-dot");
    const skip = new URLSearchParams(window.location.search).get("intro") === "0";

    const ctx = gsap.context(() => {
      if (skip) {
        gsap.set(intro, { display: "none" });
        slot.style.opacity = "1";
        document.documentElement.style.setProperty("--sbw", SIDEBAR_OPEN);
        document.documentElement.style.setProperty("--lbl", "1");
        setReady(true); setOpen(true); setSearchActive(true);
        return;
      }

      const slotPos = () => { const r = slot.getBoundingClientRect(); return { x: r.left, y: r.top }; };
      const reach = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 160;

      // start state: logo tile centred and enlarged, strokes undrawn
      gsap.set(flyer, { x: window.innerWidth / 2 - 20, y: window.innerHeight / 2 - 76, scale: 3, transformOrigin: "50% 50%" });
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(dot, { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(glow, { scale: 0.85 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(glow, { opacity: 1, scale: 1.1, duration: 1.4 }, 0)
        .to(strokes, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: "power2.inOut" }, 0.15)
        .to(dot, { scale: 1, duration: 0.5, ease: "back.out(3)" }, 0.7)
        .fromTo(letters, { opacity: 0, y: 8, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, stagger: 0.06 }, 0.45)
        .fromTo(letters, { backgroundPosition: "0% 0%" }, { backgroundPosition: "100% 0%", duration: 1.9, ease: "sine.inOut" }, 0.9)
        .fromTo(sub, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6 }, 0.95)
        .to(bar, { scaleX: 1, duration: 1.3, ease: "power1.inOut" }, 1.0)
        // leave
        .to([...letters, sub, track], { opacity: 0, y: -6, duration: 0.4, ease: "power2.in" }, 2.45)
        .to(glow, { opacity: 0, duration: 0.6, ease: "power2.in" }, 2.45)
        // fly to the sidebar
        .to(tile, { opacity: 1, duration: 0.5, ease: "power2.out" }, 2.7)
        .to(flyer, { x: () => slotPos().x, y: () => slotPos().y, scale: 1, duration: 1.0, ease: "power3.inOut" }, 2.7)
        .call(() => { slot.style.opacity = "1"; gsap.set(flyer, { autoAlpha: 0 }); }, undefined, 3.72)
        // iris reveal
        .to(overlay, { "--r": `${reach}px`, duration: 1.7, ease: "power2.inOut" }, 2.75)
        .fromTo(app, { scale: 1.07 }, { scale: 1, duration: 1.9, ease: "power3.out", clearProps: "transform" }, 2.75)
        .set(intro, { display: "none" }, 4.6)
        // dashboard load-in
        .call(() => setReady(true), undefined, 3.1)
        .from(gsap.utils.toArray<HTMLElement>(".rail-anim", app), { opacity: 0, x: -12, duration: 0.6, stagger: 0.035 }, 3.2)
        // sidebar expands
        .call(() => { setOpen(true); setSearchActive(true); }, undefined, 5.6);
    }, intro);

    return () => ctx.revert();
  }, []);

  /* ------------------------- sidebar expand ------------------------- */
  useEffect(() => {
    if (sbFirst.current) { sbFirst.current = false; if (!open) return; }
    if (new URLSearchParams(window.location.search).get("intro") === "0" && !ready) return;
    gsap.to(document.documentElement, {
      "--sbw": open ? SIDEBAR_OPEN : SIDEBAR_RAIL, "--lbl": open ? 1 : 0,
      duration: open ? 1.05 : 0.7, ease: "expo.inOut", overwrite: true,
    });
  }, [open, ready]);

  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); }, [view]);

  const body =
    view === "dashboard" ? <DashboardView key="dashboard" /> :
    view === "analytics" ? <AnalyticsView key="analytics" /> :
    <PlaceholderView key={view} title={TITLES[view] ?? "Page"} />;

  return (
    <BootContext.Provider value={{ ready }}>
      <div className="scene-bg" />
      <div ref={appRef} className="relative h-screen w-screen overflow-hidden p-4">
        <div className="grid h-full gap-4" style={{ gridTemplateColumns: "var(--sbw) minmax(0, 1fr)" }}>
          <Sidebar view={view} onNav={setView} open={open} onToggle={() => setOpen((o) => !o)} searchActive={searchActive} />
          <main className="glass-main relative min-w-0 overflow-hidden rounded-[40px]">
            <div ref={scrollRef} className="scroll-thin h-full overflow-y-auto px-9 py-8">
              <AnimatePresence mode="wait">{body}</AnimatePresence>
            </div>
          </main>
        </div>
      </div>
      <IntroLayer ref={introRef} />
    </BootContext.Provider>
  );
}

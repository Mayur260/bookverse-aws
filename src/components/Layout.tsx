import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BookOpen, Menu, Search, X } from "lucide-react";
import { useLibrary } from "../lib/library";

const nav = [
  ["Discover", "/"],
  ["Explore", "/explore"],
  ["Authors", "/authors"],
  ["Collections", "/collections"],
  ["My Library", "/library"]
] as const;

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
    isActive
      ? "bg-amber text-obsidian shadow-[0_2px_12px_-2px_rgba(229,152,83,0.55)]"
      : "text-pewter hover:bg-white/[0.06] hover:text-alabaster"
  }`;

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { shelf } = useLibrary();
  const libraryCount = Object.keys(shelf).length;

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber/15 text-amber ring-1 ring-amber/30 transition-colors group-hover:bg-amber group-hover:text-obsidian">
              <BookOpen size={18} />
            </span>
            <span className="font-display text-lg font-semibold tracking-[0.16em] text-alabaster">
              TALE & TIMBER
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-surface/80 p-1 md:flex"
            aria-label="Primary"
          >
            {nav.map(([l, to]) => (
              <NavLink key={to} to={to} end={to === "/"} className={linkCls}>
                <span className="inline-flex items-center gap-1.5">
                  {l}
                  {to === "/library" && libraryCount > 0 && (
                    <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[11px] leading-none font-semibold">
                      {libraryCount}
                    </span>
                  )}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/explore"
              className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-surface/80 px-3.5 text-sm text-pewter transition-colors hover:border-amber/50 hover:text-alabaster"
              aria-label="Search books"
            >
              <Search size={16} />
              <span className="hidden sm:inline">Search</span>
            </Link>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-surface text-alabaster md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-obsidian/95 backdrop-blur-xl md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="wrap flex h-16 items-center justify-between border-b border-white/10">
            <span className="font-display text-lg font-semibold tracking-[0.16em] text-alabaster">
              TALE & TIMBER
            </span>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-surface text-alabaster"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="wrap flex flex-col gap-2 pt-8" aria-label="Mobile">
            {nav.map(([l, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl transition-colors ${
                    isActive
                      ? "bg-amber/15 text-amber ring-1 ring-amber/30"
                      : "text-alabaster hover:bg-white/[0.04]"
                  }`
                }
              >
                <span>{l}</span>
                {to === "/library" && libraryCount > 0 && (
                  <span className="rounded-full bg-amber/20 px-2.5 py-0.5 font-sans text-xs font-semibold text-amber">
                    {libraryCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-24 border-t border-white/10 bg-surface/60">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber/15 text-amber ring-1 ring-amber/30">
                <BookOpen size={16} />
              </span>
              <span className="font-display text-lg font-semibold tracking-[0.16em] text-alabaster">
                TALE & TIMBER
              </span>
            </div>
            <p className="mt-4 max-w-xs font-display text-lg italic text-pewter">
              Every book opens a new world.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-1">
            {nav.map(([l, to]) => (
              <Link key={to} to={to} className="text-pewter transition-colors hover:text-amber">
                {l}
              </Link>
            ))}
          </nav>

          <div className="rounded-2xl border border-white/10 bg-obsidian/60 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber">Local Shelf</p>
            <p className="mt-2 text-sm leading-relaxed text-pewter">
              Your library is stored in this browser only. Sample titles are original catalogue entries; live catalogue data from Open Library and Google Books arrives in a later phase.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

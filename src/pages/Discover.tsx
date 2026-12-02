import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { authors, books, byAuthor, genres, slug } from "../data/books";
import BookLink from "../components/BookLink";
import Cover from "../components/Cover";

const bk = (id: string) => books.find((b) => b.id === id)!;

export default function Discover() {
  document.title = "TALE & TIMBER | Every book opens a new world";
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const go = (e: FormEvent) => {
    e.preventDefault();
    nav(`/explore?q=${encodeURIComponent(q)}`);
  };
  const featured = bk("the-glass-garden");
  const recent = books.slice(-5).reverse();

  return (
    <>
      {/* Hero */}
      <section className="wrap pt-8 pb-16 md:pt-14">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface via-obsidian to-elevated p-8 shadow-2xl sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div className="hero-rise">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
                <Sparkles size={13} />
                <span>Curated Literary Archive</span>
              </div>
              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-alabaster sm:text-6xl lg:text-7xl">
                Every book opens a <span className="italic text-amber">new world</span>.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-pewter sm:text-lg">
                Find your next read by title or author, follow a genre back through time, and keep a shelf of everything you mean to read.
              </p>

              <form
                onSubmit={go}
                role="search"
                className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-white/15 bg-obsidian/80 p-1.5 pl-5 shadow-lg backdrop-blur focus-within:border-amber"
              >
                <Search size={18} className="shrink-0 text-pewter" aria-hidden="true" />
                <label htmlFor="hero-q" className="sr-only">
                  Search by title or author
                </label>
                <input
                  id="hero-q"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by title or author..."
                  className="min-h-[44px] w-full bg-transparent text-sm text-alabaster outline-none placeholder:text-ash sm:text-base"
                />
                <button className="btn-primary min-h-[44px] shrink-0 px-5" aria-label="Search">
                  Search
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-ash">Popular:</span>
                {genres.slice(0, 4).map((g) => (
                  <Link
                    key={g}
                    to={`/explore?genre=${g}`}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-medium text-pewter transition-colors hover:border-amber/50 hover:text-amber"
                  >
                    {g}
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative mx-auto h-[340px] w-full max-w-[400px] sm:h-[440px]" aria-hidden="true">
              <div className="absolute inset-8 rounded-full bg-amber/15 blur-3xl" />
              <Cover
                book={bk("lanterns-at-low-tide")}
                className="absolute left-0 top-10 w-[46%] -rotate-6 transition-transform duration-500 hover:-rotate-3"
              />
              <Cover
                book={bk("north-of-the-compass")}
                className="absolute right-0 top-2 w-[46%] rotate-6 transition-transform duration-500 hover:rotate-3"
              />
              <Cover
                book={bk("a-house-for-the-rain")}
                className="absolute bottom-0 left-[27%] w-[48%] shadow-2xl transition-transform duration-500 hover:-translate-y-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="wrap pt-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-8 sm:p-12 lg:p-14">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-amber/10 to-transparent" />
          <div className="relative grid items-center gap-10 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] md:gap-14">
            <Link
              to={`/book/${featured.id}`}
              className="mx-auto block w-52 transition-transform duration-300 hover:-translate-y-1.5 md:w-full"
              aria-label={featured.title}
            >
              <Cover book={featured} />
            </Link>
            <div>
              <span className="inline-flex items-center rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
                Featured this week
              </span>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-alabaster md:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-pewter">
                {featured.author} · {featured.year} · {featured.genre}
              </p>
              <p className="mt-6 max-w-xl font-display text-xl leading-relaxed text-alabaster/90">
                {featured.blurb}
              </p>
              <Link to={`/book/${featured.id}`} className="btn-primary mt-8">
                View book <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="wrap pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="h-section">Reading collections</h2>
          <Link to="/collections" className="text-sm font-medium text-amber hover:underline">
            All collections
          </Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Link
            to="/explore?genre=Gothic"
            className="group card flex flex-col justify-between p-7 transition-colors hover:border-amber/40"
          >
            <div className="flex items-end gap-4 pt-2">
              {["the-glass-garden", "the-hollow-bell", "moorland-song"].map((id, i) => (
                <Cover
                  key={id}
                  book={bk(id)}
                  className={`w-1/3 transition-transform duration-300 group-hover:-translate-y-1.5 ${
                    i === 1 ? "-translate-y-3" : ""
                  }`}
                />
              ))}
            </div>
            <div className="mt-8">
              <h3 className="font-display text-2xl font-semibold text-alabaster transition-colors group-hover:text-amber">
                Dark rooms and long nights
              </h3>
              <p className="mt-2 max-w-md text-sm text-pewter">
                Gothic novels where houses, laboratories and moors become characters.
              </p>
            </div>
          </Link>

          <div className="grid gap-4">
            {[
              ["Classics", "Novels that outlived their century and still read quickly."],
              ["Philosophy", "Short, practical books for slow evenings."],
              ["Nature", "Writing that sends you outdoors."]
            ].map(([g, d]) => (
              <Link
                key={g}
                to={`/explore?genre=${g}`}
                className="group card flex items-center justify-between gap-4 p-6 transition-all hover:border-amber/40 hover:bg-elevated/80"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold text-alabaster transition-colors group-hover:text-amber">
                    {g}
                  </h3>
                  <p className="mt-1 text-sm text-pewter">{d}</p>
                </div>
                <span className="shrink-0 rounded-full border border-white/10 bg-obsidian/80 px-3.5 py-1.5 text-xs font-semibold text-pewter group-hover:border-amber/30 group-hover:text-amber">
                  {books.filter((b) => b.genre === g).length} books
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Genres */}
      <section className="wrap pt-20">
        <h2 className="h-section">Explore by genre</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {genres.map((g) => (
            <li key={g}>
              <Link
                to={`/explore?genre=${g}`}
                className="group card flex items-center justify-between p-5 transition-all hover:border-amber/50 hover:bg-elevated"
              >
                <span className="font-display text-2xl font-medium text-alabaster transition-colors group-hover:text-amber">
                  {g}
                </span>
                <span className="flex h-8 min-w-[2rem] items-center justify-center rounded-full bg-white/[0.06] px-2.5 text-xs font-semibold text-pewter group-hover:bg-amber group-hover:text-obsidian">
                  {books.filter((b) => b.genre === g).length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Popular shelf */}
      <section className="wrap pt-20">
        <div className="rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="h-section">Popular classics</h2>
              <p className="mt-2 text-sm text-pewter">
                Sample ordering for the mock catalogue. Live popularity data comes with the API phase.
              </p>
            </div>
            <Link to="/explore" className="btn-ghost text-xs">
              Browse all
            </Link>
          </div>
          <ul className="mt-8 flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {books.slice(0, 8).map((b) => (
              <li key={b.id} className="w-40 shrink-0 snap-start sm:w-48">
                <BookLink book={b} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recently added */}
      <section className="wrap pt-20">
        <h2 className="h-section">Recently added</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recent.map((b) => (
            <li key={b.id}>
              <Link
                to={`/book/${b.id}`}
                className="group card flex items-center gap-4 p-4 transition-all hover:border-amber/40 hover:bg-elevated"
              >
                <Cover book={b} className="w-16 shrink-0" />
                <div className="min-w-0">
                  <div className="truncate font-display text-lg font-semibold text-alabaster transition-colors group-hover:text-amber">
                    {b.title}
                  </div>
                  <div className="mt-1 text-xs text-pewter">{b.author}</div>
                  <span className="mt-2 inline-block rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-medium text-pewter">
                    {b.genre}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Authors */}
      <section className="wrap pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="h-section">Featured authors</h2>
          <Link to="/authors" className="text-sm font-medium text-amber hover:underline">
            View all authors
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((a) => (
            <Link
              key={a.name}
              to={`/authors/${slug(a.name)}`}
              className="group card flex flex-col justify-between p-6 transition-all hover:border-amber/40 hover:bg-elevated"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/15 font-display text-lg font-semibold text-amber ring-1 ring-amber/30">
                  {a.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-alabaster transition-colors group-hover:text-amber">
                  {a.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-pewter">{a.note}</p>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-amber">
                {byAuthor(a.name).length || 1} in catalogue
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

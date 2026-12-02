import { Link } from "react-router-dom";

export default function Soon({ title, notFound = false }: { title: string; notFound?: boolean }) {
  document.title = `${title} | TALE & TIMBER`;
  return (
    <div className="wrap py-24">
      <div className="card max-w-lg p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber">
          {notFound ? "404" : "Coming Soon"}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-alabaster md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-pewter">
          This address does not match any page.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Back to Discover
        </Link>
      </div>
    </div>
  );
}

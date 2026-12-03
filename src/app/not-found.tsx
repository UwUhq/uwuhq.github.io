import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <div className="inline-flex items-center gap-2 rounded bg-dc-blurple/20 px-3 py-1 font-mono text-xs font-bold text-dc-blurpleSoft mb-4">
        404
      </div>
      <h1 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-2">
        Page not found
      </h1>
      <p className="text-sm text-dc-muted mb-6">
        This documentation channel does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded bg-dc-blurple hover:bg-dc-blurpleHover px-5 py-2 text-sm font-semibold text-white transition"
      >
        Back to #overview
      </Link>
    </div>
  );
}

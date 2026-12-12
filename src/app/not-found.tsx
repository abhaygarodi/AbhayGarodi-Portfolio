import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page min-h-[70vh] flex flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="text-3d-sm mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-lg text-ink-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/projects" className="btn-secondary">
          View projects
        </Link>
      </div>
    </div>
  );
}

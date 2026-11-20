import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#060a17] px-4 text-center text-[#eef1fa]">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ff7a1a]">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#94a3b8]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#ff5a26] to-[#ff7a1a] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
      >
        Back to portfolio
      </Link>
    </main>
  );
}

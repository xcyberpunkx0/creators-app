import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-soft px-4 text-center text-ink">
      <section className="max-w-[440px] rounded-2xl border border-line bg-surface p-10">
        <p className="text-sm font-semibold text-secondary">404</p>
        <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm text-secondary">
          Check the address or return to Creators.app.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-surface"
        >
          Go home
        </Link>
      </section>
    </main>
  );
}

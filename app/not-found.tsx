import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sun-deep">Coming soon</p>
      <h1 className="mt-4 text-4xl font-semibold md:text-5xl">This page is being wired up.</h1>
      <p className="mt-4 max-w-md text-muted">We&apos;re building the rest of the Ifé Energy site next. In the meantime, head back home.</p>
      <Link href="/" className="bg-sunburst mt-8 inline-flex h-12 items-center rounded-full px-7 font-semibold text-ink">Back to home</Link>
    </section>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-background px-6 py-24 text-center">
      <div className="max-w-2xl">
        <p className="mb-6 text-xs tracking-[0.35em] text-rose-gold">
          AURELIA · BEAUTY, REFINED.
        </p>

        <h1 className="font-heading text-8xl text-plum md:text-9xl">
          404
        </h1>

        <h2 className="mt-6 font-heading text-3xl text-plum md:text-4xl">
          This page doesn't exist.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-foreground/70">
          It looks like the page you're searching for has moved
          or is no longer available. Let's help you find your way back.
        </p>

        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-plum px-10 py-5 text-xs tracking-[0.2em] text-white transition-colors duration-300 hover:bg-rose-gold"
        >
          RETURN HOME
        </Link>
      </div>
    </main>
  );
}
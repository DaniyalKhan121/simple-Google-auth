import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-sky-50 px-6 py-12 text-slate-950 sm:px-10 lg:px-12">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-6xl flex-col justify-center gap-8">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-sm font-medium text-sky-700">
            Authentication starter
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Create your account or sign in to continue.
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Use the login and sign up pages to keep your auth flow clean and
            ready for a future Google sign-in integration.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/login"
            className="inline-flex h-14 items-center justify-center rounded-2xl bg-slate-950 px-6 text-base font-semibold text-white transition hover:bg-slate-800"
          >
            Go to login
          </Link>
          <Link
            href="/signup"
            className="inline-flex h-14 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-base font-semibold text-slate-950 transition hover:border-sky-300 hover:bg-sky-50"
          >
            Go to sign up
          </Link>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { cookies } from "next/headers";

const highlights = [
  {
    title: "Fast onboarding",
    description: "Everything a user needs is presented in a clean, focused flow.",
  },
  {
    title: "Trust building banner",
    description: "A prominent hero banner introduces the product with clarity and polish.",
  },
  {
    title: "Ready for expansion",
    description: "The layout gives you space for dashboards, reports, and account actions.",
  },
];

const stats = [
  { label: "Active users", value: "12.4K" },
  { label: "Sessions today", value: "2.9K" },
  { label: "Conversion", value: "94%" },
];

export default async function HomePage() {
  const cookieStore = await cookies();
  const authUserCookie = cookieStore.get("auth_user")?.value;

  let authUser: { name?: string; email?: string } | null = null;

  if (authUserCookie) {
    try {
      authUser = JSON.parse(authUserCookie) as { name?: string; email?: string };
    } catch {
      authUser = null;
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.22),_transparent_36%),linear-gradient(135deg,_#020617_0%,_#0f172a_55%,_#111827_100%)]">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
        <div className="relative mx-auto flex min-h-[88vh] w-full max-w-7xl flex-col justify-center px-6 py-14 sm:px-10 lg:px-12">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-sky-300/80">Dashboard home</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Welcome to your new home page
              </h1>
            </div>
            <Link
              href="/login"
              className="hidden rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 sm:inline-flex"
            >
              Back to login
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 text-sm text-sky-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.9)]" />
                Authentication successful{authUser?.name ? ` for ${authUser.name}` : ""}
              </div>

              <div className="max-w-3xl space-y-5">
                <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                  {authUser?.name ? `Welcome back, ${authUser.name}.` : "A polished home experience for signed-in users."}
                </h2>
                <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                  {authUser?.email
                    ? `Signed in as ${authUser.email}. This home page uses a large banner, layered gradients, and clear content blocks to feel like a real product landing area after login or sign up.`
                    : "This home page uses a large banner, layered gradients, and clear content blocks to feel like a real product landing area after login or sign up."}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/signup"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Create another account
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Switch account
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-5 shadow-[0_30px_100px_rgba(2,6,23,0.55)] backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-sky-300/80">Live overview</p>
                    <h3 className="mt-2 text-xl font-semibold">Product snapshot</h3>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Online
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {stats.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span className="text-sm text-slate-300">{item.label}</span>
                      <span className="text-lg font-semibold text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_60px_rgba(2,6,23,0.25)]">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-300" />
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-sky-400/20 bg-sky-400/8 p-6 text-slate-100">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Banner message</p>
              <h3 className="mt-2 text-2xl font-semibold">Your professional home page is ready.</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                Use this area for announcements, onboarding steps, product updates, or a featured call to action.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex h-12 items-center justify-center rounded-full bg-sky-400 px-6 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Return to auth
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
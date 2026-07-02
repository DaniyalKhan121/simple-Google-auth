import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description: string;
  footer: ReactNode;
  children: ReactNode;
};

export function AuthCard({ title, description, footer, children }: AuthCardProps) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 px-6 py-12 text-slate-950 sm:px-10">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-md items-center">
        <div className="w-full rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="mb-8 space-y-3 text-center">
            <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Auth
            </span>
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="text-sm leading-6 text-slate-600">{description}</p>
          </div>

          <div className="space-y-6">{children}</div>

          <div className="mt-8 border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
            {footer}
          </div>
        </div>
      </section>
    </main>
  );
}
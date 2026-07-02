"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import { fetchPakistanWeather, type PakistanWeatherReport } from "../api/wether.api";

const featuredCities = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"];

function formatHour(time: string) {
  return new Date(time).toLocaleTimeString("en-PK", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function HomePage() {
  const [city, setCity] = useState("Lahore");
  const [pendingCity, setPendingCity] = useState("Lahore");
  const [report, setReport] = useState<PakistanWeatherReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = async (cityName: string) => {
    const trimmedCity = cityName.trim();

    if (!trimmedCity) {
      setError("Please enter a city in Pakistan.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const weather = await fetchPakistanWeather(trimmedCity);
      setReport(weather);
      setPendingCity(trimmedCity);
    } catch (requestError) {
      setReport(null);
      setError(requestError instanceof Error ? requestError.message : "Unable to load weather.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isActive = true;

    void fetchPakistanWeather("Lahore")
      .then((weather) => {
        if (!isActive) {
          return;
        }

        setReport(weather);
        setPendingCity("Lahore");
      })
      .catch((requestError) => {
        if (!isActive) {
          return;
        }

        setReport(null);
        setError(requestError instanceof Error ? requestError.message : "Unable to load weather.");
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const currentTemp = report?.hourly[0]?.temperature ?? null;
  const temperatureRange = useMemo(() => {
    if (!report?.hourly.length) {
      return null;
    }

    const values = report.hourly.map((point) => point.temperature);

    return {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  }, [report]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await loadWeather(city);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_32%),linear-gradient(180deg,#eff6ff_0%,#f8fafc_34%,#ffffff_100%)] px-6 py-10 text-slate-950 sm:px-10 lg:px-12">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <div className="overflow-hidden rounded-[2rem] border border-sky-100 bg-white/85 shadow-[0_24px_80px_rgba(15,23,42,0.1)] backdrop-blur">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative overflow-hidden bg-slate-950 px-6 py-8 text-white sm:px-8 lg:px-10 lg:py-10">
              <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />
              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-sky-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.8)]" />
                  Pakistan weather dashboard
                </div>

                <div className="max-w-2xl space-y-4">
                  <p className="text-sm uppercase tracking-[0.28em] text-sky-200/80">Weather search</p>
                  <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                    Search any city in Pakistan and see the forecast instantly.
                  </h1>
                  <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                    Open-Meteo powers the data while this page handles search, validation, and a polished result view.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <input
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    placeholder="Enter a city like Lahore, Karachi, Islamabad..."
                    className="h-14 flex-1 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white placeholder:text-slate-300 outline-none transition focus:border-sky-300 focus:bg-white/15"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-14 items-center justify-center rounded-2xl bg-sky-400 px-6 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                  >
                    Search weather
                  </button>
                </form>

                <div className="flex flex-wrap gap-2">
                  {featuredCities.map((cityName) => (
                    <button
                      key={cityName}
                      type="button"
                      onClick={() => {
                        setCity(cityName);
                        void loadWeather(cityName);
                      }}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 transition hover:bg-white/10"
                    >
                      {cityName}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white px-6 py-8 sm:px-8 lg:px-10">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-700">Current result</p>
                  <h2 className="text-3xl font-semibold tracking-tight">
                    {report ? `${report.city.name}, ${report.city.country}` : "Loading weather..."}
                  </h2>
                  <p className="text-sm leading-6 text-slate-600">
                    {report?.city.admin1 ? `${report.city.admin1} district` : "Pakistan city forecast"}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <div className="rounded-3xl bg-sky-50 p-5">
                    <p className="text-sm text-slate-500">Temperature</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-950">
                      {currentTemp !== null ? `${currentTemp.toFixed(1)}°C` : loading ? "..." : "--"}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-emerald-50 p-5">
                    <p className="text-sm text-slate-500">Range</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-950">
                      {temperatureRange ? `${temperatureRange.min.toFixed(1)}° / ${temperatureRange.max.toFixed(1)}°` : "--"}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-amber-50 p-5">
                    <p className="text-sm text-slate-500">Hours shown</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-950">{report?.hourly.length ?? 0}</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">Live status</p>
                  <p className="mt-2 text-base text-slate-700">
                    {loading ? "Fetching weather data..." : error || `Updated for ${pendingCity}.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm font-medium text-rose-700">
            {error}
          </div>
        ) : null}

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-700">Hourly forecast</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-950">Next 12 hours</h3>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
                Open-Meteo forecast
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {report?.hourly.map((item) => (
                <article
                  key={item.time}
                  className="rounded-3xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-4 shadow-sm"
                >
                  <p className="text-sm font-medium text-slate-500">{formatHour(item.time)}</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-950">{item.temperature.toFixed(1)}°C</p>
                  <p className="mt-2 text-sm text-slate-500">Temperature_2m</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.15)]">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Featured banner</p>
                <h3 className="mt-2 text-2xl font-semibold">Weather made simple for Pakistani cities.</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  This screen is designed like a product home page, but it now focuses on city search, forecast data,
                  and a high-contrast visual banner.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Latitude</p>
                  <p className="mt-2 text-xl font-semibold">{report?.city.latitude.toFixed(2) ?? "--"}</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Longitude</p>
                  <p className="mt-2 text-xl font-semibold">{report?.city.longitude.toFixed(2) ?? "--"}</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Timezone</p>
                  <p className="mt-2 text-xl font-semibold">{report?.city.timezone ?? "auto"}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-sky-400/20 bg-sky-400/10 p-5">
                <p className="text-sm font-medium text-sky-200">Search tip</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">
                  Try cities like Karachi, Lahore, Islamabad, Multan, Faisalabad, or Rawalpindi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

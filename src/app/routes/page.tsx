"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppHeader from "../components/AppHeader";
import { routes } from "../data";

export default function RoutesPage() {
  return (
    <Suspense fallback={null}>
      <RoutesPageContent />
    </Suspense>
  );
}

function RoutesPageContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") ?? "browse";
  const isSelectMode = mode === "select";
  const [filter, setFilter] = useState("all");

  const filteredRoutes = useMemo(() => {
    if (filter === "france") return routes.filter((r) => r.country === "France");
    if (filter === "germany") return routes.filter((r) => r.country === "Germany");
    if (filter === "family") return routes.filter((r) => r.kids);
    return routes;
  }, [filter]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md">
        <AppHeader
          title={isSelectMode ? "בחירת מסלול" : "ספריית מסלולים"}
          backHref={isSelectMode ? "/plan" : "/"}
        />

        <div className="mb-5 flex flex-wrap justify-end gap-2">
          <FilterButton id="all" active={filter} setFilter={setFilter} text="הכל" />
          <FilterButton id="france" active={filter} setFilter={setFilter} text="🇫🇷 אלזס" />
          <FilterButton id="germany" active={filter} setFilter={setFilter} text="🇩🇪 יער שחור" />
          <FilterButton id="family" active={filter} setFilter={setFilter} text="👨‍👩‍👧 משפחות" />
        </div>

        <div className="space-y-5">
          {filteredRoutes.map((route) => (
            <Link
              key={route.id}
              href={`/routes/${route.id}?mode=${mode}`}
              className="block overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-black/5 active:scale-[0.98]"
            >
              <div className="relative h-44 overflow-hidden bg-[#DDEEFF]">
                <img
                  src={route.heroImage}
                  alt={route.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute bottom-4 right-4 text-right text-white">
                  <div className="text-xl font-bold">{route.title}</div>
                  <div className="mt-1 text-sm opacity-90">{route.subtitle}</div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex flex-wrap justify-end gap-2">
                  <span className="rounded-full bg-[#EEF6FF] px-3 py-1 text-xs font-bold">
                    {route.duration}
                  </span>

                  <span className="rounded-full bg-[#F2F2F7] px-3 py-1 text-xs">
                    ⭐ {route.rating}
                  </span>

                  {route.rainyDay && (
                    <span className="rounded-full bg-[#F2F2F7] px-3 py-1 text-xs">
                      ☔ יום גשם
                    </span>
                  )}

                  {route.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-[#F2F2F7] px-3 py-1 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>

                {isSelectMode && (
                  <div className="mt-4 rounded-2xl bg-[#007AFF] py-3 text-center text-sm font-bold text-white">
                    בחר מסלול
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

function FilterButton({
  id,
  text,
  active,
  setFilter,
}: {
  id: string;
  text: string;
  active: string;
  setFilter: (id: string) => void;
}) {
  return (
    <button
      onClick={() => setFilter(id)}
      className={`rounded-full px-3 py-1 text-xs ${
        active === id ? "bg-[#007AFF] text-white" : "bg-white text-black"
      }`}
    >
      {text}
    </button>
  );
}
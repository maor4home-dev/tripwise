"use client";

import { useMemo, useState, Suspense } from "react";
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
    switch (filter) {
      case "france":
        return routes.filter((r) => r.country === "France");
      case "germany":
        return routes.filter((r) => r.country === "Germany");
      case "family":
        return routes.filter((r) => r.kids);
      default:
        return routes;
    }
  }, [filter]);

  const FilterButton = ({ id, text }: { id: string; text: string }) => (
    <button
      onClick={() => setFilter(id)}
      className={`rounded-full px-3 py-1 text-xs transition ${
        filter === id ? "bg-[#007AFF] text-white" : "bg-white text-black"
      }`}
    >
      {text}
    </button>
  );

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md">
        <AppHeader
          title={isSelectMode ? "בחירת מסלול" : "ספריית מסלולים"}
          backHref={isSelectMode ? "/plan" : "/"}
        />

        <div className="mb-5 flex flex-wrap justify-end gap-2">
          <FilterButton id="all" text="הכל" />
          <FilterButton id="france" text="🇫🇷 אלזס" />
          <FilterButton id="germany" text="🇩🇪 יער שחור" />
          <FilterButton id="family" text="👨‍👩‍👧 משפחות" />
        </div>

        <div className="space-y-5">
          {filteredRoutes.map((route) => (
            <Link
              key={route.id}
              href={`/routes/${route.id}?mode=${mode}`}
              className="block overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-black/5 transition active:scale-[0.98]"
            >
              <div className="h-44 bg-gradient-to-br from-[#D7EDFF] to-[#DFF8E5]" />

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="rounded-full bg-[#F2F2F7] px-3 py-1 text-xs">
                    {route.duration}
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold">{route.title}</div>

                    <div className="mt-1 text-sm text-[#6E6E73]">
                      {route.subtitle}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-2">
                  {route.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
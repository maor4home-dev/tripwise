"use client";

import Link from "next/link";
import AppHeader from "../components/AppHeader";
import { routes } from "../data/routes";

export default function RoutesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md">
        <AppHeader title="ספריית מסלולים" backHref="/" />

        <p className="mb-6 text-right text-[#6E6E73]">
          בחר מסלול והוסף אותו לטיול שלך
        </p>

        <div className="space-y-4">
          {routes.map((route) => (
            <Link
              key={route.id}
              href={`/routes/${route.id}`}
              className="block overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-black/5 transition active:scale-[0.98]"
            >
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-[#D8ECFF] to-[#EAF7EA] text-5xl">
                🏞️
              </div>

              <div className="p-5 text-right">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full bg-[#F2F2F7] px-3 py-1 text-xs font-bold text-[#6E6E73]">
                    {route.duration}
                  </span>

                  <h2 className="text-lg font-bold text-[#1D1D1F]">
                    {route.title}
                  </h2>
                </div>

                <p className="text-sm leading-6 text-[#6E6E73]">
                  {route.subtitle}
                </p>

                <div className="mt-3 text-xs text-[#6E6E73]">
                  {route.kids ? "👨‍👩‍👧‍👦 מתאים למשפחות" : "למבוגרים"}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
import Link from "next/link";
import AppHeader from "../components/AppHeader";
import { trips, routes } from "../data";

export default function MyTripPage() {
  const trip = trips[0];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8"
    >
      <div className="mx-auto max-w-md">

        <AppHeader
          title="הטיול שלי"
          backHref="/"
        />

        <div className="space-y-4">

          {trip.days.map((day) => {

            const route = routes.find(r => r.id === day.routeId);

            return (

              <div
                key={day.day}
                className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5"
              >

                <div className="flex items-center justify-between">

                  <Link
                    href={`/routes?mode=select&day=${day.day}`}
                    className="rounded-xl bg-[#007AFF] px-4 py-2 text-sm font-bold text-white"
                  >
                    {route ? "החלף" : "בחר מסלול"}
                  </Link>

                  <div className="text-right">

                    <div className="text-lg font-bold">
                      יום {day.day}
                    </div>

                    <div className="text-sm text-[#6E6E73]">
                      {route ? route.title : "עדיין לא שובץ מסלול"}
                    </div>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>
    </main>
  );
}
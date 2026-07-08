import Link from "next/link";
import AppHeader from "../../components/AppHeader";
import {
  getRoute,
  getRouteAttractions,
  getRestaurants,
  getCafes,
  getParking,
} from "../../data/utils";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RouteDetailsPage({ params }: Props) {
  const { id } = await params;

  const route = getRoute(Number(id));

  if (!route) {
    return (
      <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pt-8">
        <div className="mx-auto max-w-md">
          <AppHeader title="מסלול לא נמצא" backHref="/routes" />
        </div>
      </main>
    );
  }

  const attractions = getRouteAttractions(route.id);

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md">

        <AppHeader
          title={route.title}
          backHref="/routes"
        />

        <div className="space-y-5">

          {attractions.map((a) => {

            const restaurants = getRestaurants(a!.id);
            const cafes = getCafes(a!.id);
            const parking = getParking(a!.id);

            return (
              <div
                key={a!.id}
                className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5"
              >

                <h2 className="text-xl font-bold text-right">
                  {a!.name}
                </h2>

                <p className="mt-2 text-right text-[#6E6E73]">
                  {a!.description}
                </p>

                <div className="mt-3 text-right text-sm">
                  ⏱ {a!.visitTime} דקות
                </div>

                {restaurants.length > 0 && (
                  <>
                    <div className="mt-5 text-right font-bold">
                      🍽 מסעדות
                    </div>

                    {restaurants.map((r) => (
                      <div key={r.id} className="mt-2 rounded-xl bg-[#F5F5F7] p-3 text-right">
                        {r.name}
                      </div>
                    ))}
                  </>
                )}

                {cafes.length > 0 && (
                  <>
                    <div className="mt-5 text-right font-bold">
                      ☕ בתי קפה
                    </div>

                    {cafes.map((c) => (
                      <div key={c.id} className="mt-2 rounded-xl bg-[#F5F5F7] p-3 text-right">
                        {c.name}
                      </div>
                    ))}
                  </>
                )}

                {parking.length > 0 && (
                  <>
                    <div className="mt-5 text-right font-bold">
                      🅿️ חניה
                    </div>

                    {parking.map((p) => (
                      <div key={p.id} className="mt-2 rounded-xl bg-[#F5F5F7] p-3 text-right">
                        {p.name}
                      </div>
                    ))}
                  </>
                )}

              </div>
            );
          })}

        </div>

        <Link
          href="/routes"
          className="mt-6 block w-full rounded-2xl bg-[#007AFF] py-4 text-center font-bold text-white"
        >
          חזור למסלולים
        </Link>

      </div>
    </main>
  );
}
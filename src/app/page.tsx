import Link from "next/link";

const cards = [
  { icon: "✈️", title: "תכנן טיול", subtitle: "טיסות, מלון ובניית טיול חדש", href: "/plan" },
  { icon: "🗺️", title: "ספריית מסלולים", subtitle: "עיון במסלולים, תמונות ואטרקציות", href: "/routes?mode=browse" },
  { icon: "📅", title: "הטיול שלי", subtitle: "התוכנית היומית שבנית", href: "#" },
  { icon: "📶", title: "eSIM", subtitle: "המלצות וקישורים", online: true, href: "#" },
  { icon: "ℹ️", title: "מידע שימושי", subtitle: "חניה, חירום, אגרות ואופליין", href: "#" },
];

const tabs = [
  { icon: "🏠", label: "בית", active: true },
  { icon: "📅", label: "הטיול שלי" },
  { icon: "🗺️", label: "מסלולים" },
  { icon: "📶", label: "eSIM" },
  { icon: "⚙️", label: "עוד" },
];

export default function Home() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-28 pt-8">
      <div className="mx-auto max-w-md">
        <header className="mb-7 text-right">
          <div className="mb-3 flex items-center justify-end gap-3">
            <div>
              <h1 className="text-4xl font-bold text-[#1D1D1F]">TripWise</h1>
              <p className="mt-1 text-base leading-6 text-[#6E6E73]">
                המדריך האישי שלך לאלזס (Alsace) ולהיער השחור (Schwarzwald)
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F2FF] text-3xl shadow-sm">
              🏔️
            </div>
          </div>
        </header>

        <section className="space-y-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="block w-full rounded-[24px] bg-white px-4 py-4 text-right shadow-sm ring-1 ring-black/5 transition active:scale-[0.98]"
            >
              <div className="grid grid-cols-[52px_1fr_20px] items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2F2F7] text-2xl">
                  {card.icon}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#1D1D1F]">{card.title}</h2>
                  <p className="mt-1 text-sm leading-5 text-[#6E6E73]">
                    {card.subtitle}
                    {card.online && <span className="mr-2 text-blue-600">📶</span>}
                  </p>
                </div>

                <div className="text-2xl text-[#C7C7CC]">‹</div>
              </div>
            </Link>
          ))}
        </section>
      </div>

      <nav className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 rounded-[28px] bg-white/95 px-3 py-3 shadow-lg ring-1 ring-black/10 backdrop-blur">
        <div className="grid grid-cols-5 text-center">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              className={tab.active ? "text-[#007AFF]" : "text-[#6E6E73]"}
            >
              <div className="text-xl">{tab.icon}</div>
              <div className="mt-1 text-xs">{tab.label}</div>
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}
type HomeCardProps = {
  icon: string;
  title: string;
  subtitle: string;
  online?: boolean;
};

export default function HomeCard({
  icon,
  title,
  subtitle,
  online = false,
}: HomeCardProps) {
  return (
    <button className="w-full rounded-[26px] bg-white p-5 text-right shadow-sm ring-1 ring-black/5 transition active:scale-[0.98]">
      <div className="flex flex-row-reverse items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2F2F7] text-2xl">
          {icon}
        </div>

        <div className="flex-1 text-right">
          <h2 className="text-xl font-bold">{title}</h2>

          <p className="mt-1 text-sm leading-6 text-[#6E6E73]">
            {subtitle}
            {online && <span className="mr-2 text-blue-600">📶</span>}
          </p>
        </div>

        <div className="text-2xl text-[#C7C7CC]">‹</div>
      </div>
    </button>
  );
}
export type Manufacturer = {
  name: string;
  category: string;
  region?: string;
};

export function ManufacturerLogoCard({ name, category, region }: Manufacturer) {
  const initials = name
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <article className="flex min-h-[120px] flex-col border border-[#D1D5DB] bg-white sm:min-h-[132px]">
      <div className="flex flex-1 flex-col items-center justify-center border-b border-[#E5E7EB] bg-[#F8F8F8] px-4 py-6">
        <div className="flex h-14 w-full max-w-[140px] items-center justify-center border border-[#D1D5DB] bg-white px-3">
          <span className="text-center text-sm font-bold tracking-tight text-[#1F2937] sm:text-base">
            {name}
          </span>
        </div>
        <span className="mt-2 text-[10px] font-medium uppercase tracking-widest text-[#6B7280]">
          {initials}
        </span>
      </div>
      <div className="px-3 py-3 text-center">
        <p className="text-xs font-semibold text-[#8A5A5A]">{category}</p>
        {region ? (
          <p className="mt-0.5 text-[10px] text-[#6B7280]">{region}</p>
        ) : null}
      </div>
    </article>
  );
}

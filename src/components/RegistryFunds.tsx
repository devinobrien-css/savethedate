export type FundCardItem = {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  mostWanted: boolean;
};

/**
 * "Contribute cash toward" cards. Unlike gifts, these have no price and no
 * claim flow — they're a sweet prompt for what a cash/check gift goes toward.
 * Rendered at the top of the registry page, above the gift catalog, under the
 * page's own intro (no heading of its own).
 */
export default function RegistryFunds({ funds }: { funds: FundCardItem[] }) {
  if (funds.length === 0) return null;

  return (
    <div id="contribute-toward" className="mt-12 scroll-mt-8">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
        {funds.map((fund) => (
          <div key={fund.id} className="relative flex flex-col border border-v1-ink/15 bg-white">
            {fund.mostWanted && (
              <span className="absolute left-2 top-2 z-10 bg-v1-blush px-2 py-0.5 text-[10px] uppercase tracking-widest2 text-v1-ink">
                ♥ Most wanted
              </span>
            )}
            {fund.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={fund.imageUrl}
                alt=""
                className="aspect-[3/2] w-full object-cover"
              />
            )}
            <div className="flex flex-1 flex-col px-4 py-3">
              <h3 className="font-display text-base leading-snug text-v1-ink sm:text-lg">{fund.title}</h3>
              {fund.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-v1-denim/80">
                  {fund.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

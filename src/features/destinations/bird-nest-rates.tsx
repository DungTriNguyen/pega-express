import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function BirdNestRates() {
  const t = await getTranslations();

  return (
    <div className="mt-12">
      <h2 id="yen-sao" className="font-display text-display-md font-bold uppercase">
        {t("routes.birdNestTitle")}
      </h2>
      <table aria-labelledby="yen-sao" className="mt-4 w-full border-collapse border border-border text-left">
        <thead className="bg-charcoal-900 text-ivory-50">
          <tr className="font-mono text-xs tracking-widest uppercase">
            <th scope="col" className="px-4 py-3">
              {t("quote.goodsType")}
            </th>
            <th scope="col" className="px-4 py-3 text-right">
              {t("routes.colPrice")}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-surface">
            <th scope="row" className="px-4 py-3 font-semibold">
              {t("quote.goods.birdNest")}
            </th>
            <td className="px-4 py-3 text-right">
              <Link href="/bao-gia" className="font-semibold text-brand-strong underline">
                {t("common.getQuote")}
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

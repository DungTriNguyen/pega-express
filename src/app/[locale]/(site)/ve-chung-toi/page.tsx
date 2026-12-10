import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Globe, Package, Snowflake } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { PageHeader, ResponsiveImage, Section, WingDivider, buttonClass } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { buildMetadata } from "@/shared/lib/seo";
import { PageCrumbs } from "../_lib/crumbs";
import { loadImages } from "../_lib/page-data";

/**
 * Hệ màu chữ của trang: tiêu đề = màu chữ chính, đoạn văn = MỘT màu xám duy nhất
 * (tối: charcoal-200, trùng với đoạn văn ở các khối nền than), cam chỉ dùng cho eyebrow và icon.
 */
const BODY = "text-muted dark:text-charcoal-200";

type Props = { params: Promise<{ locale: AppLocale }> };

const shippingScenarios = [
  { key: "personal", Icon: Globe },
  { key: "business", Icon: Package },
  { key: "frozen", Icon: Snowflake },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages.about" });
  return buildMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    hrefByLocale: { vi: "/ve-chung-toi", en: "/ve-chung-toi" },
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const images = await loadImages(locale);
  const photo = images.find((i) => i.id === "company") ?? images[0]!;
  const intro = t.raw("pages.about.intro") as string[];
  const missionBody = t.raw("pages.about.missionBody") as string[];
  const visionBody = t.raw("pages.about.visionBody") as string[];
  return (
    <>
      <PageHeader
        eyebrow={t("pages.about.eyebrow")}
        title={t("pages.about.h1")}
        lead={t("pages.about.lead")}
        breadcrumbs={
          <PageCrumbs
            locale={locale}
            homeLabel={t("common.breadcrumbHome")}
            items={[{ label: t("nav.about"), href: "/ve-chung-toi" }]}
          />
        }
      />
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-display-md font-bold uppercase">{t("pages.about.introTitle")}</h2>
            {intro.map((p, i) => (
              <p key={i} className={cn(i === 0 ? "mt-5" : "mt-4", "max-w-prose", BODY)}>
                {p}
              </p>
            ))}
          </div>
          <figure className="lg:sticky lg:top-28">
            <ResponsiveImage
              image={photo}
              sizes="(min-width:1024px) 50vw, 100vw"
              className="aspect-[4/3] border border-border"
            />
          </figure>
        </div>
      </Section>
      <Section id="su-menh" tone="alt">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-display-md font-bold uppercase">{t("pages.about.mission")}</h2>
            <p className="mt-4 font-sub text-xl font-semibold text-balance">{t("pages.about.missionLead")}</p>
            {missionBody.map((p, i) => (
              <p key={i} className={cn("mt-4 max-w-prose", BODY)}>
                {p}
              </p>
            ))}
          </div>
          <div>
            <h2 className="font-display text-display-md font-bold uppercase">{t("pages.about.vision")}</h2>
            {visionBody.map((p, i) => (
              <p key={i} className={cn("mt-4 max-w-prose", BODY)}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="inverse">
        <WingDivider className="text-orange-400" />
        <p className="mt-10 font-mono text-xs tracking-[0.18em] text-orange-300 uppercase">{t("pages.about.values")}</p>
        <h2 className="mt-3 font-display text-display-md font-bold uppercase">{t("pages.about.valuesTitle")}</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {(["speed", "trust", "connect", "breakthrough", "together"] as const).map((k, i) => (
            <li key={k} className="border-charcoal-600 border-t pt-4">
              <span className="font-mono text-xs text-charcoal-300">0{i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-bold uppercase">{t(`why.items.${k}.title`)}</h3>
              <p className="mt-2 text-sm text-charcoal-200">{t(`why.items.${k}.body`)}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section
        id="gui-hang"
        tone="alt"
        title={t("pages.about.shippingTitle")}
        subtitle={t("pages.about.shippingIntro")}
        actions={
          <Link href="/dich-vu" className={buttonClass("secondary", "md", "self-start md:shrink-0 md:self-end")}>
            {t("pages.about.exploreServices")} <ArrowRight aria-hidden className="size-4" />
          </Link>
        }
      >
        <ul className="grid gap-px border border-border bg-border md:grid-cols-3">
          {shippingScenarios.map(({ key, Icon }) => (
            <li key={key} className="bg-surface p-6 lg:p-8">
              <Icon aria-hidden className="size-6 text-brand-strong" />
              <h3 className="mt-5 font-display text-2xl font-bold uppercase">
                {t(`pages.about.scenarios.${key}.title`)}
              </h3>
              <p className={cn("mt-3", BODY)}>{t(`pages.about.scenarios.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="chuan-bi-gui-hang" title={t("pages.about.prepareTitle")} subtitle={t("pages.about.prepareIntro")}>
        <ul className="grid gap-6 sm:grid-cols-3">
          {(["destination", "contents", "measurements"] as const).map((key) => (
            <li key={key} className="border-t border-border-strong pt-5">
              <h3 className="font-display text-2xl font-bold uppercase">{t(`pages.about.preparation.${key}.title`)}</h3>
              <p className={cn("mt-2", BODY)}>{t(`pages.about.preparation.${key}.body`)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/bao-gia" className={buttonClass("primary", "md")}>
            {t("common.getQuote")} <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="/quy-trinh-gui-hang" className={buttonClass("secondary", "md")}>
            {t("pages.about.viewProcess")}
          </Link>
        </div>
      </Section>
      <Section tone="inverse" className="py-14 sm:py-16">
        <div className="text-center">
          <p className="font-display text-display-md font-bold text-balance uppercase">
            {t("pages.about.closingTitle")}
          </p>
          <p className="mt-3 font-mono text-sm tracking-[0.18em] text-charcoal-300 uppercase">
            {t("pages.about.closingTagline")}
          </p>
          <p className="mt-4 text-lg text-charcoal-200">{t("pages.about.closingBody")}</p>
        </div>
      </Section>
    </>
  );
}

import { Download } from "lucide-react";
import { BtnLink } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { Kicker, Section } from "@/components/site/section";
import { useLocale, useMessages } from "@/lib/i18n";
import { interpolate } from "@/lib/i18n/interpolate";
import { LOCALE_META, type Locale } from "@/lib/i18n/locales";
import {
  SITE,
  ethicsCode,
  ethicsCodeFiles,
  type EthicsCodeFile,
} from "@/lib/site";

function formatSize(bytes: number, locale: Locale) {
  const mb = new Intl.NumberFormat(LOCALE_META[locale].html, {
    maximumFractionDigits: 1,
  }).format(bytes / 1024 / 1024);
  return `${mb} MB`;
}

function formatMonth(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(LOCALE_META[locale].html, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function EthicsCode() {
  const locale = useLocale();
  const t = useMessages().pages.legalIndex.ethics;
  const [primary, ...others] = ethicsCodeFiles(locale);
  const date = formatMonth(ethicsCode.published, locale);

  const meta = (file: EthicsCodeFile) =>
    interpolate(t.meta, {
      version: ethicsCode.version,
      date,
      pages: file.pages,
      size: formatSize(file.bytes, locale),
    });

  return (
    <Section id="code-of-ethics" className="scroll-mt-24 pb-16 sm:scroll-mt-28 sm:pb-20">
      <Reveal>
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
          <div className="min-w-0 bg-bg p-7 sm:p-10">
            <Kicker>{t.kicker}</Kicker>
            <h2 className="font-display text-[clamp(1.6rem,3.2vw,2.2rem)] font-semibold leading-tight tracking-tight">
              {t.title}
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">{t.lede}</p>
            <p className="mt-5 font-mono text-[12px] text-subtle">{meta(primary)}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <BtnLink
                href={primary.href}
                download={primary.filename}
                hrefLang={primary.lang}
                type="application/pdf"
              >
                <Download className="size-4" aria-hidden />
                {t.download}
              </BtnLink>
              <span className="text-[13px] text-subtle">{t.signed}</span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col bg-bg">
            <div className="p-7 sm:p-10">
              <h3 className="text-[13px] tracking-[0.16em] text-subtle uppercase">
                {t.otherLanguages}
              </h3>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {others.map((file) => (
                  <li key={file.lang}>
                    <a
                      href={file.href}
                      download={file.filename}
                      hrefLang={file.lang}
                      lang={file.lang}
                      type="application/pdf"
                      className="group flex items-center justify-between gap-4 py-3.5 transition-opacity hover:opacity-70"
                    >
                      <span className="min-w-0">
                        <span className="block text-[15px] text-fg">{file.native}</span>
                        <span className="mt-0.5 block font-mono text-[11px] text-subtle">
                          PDF {formatSize(file.bytes, locale)}
                        </span>
                      </span>
                      <Download className="size-4 shrink-0 text-muted" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto border-t border-border p-7 sm:p-10">
              <h3 className="text-[13px] tracking-[0.16em] text-subtle uppercase">
                {t.reportTitle}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{t.reportLede}</p>
              <a
                href={`mailto:${SITE.integrity}`}
                className="mt-4 inline-block font-mono text-[13px] text-fg hover:opacity-70"
              >
                {SITE.integrity}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

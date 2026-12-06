import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  JetBrains_Mono,
  Newsreader,
  Noto_Serif_SC,
  Syne,
} from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";
import { StyleProvider } from "@/components/style-provider";
import { PROFILE } from "@/data/profile";
import { routing } from "@/i18n/routing";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-newsreader",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  weight: ["400", "600"],
  variable: "--font-noto-serif-sc",
  display: "swap",
  preload: false,
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = hasLocale(routing.locales, locale) ? locale : "en";
  const t = await getTranslations({ locale: safeLocale, namespace: "meta" });

  return {
    metadataBase: new URL(PROFILE.url),
    title: {
      default: t("title"),
      template: "%s | Katon (@hellokaton)",
    },
    description: t("description"),
    keywords: [
      "hellokaton",
      "Katon",
      "AI Native Builder",
      "Agent Skills",
      "MCP Server",
      "Artifox",
      "Blade Framework",
      "Open Source",
    ],
    authors: [{ name: PROFILE.name, url: PROFILE.url }],
    creator: PROFILE.handle,
    alternates: {
      canonical: `${PROFILE.url}/${safeLocale}`,
      languages: {
        en: `${PROFILE.url}/en`,
        zh: `${PROFILE.url}/zh`,
        "x-default": `${PROFILE.url}/en`,
      },
      types: {
        "text/markdown": `${PROFILE.url}/${safeLocale}.md`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${PROFILE.url}/${safeLocale}`,
      siteName: "hellokaton.me",
      locale: safeLocale === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [
        {
          url: `${PROFILE.url}/api/og?locale=${safeLocale}`,
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      creator: "@hellokaton",
      images: [`${PROFILE.url}/api/og?locale=${safeLocale}`],
    },
    icons: {
      icon: [
        {
          url: "/favicons/favicon-16x16.png",
          sizes: "16x16",
          type: "image/png",
        },
        {
          url: "/favicons/favicon-32x32.png",
          sizes: "32x32",
          type: "image/png",
        },
      ],
      apple: [{ url: "/favicons/apple-icon-180x180.png", sizes: "180x180" }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiHost =
    process.env.NEXT_PUBLIC_UMAMI_HOST || "https://umami.hellokaton.me";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: [PROFILE.handle, PROFILE.formerly],
    url: `${PROFILE.url}/${locale}`,
    image: `${PROFILE.url}${PROFILE.avatar}`,
    jobTitle: "AI Native Builder & Open-Source Author",
    sameAs: [
      "https://github.com/hellokaton",
      "https://x.com/hellokaton",
      "https://youtube.com/@hellokaton",
      "https://www.zhihu.com/people/hellokaton",
    ],
  };

  return (
    <html
      lang={locale === "zh" ? "zh-CN" : "en"}
      suppressHydrationWarning
      data-world="paper"
      className={`${dmSans.variable} ${newsreader.variable} ${notoSerifSC.variable} ${syne.variable} ${bricolage.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="describedby" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" href={`/${locale}.md`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen">
        {umamiWebsiteId && (
          <Script
            src={`${umamiHost}/script.js`}
            data-website-id={umamiWebsiteId}
            strategy="afterInteractive"
          />
        )}

        <NextIntlClientProvider messages={messages}>
          <StyleProvider>
            <SiteShell locale={locale}>{children}</SiteShell>
          </StyleProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

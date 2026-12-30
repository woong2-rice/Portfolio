import type { Metadata } from "next";
import { careers } from "@/data/career-i18n";
import type { Locale } from "@/lib/i18n";
import { languagesFor, OG_IMAGE, ogLocale, pathFor } from "@/lib/seo";

// 실명이 들어가므로 네 언어 모두 검색에는 나오지 않게 두고, 주소를 받은 사람만 봅니다.
export function careerMetadata(lang: Locale): Metadata {
  const { title, description, name } = careers[lang];
  const url = pathFor(lang, "/career");
  return {
    title: { absolute: title },
    description,
    authors: [{ name }],
    creator: name,
    keywords: null,
    alternates: { canonical: url, languages: languagesFor("/career") },
    openGraph: { type: "profile", title, description, url, locale: ogLocale[lang], images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    robots: { index: false, follow: true },
  };
}

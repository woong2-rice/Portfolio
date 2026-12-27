import type { Metadata } from "next";
import { CareerPage } from "@/components/pages/career-page";
import { career } from "@/data/career";
import { OG_IMAGE } from "@/lib/seo";

// 지금은 한국어만 있어요. 실명이 들어가므로 검색에는 나오지 않게 두고, 주소를 받은 사람만 봅니다.
export const metadata: Metadata = {
  title: { absolute: career.title },
  description: career.description,
  authors: [{ name: career.name }],
  creator: career.name,
  keywords: null,
  alternates: { canonical: "/career" },
  openGraph: { type: "profile", title: career.title, description: career.description, url: "/career", locale: "ko_KR", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: career.title, description: career.description, images: [OG_IMAGE.url] },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <CareerPage />;
}

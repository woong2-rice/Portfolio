import type { Metadata } from "next";
import { TestersPage } from "@/components/pages/testers-page";
import { ui } from "@/data/site";

export const metadata: Metadata = { title: ui.testers.title.ko };

export default function Page() {
  return <TestersPage lang="ko" />;
}

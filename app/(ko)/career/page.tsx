import { CareerPage } from "@/components/pages/career-page";
import { careerMetadata } from "@/lib/career-meta";

export const metadata = careerMetadata("ko");

export default function Page() {
  return <CareerPage lang="ko" />;
}

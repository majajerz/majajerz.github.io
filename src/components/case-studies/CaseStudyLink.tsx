import Link from "next/link";
import { caseStudies, type CaseStudySlug } from "@/lib/case-studies";

export default function CaseStudyLink({
  slug,
  direction,
}: {
  slug: CaseStudySlug;
  direction: "previous" | "next";
}) {
  const study = caseStudies.find((item) => item.slug === slug)!;

  return (
    <Link href={`/case-studies/${slug}/`} style={{ color: "black" }}>
      {direction === "previous" ? `← ${study.label}` : `${study.label} →`}
    </Link>
  );
}

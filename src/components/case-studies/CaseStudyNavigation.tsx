"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { caseStudies, type CaseStudySlug } from "@/lib/case-studies";

export default function CaseStudyNavigation({ slug }: { slug: CaseStudySlug }) {
  const rail = useRef<HTMLElement>(null);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => setCanScrollRight(element.scrollWidth - element.clientWidth - element.scrollLeft > 4);
    const active = element.querySelector<HTMLElement>('[aria-current="page"]');
    if (active && window.innerWidth < 768) {
      element.scrollLeft += active.getBoundingClientRect().left - element.getBoundingClientRect().left - 24;
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [slug]);

  return (
    <div className="case-study-navigation">
      <nav ref={rail} className="case-switch case-study-tabs" aria-label="Case studies">
        {caseStudies.map(study => (
          <Link key={study.slug} href={`/case-studies/${study.slug}/`} aria-current={slug === study.slug ? "page" : undefined}>
            {study.label}
          </Link>
        ))}
      </nav>
      {canScrollRight && <button className="case-study-next" aria-label="Scroll to more case studies" onClick={() => {
        const element = rail.current;
        element?.scrollBy({ left: element.clientWidth * 0.75, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></button>}
    </div>
  );
}

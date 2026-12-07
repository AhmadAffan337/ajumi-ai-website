import { describe, expect, it } from "vitest";
import { industries } from "@/lib/industries";
import { industryContent } from "@/lib/industry-content";

describe("industry page content", () => {
  it("has content for every industry and no orphans", () => {
    expect(Object.keys(industryContent).sort()).toEqual(industries.map((i) => i.slug).sort());
  });

  it.each(industries.map((i) => [i.slug, i] as const))("%s is complete", (slug, industry) => {
    const c = industryContent[slug];
    expect(c.painPoints.length).toBeGreaterThanOrEqual(3);
    for (const p of c.painPoints) {
      expect(p.fix.length).toBeGreaterThan(0);
      expect(p.short.length).toBeGreaterThan(0);
      expect(p.tech.length).toBeGreaterThan(0);
    }
    expect(c.growthPlan.leads && c.growthPlan.marketing && c.growthPlan.automation).toBeTruthy();
    expect(industry.pain).toBeTruthy();
    expect(c.beforeAfter.length).toBeGreaterThanOrEqual(3);
    expect(c.firstNinetyDays).toHaveLength(3);
    expect(c.faqs.length).toBeGreaterThanOrEqual(3);
    expect(c.stakes.headline && c.stakes.body && c.cta.text).toBeTruthy();
    for (const s of industry.solutions) expect(s.points.length).toBeGreaterThan(0);
  });
});

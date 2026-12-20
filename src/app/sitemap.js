import { caseStudies } from "./data/caseStudies";
import { SITE_URL } from "./data/site";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({ url: `${SITE_URL}/case-studies/${c.id}`, lastModified: now, changeFrequency: "yearly", priority: 0.7 })),
  ];
}

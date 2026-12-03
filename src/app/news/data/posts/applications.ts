import type { BlogData } from "../../components/BlogPost";
import { APPLICATIONS, type Application, type Block } from "@/app/applications/data";
import { APP_PHOTOS } from "@/app/applications/visuals";

// The five application guides, published under /news. Their copy still lives
// in src/app/applications/data.ts (one source for the /applications overview
// and these posts); this file only turns each guide into a news post.
// The old /applications/<slug> URLs redirect here (next.config.ts).

/** News URL slug for an application guide. */
export const guideSlug = (appSlug: string) => `${appSlug}-guide`;

// First published as /applications pages on 21 September 2026.
const DATES: Record<string, string> = {
  "hydrogen-refuelling": "September 21, 2026",
  "wellhead-pressure-control": "September 22, 2026",
  "research-and-testing": "September 23, 2026",
  "chemical-processing": "September 24, 2026",
  "power-generation": "September 25, 2026",
};

const link = (l: { label: string; href: string }) => `[${l.label}](${l.href})`;

function blockBody(b: Block): string {
  switch (b.type) {
    case "prose":
      return b.paragraphs.join("\n\n");
    case "bullets":
      return [...(b.paragraphs ?? []), ...b.items.map((i) => `• ${i}`)].join("\n\n");
    case "table":
      return [
        ...(b.paragraphs ?? []),
        b.rows.map(([name, use]) => `• ${name} — ${use}`).join("\n"),
        ...(b.footnote ? [b.footnote] : []),
      ].join("\n\n");
    case "links":
      return b.links.map(link).join(" · ");
  }
}

function toPost(app: Application): BlogData {
  const sections: BlogData["sections"] = [{ heading: null, body: app.intro.join("\n\n") }];
  for (const b of app.blocks) {
    const body = blockBody(b);
    const heading = b.type === "links" ? undefined : b.heading;
    // Link rows and unheaded blocks join the section above them.
    if (!heading && sections.length) {
      sections[sections.length - 1].body += `\n\n${body}`;
    } else {
      sections.push({ heading: heading ?? null, body });
    }
  }
  return {
    slug: guideSlug(app.slug),
    title: `${app.h1}: Application Guide`,
    seoTitle: app.title,
    metaDescription: app.description,
    date: DATES[app.slug] ?? "September 21, 2026",
    category: "Applications",
    heroImage: APP_PHOTOS[app.slug]?.src ?? "",
    excerpt: app.description,
    tags: [app.h1, "Applications", "High Pressure", "HIFLUX"],
    sections,
    cta: { heading: app.closing.heading, body: app.closing.body, email: "sales@hiflux.uk.com", phone: "+44 7369 243459" },
  };
}

export const applicationGuides: BlogData[] = APPLICATIONS.map(toPost);

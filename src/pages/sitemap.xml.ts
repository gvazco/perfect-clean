import { getPlans } from "../lib/plans";

export async function GET() {
  const site = "https://perfect-clean.gbvazco.net";
  const plans = await getPlans();

  const pages = [
    { path: "/", priority: "1.0" },
    { path: "/planes/", priority: "0.9" },
    ...plans.map((plan) => ({
      path: `/planes/${plan.id}/`,
      priority: "0.8",
    })),
    { path: "/#servicios", priority: "0.7" },
    { path: "/#portafolio", priority: "0.7" },
    { path: "/#acerca-de", priority: "0.7" },
    { path: "/#planes", priority: "0.7" },
    { path: "/#proceso", priority: "0.7" },
    { path: "/#contacto", priority: "0.7" },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ path, priority }) => `  <url>
    <loc>${site}${path}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

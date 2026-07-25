import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { zipcode, city } = req.body || {};
  const coveredAreas = [
    { area: "Metro Downtown", zipPrefixes: ["10", "90", "94", "30", "60"] },
    { area: "Coastal Districts", zipPrefixes: ["902", "941", "904", "921", "331"] },
    { area: "Tech Corridors", zipPrefixes: ["940", "950", "980", "787", "021"] },
    { area: "Suburban Estates", zipPrefixes: ["913", "945", "926", "750", "600"] },
    { area: "Regional Events (200+ guests)", zipPrefixes: ["all"] },
  ];

  const input = (zipcode || city || "").toString().trim().toLowerCase();
  let isCovered = false;
  let matchedArea = "Regional Events";

  if (!input) {
    return res.status(400).json({ error: "Please provide a ZIP code or City name." });
  }

  if (input.length >= 2) {
    for (const area of coveredAreas) {
      if (area.zipPrefixes.some((prefix) => prefix === "all" || input.startsWith(prefix))) {
        isCovered = true;
        matchedArea = area.area;
        break;
      }
    }
  } else {
    isCovered = true;
  }

  res.status(200).json({
    covered: isCovered,
    serviceArea: matchedArea,
    message: isCovered
      ? `Great news! We service ${matchedArea}. Priority booking slot available.`
      : "We cater regional events (200+ guests) in your area! Contact our team for custom transport arrangements.",
  });
}

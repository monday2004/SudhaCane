import type { VercelRequest, VercelResponse } from "@vercel/node";

function calculateEstimatedPrice(guests: number, eventType: string, fleet: string): number {
  let baseRatePerGuest = 5.5;
  if (guests < 50) baseRatePerGuest = 7.5;
  else if (guests > 300) baseRatePerGuest = 4.5;

  let vehicleFee = 150;
  if (fleet === "The Grand Kiosk") vehicleFee = 350;
  else if (fleet === "Vitality Cart") vehicleFee = 200;
  else if (fleet === "Sprint Peddler") vehicleFee = 180;

  return Math.round(guests * baseRatePerGuest + vehicleFee);
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { name, phone, date, location, eventType, guestCount, notes, selectedBlends, fleetPreference } =
    req.body || {};

  if (!name || !phone || !date) {
    return res.status(400).json({ error: "Name, phone/WhatsApp, and event date are required." });
  }

  const bookingId = "GE-" + Math.floor(100000 + Math.random() * 900000);
  const estimatedCost = calculateEstimatedPrice(Number(guestCount) || 100, eventType, fleetPreference);

  res.status(200).json({
    success: true,
    bookingId,
    estimatedCost,
    status: "Prequalified & Date Reserved",
    details: {
      name,
      phone,
      date,
      location: location || "TBD",
      eventType: eventType || "Celebration",
      guestCount: guestCount || 100,
      notes: notes || "No additional notes",
      selectedBlends: selectedBlends || ["Classic Pure Cane", "Citrus Cane Twist"],
      fleetPreference: fleetPreference || "Recommended based on guest count",
    },
    message: `Thank you, ${name}! Your event date (${date}) has been temporarily held. Our event manager will reach out via WhatsApp (${phone}) within 2 hours.`,
  });

  // NOTE: This currently just returns a confirmation — it does not persist anywhere.
  // Before going live, wire this to an email (e.g. Resend/SendGrid) or a database
  // (e.g. Supabase) so real bookings actually reach you.
}

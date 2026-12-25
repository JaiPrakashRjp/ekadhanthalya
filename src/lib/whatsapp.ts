import { clinic, doctors, needs, type DoctorId, type NeedId } from "@/content/site";

export type BookingRequest = {
  need?: NeedId;
  doctor?: DoctorId | "either";
  when?: string;
  name?: string;
  note?: string;
  source?: string; // e.g. "home page", "root canal section"
};

/** Builds the prefilled WhatsApp message. Never sent anywhere but wa.me. */
export function bookingMessage(r: BookingRequest) {
  const need = needs.find((n) => n.id === r.need);
  const doc = r.doctor && r.doctor !== "either" ? doctors[r.doctor].name : null;
  const parts = [
    `Hello ${clinic.name}, ${need ? need.message.charAt(0).toLowerCase() + need.message.slice(1) : "I would like to book an appointment"}${doc ? ` and would like to see ${doc}` : ""}.`,
  ];
  if (r.when) parts.push(`Preferred time: ${r.when}.`);
  if (r.name) parts.push(`Name: ${r.name}.`);
  if (r.note) parts.push(`Note: ${r.note}`);
  if (r.source) parts.push(`(Sent from the website, ${r.source})`);
  return parts.join(" ");
}

export const waHref = (text?: string) =>
  `https://wa.me/${clinic.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const telHref = `tel:${clinic.phoneE164}`;

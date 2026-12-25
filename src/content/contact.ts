// Copy for /contact/. Facts (names, numbers, contacts) come from ./site.ts. Owned by the contact page.
import { clinic, doctors } from "./site";

export const contactPage = {
  meta: {
    title: "Book an Appointment",
    description: `Book at ${clinic.fullName} in ${clinic.city} (${clinic.cityAlt}) on WhatsApp or by phone. Your message is written for you; the front desk confirms the time.`,
  },
  header: {
    plate: "Contact & booking",
    title: "Book an appointment",
    lead: "Pick what you need below. WhatsApp opens with your message already written, and the front desk replies to confirm.",
  },
  book: {
    title: "Book on WhatsApp",
    fig: "Booking, three steps",
    figNote: "Nothing is sent until you press send",
    source: "contact page",
    directTitle: "Or reach us directly",
    directBody: "Prefer to write your own message, or to talk to someone? Use one of these.",
    whatsapp: { label: "WhatsApp", note: "Write to the front desk" },
    call: { label: "Call", note: "Talk to the front desk" },
    directions: { label: "Directions", note: "Opens Google Maps" },
    waSource: "contact page, direct WhatsApp",
  },
  visit: {
    plate: "Visit the clinic",
    title: `Find us in ${clinic.city}.`,
    addressLabel: "Address",
    // TODO(client): street address and a landmark. Shown generically until clinic.address is set in site.ts.
    addressFallback: `${clinic.city} (${clinic.cityAlt}), ${clinic.region}`,
    hoursLabel: "Timings",
    // TODO(client): opening hours. Shown generically until clinic.hours is set in site.ts.
    hoursFallback: "Call or WhatsApp for today's timings.",
    phoneLabel: "Phone and WhatsApp",
    directions: "Get directions",
    photoCaption: "Entrance: look for this sign",
  },
  bring: {
    plate: "Before you come",
    title: "What to bring to your first visit.",
    body: "Nothing is required. These help the doctor understand you faster.",
    items: [
      { title: "An ID card", body: "Any ID with your name on it." },
      { title: "A list of the medicines you take", body: "Some medicines, such as blood thinners, matter for dental treatment. A photo of the strips is enough." },
      { title: "Old X-rays or dental reports", body: "If you have them. They show the doctor what was done before." },
    ],
  },
  faq: {
    plate: "Questions",
    title: "Booking, plainly.",
    items: [
      {
        q: "How does booking on WhatsApp work?",
        a: "Choose what you need, the doctor and a time that suits you, then add your name. WhatsApp opens with the message already written. You press send, and the front desk replies to confirm the time.",
        call: false,
      },
      {
        q: "I do not use WhatsApp. What do I do?",
        a: "Call the clinic. The front desk books your appointment on the phone.",
        call: true,
      },
      {
        q: "Can I choose my doctor?",
        a: `Yes. ${doctors.aditya.name} is the root canal specialist: tooth pain, root canals, broken teeth. ${doctors.kavitha.name} rebuilds and replaces teeth: crowns, bridges, implants, veneers and dentures. If you are not sure, choose "Either doctor" and the front desk will guide you.`,
        call: false,
      },
      {
        q: "What if I am in pain right now?",
        a: "Call first. Tell us where it hurts and since when, so the clinic can fit you in as early as it can.",
        call: true,
      },
      {
        q: "Do I need to bring anything?",
        a: "Only what you have: an ID card, a list of the medicines you take, and any old X-rays or dental reports.",
        call: false,
      },
    ],
    callLabel: "Call",
  },
  close: {
    title: "In pain right now? Call first.",
    body: "Tell us where it hurts and since when.",
    call: "Call",
    whatsapp: `WhatsApp ${doctors.aditya.short}`,
    source: "contact page, in pain now",
  },
};

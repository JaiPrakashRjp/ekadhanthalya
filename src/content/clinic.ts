// Copy for /clinic/. Facts (names, numbers, contacts, photos, reviews) come from ./site.ts. Owned by the clinic page.
// Every caption below describes only what its photo shows. No equipment, sterilisation machines or protocols are
// named: none were given. Review excerpts are checked against the verbatim reviews in site.ts at build time.
// TODO(client): confirm the clinic spelling "Ekadanttalaya" (signage) against "Ekadantatalaya" (bio).
// TODO(client): the logo explanation follows the traced mark; confirm the reading of each element with the clinic.
// TODO(client): the address is not known yet; the page links to Google Maps search until it is.
import { clinic, doctors } from "./site";

export type PhotoKey = "entrance" | "receptionDesk" | "reception" | "consultation" | "operatory" | "chair";

export const clinicPage = {
  meta: {
    title: `The Clinic in ${clinic.city} (${clinic.cityAlt})`,
    description: `Inside ${clinic.fullName}, ${clinic.city}: what the name means, and a walk from the entrance to the treatment rooms in six real photographs.`,
  },
  header: {
    plate: "The clinic",
    title: `Our clinic in ${clinic.city}`,
    lead: `${clinic.fullName} is in ${clinic.city} (${clinic.cityAlt}), run by ${doctors.aditya.name} and ${doctors.kavitha.name}. There is a calm reception with seating, a separate room to talk with the doctor, and private rooms for treatment.`,
  },
  mark: {
    figCaption: "The Ekadanttalaya mark",
    figNote: "Traced from the clinic sign",
    label: "The Ekadanttalaya logo: a tooth outline with a dot above its crown and a trunk spiralling inside it",
    callouts: [
      { n: "1", title: "Bindu", note: "A dot above the crown", body: "A single dot set above the crown of the tooth." },
      { n: "2", title: "Tooth", note: "A tooth, in outline", body: "The outline of a tooth, the work done in this clinic." },
      { n: "3", title: "Trunk", note: "Ekadanta, curling inside", body: "Ganesha's trunk, drawn as a spiral inside the tooth." },
    ],
  },
  name: {
    title: "Why the clinic is called Ekadanttalaya",
    word: clinic.name,
    parts: [
      { term: "eka", gloss: "one" },
      { term: "danta", gloss: "tooth, or tusk" },
      { term: "alaya", gloss: "abode, home" },
    ],
    meaning: `${clinic.meaning}.`,
    body: [
      "Ekadanta, the one with a single tusk, is a name of Ganesha. He is remembered as the remover of obstacles.",
      "For a dental clinic the name fits. In Sanskrit, danta means tooth. The work here is to remove what stands between you and a healthy smile: the pain, the infection, the broken or missing tooth.",
    ],
  },
  walk: {
    legend: "In the order of a visit",
    title: "A walk through the clinic",
    intro: "Six photographs, in the order you would see the rooms on your first visit.",
    stops: [
      {
        photo: "entrance" as PhotoKey,
        caption: "Entrance",
        title: "At the door",
        body: "The clinic sign carries both doctors' names. Below it, bamboo in stone planters; beside it, a green wall.",
      },
      {
        photo: "receptionDesk" as PhotoKey,
        caption: "Front desk",
        title: "The front desk",
        body: "A curved cream desk with a tooth emblem, under the backlit Ekadanttalaya sign. This is where you are welcomed in.",
      },
      {
        photo: "reception" as PhotoKey,
        caption: "Reception",
        title: "Waiting",
        body: "A cream sofa, a vase of flowers, and framed posters on the wall about caring for your teeth.",
      },
      {
        photo: "consultation" as PhotoKey,
        caption: "Consultation room",
        title: "Talking it through",
        body: "A desk with chairs to sit and talk with the doctor, in front of a blush fluted wall with a backlit tooth and one line:",
        line: clinic.tagline,
      },
      {
        photo: "operatory" as PhotoKey,
        caption: "Treatment room",
        title: "A private treatment room",
        body: "A dental chair, cream cabinets with brass handles, and a wash basin.",
      },
      {
        photo: "chair" as PhotoKey,
        caption: "Treatment chair",
        title: "Behind reeded glass",
        body: "Another treatment chair, set beside reeded glass partitions in bronze frames.",
      },
    ],
  },
  noticed: {
    legend: "From the five Google reviews",
    title: "What patients noticed",
    intro: "Patients wrote about the clinic itself, not only the treatment. Their words, unchanged:",
    // Each phrase must appear word for word in the review of that name in site.ts (checked in the view).
    excerpts: [
      { name: "Dheeraj Nippanikar", phrase: "the clinic is clean, welcoming and well maintained" },
      { name: "Aishwarya Joshi", phrase: "A corporate level Clinic in Kalaburagi" },
      { name: "Pooja Rai", phrase: "The clinic also looks very clean and ambient." },
      { name: "Srikant Verma", phrase: "A very hygienic and healthy practitioner." },
      { name: "Dheeraj Nippanikar", phrase: "explain everything patiently" },
    ],
    more: "Read all five reviews",
  },
  review: {
    title: "Visited us?",
    body: "If you have been treated at Ekadanttalaya, a short Google review helps other people in Kalaburagi find the clinic.",
    cta: "Write a Google review",
  },
  close: {
    title: "Come and see it for yourself.",
    body: "Tell us what you need on WhatsApp. We will reply to confirm a time that suits you.",
    book: "Book a visit",
    pain: "My tooth hurts",
    directions: "Find us on Google Maps",
  },
};

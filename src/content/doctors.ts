// Copy for /doctors/. Facts (names, numbers, contacts) come from ./site.ts. Owned by the doctors page.
// Every sentence here is written from .bunshin/harvest/facts.md and site.ts. No quotes from the doctors,
// no languages spoken, no memberships: none were given.
// TODO(client): confirm the spelling "Kavitha Parik" (signage) against "Kavitha G" (bio and certificate).
// TODO(client): confirm the clinic spelling "Ekadanttalaya" (signage) against "Ekadantatalaya" (bio).
import { clinic, doctors } from "./site";

const A = doctors.aditya;
const K = doctors.kavitha;

export const doctorsPage = {
  meta: {
    title: `${A.name} and ${K.name}, Dental Specialists in ${clinic.city} (${clinic.cityAlt})`,
    description: `Meet the MDS ${A.specialty} and MDS ${K.specialty} behind ${clinic.fullName}, ${clinic.city}: their training, focus areas and how they treat one tooth together.`,
  },
  header: {
    plate: "Doctors",
    title: "Meet your two specialists.",
    lead: `${A.name} is an ${A.specialty}: he saves teeth with root canal treatment. ${K.name} is a ${K.specialty}: she rebuilds and replaces teeth with crowns, implants, veneers and dentures. They are husband and wife, both trained at Clove Dental, Bengaluru, and now treat patients in ${clinic.city} (${clinic.cityAlt}).`,
  },
  index: {
    label: "Who works where on the tooth",
    rows: {
      aditya: { where: "Inside the tooth", what: "Pain, infection, root canals" },
      kavitha: { where: "What you see and bite with", what: "Crowns, implants, veneers, dentures" },
    },
  },
  profile: {
    recordTitle: "Training record",
    focusTitle: "What he treats",
    focusTitleHer: "What she treats",
    courseLabel: "Advanced course",
    clinicalLabels: ["Training", "Practice"],
    nowLabel: "Now",
    totalLabel: "In total",
    totalSuffix: "of clinical experience",
  },
  aditya: {
    portraitCaption: A.specialty,
    courseCaption: "Course certificate",
    bio: [
      `${A.short} is the founder of ${clinic.name}. He is a specialist in root canal treatment: when infection reaches the nerve inside a tooth, he cleans it out and seals the tooth, so you can keep it instead of losing it.`,
      "Before opening the clinic in Kalaburagi, he spent more than four years as Resident and Consultant Endodontist at Clove Dental in Bengaluru. He also treats old root canals that hurt again, broken or injured teeth, and cavities with tooth-coloured fillings.",
      "His aim is simple: treatment that is designed to be painless and stress-free, and that keeps your natural tooth wherever possible.",
    ],
    citation: {
      label: "Recognition",
      recipient: `Recognition for ${A.name}, ${A.specialty}`,
    },
    courseWith: "With",
    book: `Book with ${A.short}`,
    bookAlt: "Ask about a root canal",
  },
  kavitha: {
    portraitCaption: K.specialty,
    courseCaption: "Course certificate",
    bio: [
      `${K.short} is the co-founder of ${clinic.name}. She is a specialist in prosthodontics: the part of dentistry that rebuilds damaged teeth and replaces missing ones, so you can eat, speak and smile with comfort again.`,
      "She makes crowns and bridges, dental implants, porcelain veneers and complete or partial dentures, and plans full-mouth treatment when many teeth need work. Her special interest is restorative and aesthetic dentistry.",
      "She trained at Clove Dental in Bengaluru, and she works with care for precision, comfort and small details.",
    ],
    courseWith: "With",
    book: `Book with ${K.short}`,
    bookAlt: "Ask about an implant",
  },
  together: {
    plate: "One tooth, two specialists",
    title: "How they plan a case together.",
    intro: "Many painful teeth need both doctors, in a fixed order. First the tooth is saved from inside, then it is protected from outside. Both steps happen here, in the same clinic.",
    figCaption: "Molar after treatment",
    steps: [
      { who: "aditya" as const, title: "Find the cause", body: `${A.short} examines the tooth that hurts and explains what is wrong, and what each option involves, before anything starts.` },
      { who: "aditya" as const, title: "Save the tooth", body: `${A.short} removes the infected nerve, cleans each canal and seals it. Root canals are designed to be painless and are often finished in a single visit.` },
      { who: "kavitha" as const, title: "Plan the crown", body: `A tooth that has had a root canal is weaker and can crack. ${K.short} checks it and plans a crown to protect it.` },
      { who: "kavitha" as const, title: "Fit the crown", body: `${K.short} fits a crown shaped to your bite and coloured to look like your own teeth. The tooth is yours, and it is protected.` },
    ],
    callouts: [
      { title: "1 · Enamel", note: "Hard outer shell" },
      { title: "2 · Pulp", note: "Where pain starts" },
      { title: "3 · Canals sealed", note: `By ${A.short}` },
      { title: "4 · New crown", note: `By ${K.short}` },
    ] as [{ title: string; note: string }, { title: string; note: string }, { title: string; note: string }, { title: string; note: string }],
  },
  close: {
    title: "Which doctor do you need?",
    pain: { hint: "Pain, swelling, a broken tooth, an old root canal", label: "My tooth hurts", to: A.short },
    rebuild: { hint: "A crown, an implant, veneers or dentures", label: "Fix, replace or perfect my teeth", to: K.short },
    unsure: "Not sure? Just ask us",
  },
};

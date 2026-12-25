// The one source of practical facts for the whole site: contacts, hours, doctors, treatments, reviews.
// Pages import from here; no page repeats a fact. Values marked TODO are not known yet
// (see .bunshin/harvest/missing.md); scripts/launch-guard.mjs lists them at build time.

export type DoctorId = "aditya" | "kavitha";

export const clinic = {
  name: "Ekadanttalaya",
  fullName: "Ekadanttalaya Dental Clinic",
  meaning: "Abode of Ekadanta",
  tagline: "A beautiful smile starts here.",
  city: "Kalaburagi",
  cityAlt: "Gulbarga",
  region: "Karnataka",
  // The one number used for both calls and WhatsApp (confirmed by the client, 2026-12-25)
  phoneDisplay: "+91 63628 71900",
  phoneE164: "+916362871900",
  whatsapp: "916362871900", // digits only, country code, no +
  // TODO(client): street address and a landmark
  address: null as null | { lines: string[]; landmark?: string },
  // TODO(client): exact Google Business Profile link
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ekadanttalaya+Dental+Clinic+Kalaburagi",
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=Ekadanttalaya+Dental+Clinic+Kalaburagi",
  // TODO(client): opening hours. null until confirmed: the site then says "call or WhatsApp for timings".
  hours: null as null | { days: string; time: string }[],
  email: null as null | string, // TODO(client)
  siteUrl: "https://ekadanttalaya.in", // TODO(client): the live domain
};

export const isPlaceholderPhone = false;

export type Doctor = {
  id: DoctorId;
  name: string;
  short: string;
  degrees: string;
  specialty: "Endodontist" | "Prosthodontist";
  specialtyPlain: string;
  role: string;
  kdc: string;
  experience: string;
  photo: string;
  photoAlt: string;
  education: { degree: string; field?: string; school: string }[];
  clinical: string[];
  focus: string[];
  course: { title: string; by: string; photo: string; photoAlt: string; detail?: string };
  award?: { title: string; event: string; date: string };
};

export const doctors: Record<DoctorId, Doctor> = {
  aditya: {
    id: "aditya",
    name: "Dr. Aditya Parik",
    short: "Dr. Aditya",
    degrees: "BDS, MDS",
    specialty: "Endodontist",
    specialtyPlain: "Root canal specialist",
    role: "Founder & Clinical Director",
    kdc: "42237 A",
    experience: "7+ years",
    photo: "/photos/dr-aditya.webp",
    photoAlt: "Dr. Aditya Parik in a white coat in the clinic",
    education: [
      { degree: "BDS", school: "College of Dental Sciences, Davangere" },
      { degree: "MDS", field: "Conservative Dentistry & Endodontics", school: "SDM College of Dental Sciences & Hospital, Dharwad" },
    ],
    clinical: [
      "3 years of specialist endodontic training",
      "4+ years as Resident and Consultant Endodontist, Clove Dental, Bengaluru",
    ],
    focus: [
      "Painless root canal treatment",
      "Single-visit root canals",
      "Endodontic re-treatment",
      "Conservative restorations",
      "Dental trauma",
    ],
    course: {
      title: "Rubber Dam & Direct Composite Hands-on Course",
      by: "Dr. Vishal Gupta",
      detail: "Acharya Foundation, Chennai, October 2025",
      photo: "/photos/cert-aditya.webp",
      photoAlt: "Dr. Aditya Parik receiving his course certificate from Dr. Vishal Gupta",
    },
    award: { title: "Best Performing Endodontist", event: "Clove Dental Conclave", date: "April 2024" },
  },
  kavitha: {
    id: "kavitha",
    name: "Dr. Kavitha Parik",
    short: "Dr. Kavitha",
    degrees: "BDS, MDS",
    specialty: "Prosthodontist",
    specialtyPlain: "Crown, implant and denture specialist",
    role: "Co-Founder & Clinical Director",
    kdc: "31ET054",
    experience: "4 years",
    photo: "/photos/dr-kavitha.webp",
    photoAlt: "Dr. Kavitha Parik in a white coat in the clinic",
    education: [
      { degree: "BDS", school: "SRM Dental College, Chennai" },
      { degree: "MDS", field: "Prosthodontics", school: "KLE Society's Institute of Dental Sciences, Bengaluru" },
    ],
    clinical: [
      "3 years of specialist MDS training in prosthodontics",
      "1 year as Resident Dentist, Clove Dental, Bengaluru",
    ],
    focus: [
      "Crowns & bridges",
      "Dental implants",
      "Porcelain veneers",
      "Complete & partial dentures",
      "Full-mouth rehabilitation",
    ],
    course: {
      title: "The Art & Science of Porcelain Veneers",
      by: "Dr. Manav Kalra",
      photo: "/photos/cert-kavitha.webp",
      photoAlt: "Dr. Kavitha Parik receiving her porcelain veneers course certificate from Dr. Manav Kalra",
    },
  },
};

// What a patient can ask for. Drives the booking picker, the two doors and the treatment pages.
export type NeedId =
  | "pain" | "rct" | "broken" | "crown" | "implant" | "veneers" | "dentures" | "checkup" | "unsure";

export const needs: { id: NeedId; label: string; doctor: DoctorId | "either"; message: string }[] = [
  { id: "pain", label: "I have tooth pain", doctor: "aditya", message: "I have tooth pain" },
  { id: "rct", label: "Root canal or re-treatment", doctor: "aditya", message: "I need a root canal or re-treatment" },
  { id: "broken", label: "Broken or injured tooth", doctor: "aditya", message: "I have a broken or injured tooth" },
  { id: "crown", label: "Crown or bridge", doctor: "kavitha", message: "I would like a crown or bridge" },
  { id: "implant", label: "Dental implant", doctor: "kavitha", message: "I would like to ask about a dental implant" },
  { id: "veneers", label: "Veneers or a smile makeover", doctor: "kavitha", message: "I would like to ask about veneers" },
  { id: "dentures", label: "Dentures", doctor: "kavitha", message: "I would like to ask about dentures" },
  { id: "checkup", label: "Check-up", doctor: "either", message: "I would like a check-up" },
  { id: "unsure", label: "Not sure, I just want to ask", doctor: "either", message: "I have a question" },
];

export type TreatmentId =
  | "root-canal" | "re-treatment" | "restorations" | "trauma"
  | "crowns-bridges" | "implants" | "veneers" | "dentures" | "full-mouth";

export const treatments: {
  id: TreatmentId;
  name: string;
  family: "save" | "rebuild";
  doctor: DoctorId;
  need: NeedId;
  problem: string; // in the patient's words
}[] = [
  { id: "root-canal", name: "Root canal treatment", family: "save", doctor: "aditya", need: "rct", problem: "Pain that wakes you up, swelling, or a tooth that hurts on biting." },
  { id: "re-treatment", name: "Root canal re-treatment", family: "save", doctor: "aditya", need: "rct", problem: "An old root canal that hurts again or has become infected." },
  { id: "restorations", name: "Tooth-coloured fillings", family: "save", doctor: "aditya", need: "checkup", problem: "A cavity, a chipped edge or an old filling that needs replacing." },
  { id: "trauma", name: "Dental trauma", family: "save", doctor: "aditya", need: "broken", problem: "A tooth broken, cracked or knocked out in a fall or accident." },
  { id: "crowns-bridges", name: "Crowns & bridges", family: "rebuild", doctor: "kavitha", need: "crown", problem: "A weak or root-canal-treated tooth, or a gap from one missing tooth." },
  { id: "implants", name: "Dental implants", family: "rebuild", doctor: "kavitha", need: "implant", problem: "A missing tooth you want replaced with something fixed, not removable." },
  { id: "veneers", name: "Porcelain veneers", family: "rebuild", doctor: "kavitha", need: "veneers", problem: "Front teeth that are stained, chipped, uneven or gapped." },
  { id: "dentures", name: "Complete & partial dentures", family: "rebuild", doctor: "kavitha", need: "dentures", problem: "Several or all teeth missing, and difficulty eating or speaking." },
  { id: "full-mouth", name: "Full-mouth rehabilitation", family: "rebuild", doctor: "kavitha", need: "crown", problem: "Many worn, broken or missing teeth that need one planned approach." },
];

// The five Google reviews, verbatim from the screenshots the clinic sent (2026-12-25).
// Only obvious typos fixed ("ad" → "and"). Never add to this list without a real review.
export const reviews: { name: string; meta: string; when: string; tag: string; text: string }[] = [
  {
    name: "Shalini Muralidaran",
    meta: "Local Guide",
    when: "December 2026",
    tag: "Root canal + crown",
    text: "Had a wonderful experience at this dental clinic! A special mention to Dr. Aditya for performing my Root Canal Treatment (RCT) so effortlessly and painlessly. I was genuinely impressed by how comfortable the entire procedure was. My heartfelt thanks to Dr. Kavitha for the beautiful, aesthetic crown work. The result was excellent, with great attention to detail and precision. Both doctors were extremely professional, patient and reassuring throughout the process. Highly recommend this clinic to anyone looking for quality dental care and a pleasant treatment experience!",
  },
  {
    name: "Pooja Rai",
    meta: "Google review",
    when: "December 2026",
    tag: "Painless root canal",
    text: "I visited here with a tooth ache and now leaving pain free. The doctor here has done a great job with my root canal treatment. It was painless and I was very comfortable throughout the procedure. The clinic also looks very clean and ambient. Overall a very pleasant experience and I will definitely recommend anyone with Dental issues to visit Ekadanttalaya.",
  },
  {
    name: "Aishwarya Joshi",
    meta: "Local Guide",
    when: "December 2026",
    tag: "Family care",
    text: "I am extremely happy with the dental care and surgical procedures extended to my family here. A corporate level Clinic in Kalaburagi has solved many, many gaps and indecent hygiene issues. Dr Aditya and Dr Kavitha are truly experts.",
  },
  {
    name: "Srikant Verma",
    meta: "Google review",
    when: "December 2026",
    tag: "Root canal · hygiene",
    text: "One of the best doctor in Gulbarga, must visit for Rct and other dental issue. A very hygienic and healthy practitioner.",
  },
  {
    name: "Dheeraj Nippanikar",
    meta: "Google review",
    when: "December 2026",
    tag: "Explained patiently",
    text: "Had a wonderful experience here, the clinic is clean, welcoming and well maintained. Doctors are friendly professional and explain everything patiently highly recommended.",
  },
];

export const photos = {
  reception: { src: "/photos/reception.webp", w: 1280, h: 851, alt: "Reception with the backlit Ekadanttalaya sign, a cream desk and a sofa" },
  receptionDesk: { src: "/photos/reception-desk.webp", w: 1280, h: 851, alt: "The front desk beside the backlit clinic sign and a green wall" },
  entrance: { src: "/photos/entrance.webp", w: 851, h: 1280, alt: "The entrance: the clinic sign with both doctors' names above bamboo in stone planters, beside a green wall" },
  operatory: { src: "/photos/operatory.webp", w: 1280, h: 851, alt: "A private treatment room with a dental chair and cream cabinets" },
  consultation: { src: "/photos/consultation.webp", w: 1280, h: 851, alt: "The consultation room, with a backlit tooth on a blush fluted wall reading A beautiful smile starts here" },
  chair: { src: "/photos/chair.webp", w: 1280, h: 851, alt: "A dental chair beside reeded glass partitions with bronze frames" },
} as const;

// Copy for /treatments/. Facts (names, numbers, contacts) come from ./site.ts. Owned by the treatments page.
// Every explanation below is general, widely accepted dental knowledge in plain words. No prices, no counts,
// no equipment, no guarantees. "Painless" and "single visit" are never promises.
// TODO(client): fees are not known and are never shown; the page only says the cost is explained before treatment.
import type { TreatmentId } from "./site";

export type TreatmentCopy = {
  what: string;
  expect: string;
  book: string;
};

export const treatmentsPage = {
  meta: {
    title: "Dental Treatments in Kalaburagi (Gulbarga) by MDS Specialists",
    description: "Root canal, re-treatment, crowns and bridges, implants, veneers and dentures, explained simply by the specialists who do them.",
  },
  header: {
    plate: "Treatments",
    title: "Dental treatments in Kalaburagi",
    lead: "Two specialists, two kinds of care. Dr. Aditya saves the tooth you have. Dr. Kavitha rebuilds or replaces what is lost. Find what you are feeling below, in plain words, then book with the right doctor.",
  },
  index: {
    fig: "",
    caption: "Treatment index",
    jump: "Go to",
  },
  labels: {
    problem: "You notice",
    what: "What it is",
    expect: "What to expect",
    who: "Who does it",
  },
  families: {
    save: {
      kicker: "Save your tooth",
      title: "Save your tooth.",
      body: "When a tooth hurts, cracks or decays, the first aim is to keep it. These treatments work on the tooth itself, from the outside in or from the inside out.",
      fig: "",
    },
    rebuild: {
      kicker: "Rebuild your smile",
      title: "Rebuild your smile.",
      body: "When a tooth is weak, worn or missing, it can be covered, replaced or rebuilt so you can chew, speak and smile comfortably again.",
      fig: "",
    },
  },
  treatments: {
    "root-canal": {
      what: "The infected or inflamed nerve inside the tooth is removed. Each canal is cleaned, shaped and sealed, so the tooth stays in your mouth.",
      expect: "The area is numbed first, and the treatment is designed to be painless. It is often finished in a single visit. A badly infected tooth may need a second visit. A crown usually follows to protect the tooth.",
      book: "Book a root canal",
    },
    "re-treatment": {
      what: "The old filling inside the canals is taken out. The canals are cleaned again, any missed canal is found, and everything is sealed afresh.",
      expect: "It takes more care than a first root canal, so it may need more than one visit. Dr. Aditya checks the tooth and tells you honestly if it can be saved.",
      book: "Ask about re-treatment",
    },
    restorations: {
      what: "The decayed or broken part is removed and the tooth is rebuilt with a filling material that matches its colour.",
      expect: "Usually one short visit, with the tooth numbed if needed. Treating a small cavity early can keep it from reaching the nerve.",
      book: "Book a filling",
    },
    trauma: {
      what: "Care for a tooth hurt in a fall, a game or an accident. Depending on the injury, the tooth is repaired, held in place, or treated inside.",
      expect: "Come in as soon as you can. If a tooth is knocked out, hold it by the top, not the root, keep it in milk, and call us. Some injured teeth need check-ups over the following months.",
      book: "Book for an injured tooth",
    },
    "crowns-bridges": {
      what: "A crown is a cap that covers a weak or root-canal-treated tooth. A bridge fills the gap of a missing tooth by resting on the teeth beside it.",
      expect: "The tooth is shaped and measured at the first visit, and a temporary cap may be placed. The final crown or bridge is fitted at a later visit.",
      book: "Book a crown or bridge",
    },
    implants: {
      what: "A small post is placed in the jaw where the root used to be. Once the bone has healed around it, a crown is fixed on top. It does not come out.",
      expect: "It takes several visits over a few months, because the bone needs time to heal around the post. Dr. Kavitha first checks that the bone and gum are ready.",
      book: "Ask about an implant",
    },
    veneers: {
      what: "Thin porcelain shells bonded to the front of the teeth, to change their colour, shape or small gaps.",
      expect: "A planning visit to agree on the look you want, then a visit to prepare the teeth, and another to fit the veneers.",
      book: "Ask about veneers",
    },
    dentures: {
      what: "Removable teeth on a base that sits on the gums. A complete denture replaces all the teeth of a jaw; a partial denture fills the gaps between your own teeth.",
      expect: "Measurements and trial fittings over a few visits, so the bite and the look are right. New dentures take a little time to get used to, and small adjustments are normal.",
      book: "Ask about dentures",
    },
    "full-mouth": {
      what: "One complete plan for the whole mouth, joining crowns, bridges, implants or dentures so all the teeth bite and work together.",
      expect: "It starts with a full examination and a written plan, then happens in stages over several visits. Root canals, when needed, are done by Dr. Aditya before the rebuilding begins.",
      book: "Ask for a full-mouth plan",
    },
  } satisfies Record<TreatmentId, TreatmentCopy>,
  compare: {
    kicker: "Three options for one tooth",
    title: "Root canal, filling or extraction?",
    body: "These are the three answers to a decayed or painful tooth. Which one fits depends on how deep the damage goes. The doctor examines the tooth and explains the choice before anything starts.",
    cols: [
      { id: "filling", name: "Filling" },
      { id: "rct", name: "Root canal" },
      { id: "extraction", name: "Extraction" },
    ],
    rows: [
      {
        label: "When it is used",
        cells: [
          "The decay has not reached the nerve.",
          "Infection or inflammation has reached the nerve inside.",
          "The tooth is too broken or too weak to be saved.",
        ],
      },
      {
        label: "What happens to the tooth",
        cells: [
          "The decay is removed and the hole is filled.",
          "The nerve is removed, the canals are cleaned and sealed.",
          "The whole tooth is removed.",
        ],
      },
      {
        label: "What usually comes after",
        cells: [
          "Nothing more, with good brushing and check-ups.",
          "A crown, to protect the treated tooth.",
          "A bridge, an implant or a denture to fill the gap.",
        ],
      },
      {
        label: "Your own tooth",
        cells: ["Stays.", "Stays.", "Is lost."],
      },
    ],
    note: "Where a tooth can be saved, keeping it is usually the better choice for chewing and for the teeth around it.",
  },
  specialist: {
    kicker: "Training",
    title: "Why a specialist?",
    body: "Every dentist in India first earns a BDS degree. A specialist then studies three more years for an MDS degree in one branch of dentistry.",
    general: {
      label: "General dentistry · BDS",
      points: [
        "Treats a wide range of everyday dental problems.",
        "Often the first dentist a patient sees.",
      ],
    },
    mds: {
      label: "Specialist · MDS",
      points: [
        "Three extra years of training in one branch.",
        "Trained in depth for the harder cases in that branch.",
      ],
    },
    branchesTitle: "The two specialties at Ekadanttalaya",
    more: "Read the doctors' full profiles",
    branches: {
      aditya: "Endodontics: the inside of the tooth, the nerve and the root canals.",
      kavitha: "Prosthodontics: crowns, bridges, implants, veneers and dentures.",
    },
  },
  cost: {
    kicker: "Before you begin",
    title: "What affects the cost",
    body: "Every mouth is different, so we do not quote a fixed price before seeing you. After the examination, the doctor explains the treatment and its cost, and you decide before anything starts.",
    figTitle: "What changes the cost",
    factors: [
      { label: "Which tooth", body: "A front tooth and a back molar are different jobs." },
      { label: "Number of canals", body: "Front teeth usually have one canal; molars usually have three or more." },
      { label: "Crown material", body: "The material chosen for a crown changes its cost and its look." },
      { label: "Number of implants", body: "Replacing one tooth is different from replacing several." },
      { label: "Number of visits", body: "A severe infection or a full-mouth plan needs more time." },
    ],
  },
  faq: {
    kicker: "Questions",
    title: "Questions patients ask",
    items: [
      {
        q: "Is a root canal painful?",
        a: "The tooth is numbed before the treatment starts, and a root canal is designed to be painless. Most of the pain people fear is the infection itself, which the root canal treats. The tooth can feel tender for a few days afterwards.",
      },
      {
        q: "Is a root canal done in one visit or more?",
        a: "Often in a single visit. When the infection is severe, or there is a lot of swelling, it may need a second visit so the tooth can settle first. Dr. Aditya tells you which before starting.",
      },
      {
        q: "Why do I need a crown after a root canal?",
        a: "A tooth that has had a root canal has often lost a lot of its structure and can become brittle. A crown covers and protects it, so it does not crack when you chew.",
      },
      {
        q: "Can my tooth be saved instead of removed?",
        a: "Often, yes. If enough of the tooth is healthy and the roots are firm, a root canal and a crown can keep it. If it cannot be saved, we tell you honestly and explain how to replace it.",
      },
      {
        q: "Are dental implants permanent?",
        a: "An implant is fixed in the jaw and is not taken out like a denture. It is meant to last many years, but like natural teeth it needs good brushing and regular check-ups. The crown on top may need replacing over time.",
      },
    ],
  },
  close: {
    title: "Which one sounds like you?",
    pain: { label: "My tooth hurts", to: "Dr. Aditya" },
    rebuild: { label: "Fix, replace or perfect my teeth", to: "Dr. Kavitha" },
    unsure: "Not sure? Just ask us",
  },
};

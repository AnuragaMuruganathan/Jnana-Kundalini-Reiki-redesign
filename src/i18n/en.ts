import type { ImgKey } from "@/lib/site";

const en = {
  meta: {
    title: "Jnana Kundalini Reiki | Reiki healing & attunement in Ubud, Bali",
    description:
      "Reiki healing, chakra balancing and Jnana Kundalini Reiki attunement with Reiki Master Wayan Meja in Ubud, Bali. In person or online.",
  },
  nav: {
    home: "Home",
    healing: "Healing",
    reiki: "The Reiki",
    about: "About",
    journal: "Journal",
    retreats: "Retreats",
    faqs: "FAQs",
    book: "Book on WhatsApp",
    menu: "Menu",
    close: "Close",
    language: "日本語",
    mainLabel: "Main",
    skip: "Skip to content",
  },
  hero: {
    headline: "Life is Love, Love is Life.",
    sub: "Reiki healing and attunement with Reiki Master Wayan Meja in Ubud, Bali. In person or online.",
    cta: "Healing sessions",
    secondary: "Message on WhatsApp",
    barLeft: "Jl. Jero Gadung No.96, Ubud",
    barRight: "In person in Ubud · online worldwide",
    photoAlts: [
      "Reiki Master Wayan Meja in prayer beside a statue of Shiva in Ubud",
      "Students bathing in the holy springs of a Balinese water temple",
      "A healing circle seated around a marigold mandala",
      "Wayan Meja giving a private Reiki healing",
    ],
  },
  intro: {
    heading: "An evolved Reiki, born in Ubud",
    kanji: "霊気",
    note: "Rei-ki: the universal energy of love that flows within every consciousness.",
    names: "The same life energy is called ki (気) in Japan, qi in China and prana in Sanskrit.",
    points: [
      { title: "Reiki and Kundalini", body: "Two energies working together in initiation and healing." },
      { title: "Heal yourself", body: "Self-healing powers grow, along with your abilities." },
      { title: "Heal all life", body: "Share the energy with people, animals and plants." },
    ],
  },
  pillars: {
    heading: "Simple, strong, balanced",
    featureAlt: "Wayan Meja giving an attunement to a seated student",
    rows: [
      {
        title: "A blend of Reiki styles",
        body: "Usui, Karuna and Tummo Reiki meet the energy of Kundalini.",
        img: "groupHealing" as ImgKey,
        alt: "Students resting during a group healing",
      },
      {
        title: "Simpler mantras and symbols",
        body: "Fewer, easier symbols. Quick to learn, easy to use on yourself and others.",
        img: "healingSeated" as ImgKey,
        alt: "Wayan Meja giving a seated Reiki healing",
      },
      {
        title: "Body, mind and spirit in balance",
        body: "With the chakras aligned and Kundalini awake, peace is found within.",
        img: "gardenMeditation" as ImgKey,
        alt: "Wayan Meja meditating in a tropical garden",
      },
      {
        title: "The chakras stay open",
        body: "After attunement they do not close again. Cleansing continues on its own.",
        img: "waterTemple" as ImgKey,
        alt: "Purification under the fountains of a water temple",
      },
    ],
  },
  sessions: {
    title: "Healing sessions",
    note: "By appointment with Reiki Master Wayan Meja",
    groups: [
      {
        name: "Attunement",
        items: [
          {
            name: "Initiation & Attunement",
            desc: "Opens the chakras and awakens Kundalini. No experience needed.",
            meta: "2–3 days",
          },
        ],
      },
      {
        name: "Healing",
        items: [
          {
            name: "Chakra Balancing",
            desc: "The seven main chakras cleansed and brought into harmony.",
            meta: "In person",
          },
          {
            name: "Distance healing",
            desc: "A remote session online, wherever you are.",
            meta: "Online",
          },
        ],
      },
      {
        name: "Retreats",
        items: [
          {
            name: "Retreats in Ubud",
            desc: "Dates coming soon. Message to register your interest.",
            meta: "Soon",
          },
        ],
      },
    ],
    footer: ["Sessions held in the Ubud area", "Stay at Shiva House or Shivananda Villa"],
    bgAlt: "Evening offerings at a Shiva shrine",
  },
  master: {
    heading: "Reiki Master Wayan Meja",
    lead: "Born and living in Ubud, Wayan created Jnana Kundalini Reiki and has taught it around the world for over ten years.",
    overlay:
      "A mystery illness left him unable to eat or drink for four months. Kundalini Reiki healed him, and set him on this path.",
    alt: "Wayan Meja smiling, seated on a bench in Ubud",
    facts: [
      ["Born in", "Ubud, Bali"],
      ["Teaching", "10+ years"],
      ["Painter since", "age 8"],
      ["Also", "architect, sculptor"],
    ],
  },
  gallery: {
    open: "Open photo",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    items: [
      { img: "sessionCanopy" as ImgKey, cap: "A private healing" },
      { img: "chakraSession" as ImgKey, cap: "Chakra balancing" },
      { img: "japanStudents" as ImgKey, cap: "With students" },
      { img: "groupCeremony" as ImgKey, cap: "Om mandala ceremony" },
      { img: "ricefield" as ImgKey, cap: "Among the rice fields" },
      { img: "wayanNamaste" as ImgKey, cap: "Om Swastiastu" },
    ],
  },
  journal: {
    heading: "Journal",
    retreatTitle: "Retreats in Ubud",
    retreatBody: "Coming soon. Message Wayan to hear first.",
    retreatCta: "Register interest",
    retreatAlt: "A heart-shaped arch in a Balinese garden",
  },
  contact: {
    title: "Visit Ubud",
    rows: [
      ["In person", "Ubud area"],
      ["Online", "Worldwide"],
      ["Attunement", "2–3 days"],
    ],
    directions: "Get directions",
    composer: {
      label: "I would like",
      options: ["Initiation & Attunement", "Chakra Balancing", "Distance healing", "A retreat"],
      modeLabel: "Where",
      modes: ["In Ubud", "Online"],
      modeMsg: ["in Ubud", "online"],
      send: "Send on WhatsApp",
      template: "Hello Wayan, I am interested in {session} ({mode}). Could you tell me about available dates?",
    },
  },
  footer: {
    head: ["Healing begins with a ", "message", "."],
    sub: "Reiki healing and attunement in Ubud, Bali. In person or online.",
    tagline: ["Heal", "Balance", "Awaken"],
    blurb: "Reiki healing and attunement for a calmer mind, a more open heart, and a brighter life.",
    explore: "Explore",
    about: "About",
    contact: "Contact",
    location: "Location",
    appointment: "By appointment only",
    social: "Follow on",
    top: "Back to top",
    rights: "© 2026 Jnana Kundalini Reiki. All rights reserved.",
    place: "Reiki healing & attunement in Ubud, Bali",
  },
  story: {
    alt: "Portrait of Wayan Meja in white",
    chapters: [
      { title: "The artist", body: "A realist painter since the age of 8, with galleries abroad. Today he also designs villas and hotels, and sculpts Hindu gods such as Shiva." },
      { title: "The path", body: "He became an intuitive yoga teacher and Kundalini trainer, then received the creation of Jnana Kundalini Reiki." },
    ],
  },
  faqs: {
    title: "Questions",
    items: [
      { q: "I am interested in a healing session.", a: "Message Wayan through this website or by DM on social media." },
      { q: "I would like to join a retreat.", a: "Message Wayan through this website or by DM on social media." },
      { q: "How long does the attunement take?", a: "Two to three days in total, including teaching and training. The schedule can be adjusted to suit you." },
      {
        q: "Where are in-person sessions held?",
        a: "Usually in the Ubud area; online distance sessions are also possible. For attunement, staying at Shiva House and Kundalini Reiki or Shivananda Villa makes teaching and training easier.",
      },
      { q: "Can I have a session online?", a: "Yes. Distance healing works online, wherever you are. Choose “Online” when you message Wayan." },
      { q: "Do I need any experience?", a: "No. Attunement needs no qualifications or previous experience." },
      { q: "What happens after attunement?", a: "The chakras stay open and cleansing continues on its own. You can heal yourself and share the energy with others." },
    ],
  },
  notFound: { title: "This path is closed", body: "The page you looked for does not exist.", home: "Return home" },
};

export default en;
export type Dict = typeof en;

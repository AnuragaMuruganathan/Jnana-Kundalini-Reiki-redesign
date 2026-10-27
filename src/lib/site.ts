export const site = {
  name: "Jnana Kundalini Reiki",
  master: "Wayan Meja",
  url: "https://jnanakundalinireikibali.com",
  phoneDisplay: "+62 813 3734 9088",
  phoneTel: "+6281337349088",
  whatsapp: "https://wa.me/6281337349088",
  instagram: { handle: "@jnana_kundalinireiki", url: "https://www.instagram.com/jnana_kundalinireiki/" },
  tiktok: { handle: "@j.kundalini_reiki", url: "https://www.tiktok.com/@j.kundalini_reiki" },
  line: { id: "jnanakundalinireiki", url: "https://line.me/R/ti/p/~jnanakundalinireiki" },
  address: {
    line1: "Jl. Jero Gadung No.96, Kutuh Kelod",
    line2: "Ubud, Gianyar, Bali 80571, Indonesia",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Jero+Gadung+No.96,+Kutuh+Kelod,+Ubud,+Gianyar,+Bali+80571",
} as const;

export function waLink(text?: string) {
  return text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;
}

/** Every photograph comes from the original site; sizes are the exported pixel dimensions.
    `src` names the original in assets/photos (as /images/<file>); the image loader swaps in a resized WebP. */
export const img = {
  heroShiva: { src: "/images/hero-shiva.jpg", w: 1890, h: 1890 },
  logo: { src: "/images/logo.webp", w: 1200, h: 1117 },
  ceremonyCircle: { src: "/images/ceremony-circle.webp", w: 1232, h: 1234 },
  groupCeremony: { src: "/images/group-ceremony.webp", w: 1226, h: 815 },
  ricefield: { src: "/images/ricefield-students.webp", w: 1600, h: 1200 },
  wayanPortrait: { src: "/images/wayan-portrait.webp", w: 959, h: 1280 },
  wayanUbud: { src: "/images/wayan-ubud.webp", w: 828, h: 1018 },
  heartArch: { src: "/images/heart-arch.jpg", w: 1108, h: 1477 },
  sessionCanopy: { src: "/images/session-canopy.webp", w: 1477, h: 1108 },
  sessionCanopy2: { src: "/images/session-canopy-2.webp", w: 1108, h: 1477 },
  waterTemple: { src: "/images/water-temple.jpg", w: 1108, h: 1477 },
  // Cropped from the original to take a passer-by with a camera out of the left edge.
  waterTemple2: { src: "/images/water-temple-bath.webp", w: 964, h: 1477 },
  japanClass: { src: "/images/japan-class.webp", w: 1080, h: 818 },
  groupHealing: { src: "/images/group-healing.webp", w: 1080, h: 810 },
  healingSeated: { src: "/images/healing-seated.webp", w: 677, h: 702 },
  shrineNight: { src: "/images/shrine-night.webp", w: 1500, h: 2000 },
  wayanNamaste: { src: "/images/wayan-namaste.jpg", w: 739, h: 415 },
  japanStudents: { src: "/images/japan-students.webp", w: 1280, h: 960 },
  attunement: { src: "/images/attunement.webp", w: 1080, h: 1595 },
  stones: { src: "/images/stones.webp", w: 2000, h: 1334 },
  gardenMeditation: { src: "/images/garden-meditation.webp", w: 828, h: 1118 },
  chakraSession: { src: "/images/chakra-session.webp", w: 964, h: 1280 },
} as const;

export type ImgKey = keyof typeof img;

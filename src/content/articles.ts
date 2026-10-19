import type { ImgKey } from "@/lib/site";
import type { Locale } from "@/i18n/config";

export type Article = {
  slug: string;
  date: string;
  img: { src: string; w: number; h: number } | ImgKey;
  title: Record<Locale, string>;
  body: Record<Locale, string[]>;
  alt: Record<Locale, string>;
};

export const articles: Article[] = [
  {
    slug: "sadhana-spiritual-fasting",
    date: "2024-09-08",
    img: { src: "/images/stones.webp", w: 2000, h: 1334 },
    title: { en: "Sadhana (Spiritual Fasting)", ja: "サーダナ（スピリチュアル断食）" },
    body: {
      en: [
        "There are many methods to fasting, and fasting is one of the popular ways for energetically conscious souls to raise and optimize their energy.",
        "In Sanskrit, sādhana means a spiritual practice: a discipline followed with devotion.",
      ],
      ja: [
        "断食には様々な方法があり、エネルギーに意識的な魂が自らのエネルギーを高め、最適化するための一般的な方法のひとつです。",
        "サンスクリット語でサーダナとは、献身をもって続ける霊的な修行を意味します。",
      ],
    },
    alt: { en: "Balanced stones by the water", ja: "水辺に積まれた石" },
  },
  {
    slug: "what-is-the-meaning-of-jnana",
    date: "2024-01-18",
    img: "japanClass",
    title: { en: "What is the meaning of “Jnana”?", ja: "「ジェナナ」の意味とは？" },
    body: {
      en: [
        "What is the meaning of “Jnana” behind the name of Jnana Kundalini Reiki?",
        "In Sanskrit, jñāna (ज्ञान) means knowledge or wisdom.",
      ],
      ja: [
        "ジェナナクンダリーニレイキの名前に込められた「ジェナナ」の意味とは？",
        "サンスクリット語でジュニャーナ（ज्ञान）は「知識」または「叡智」を意味します。",
      ],
    },
    alt: { en: "Wayan Meja teaching a class of students", ja: "生徒たちに教えるワヤン・メジャ師" },
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

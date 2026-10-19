import type { Article } from "@/content/articles";
import { img } from "./site";

export function articleImage(a: Article) {
  return typeof a.img === "string" ? img[a.img] : a.img;
}

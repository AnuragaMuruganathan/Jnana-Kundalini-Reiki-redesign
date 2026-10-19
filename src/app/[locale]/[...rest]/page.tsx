import { notFound } from "next/navigation";

/** Any unknown path under /en or /ja shows the site's own localized 404 instead of the framework default. */
export default function CatchAll() {
  notFound();
}

import BlogWorkList from "../components/BlogWorkList";
import { site } from "../data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description: `Case studies and selected work — ${site.pitch}`,
  path: "/blog",
});

export default function LegacyWorkPage() {
  return <BlogWorkList />;
}
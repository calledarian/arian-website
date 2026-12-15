import BlogWorkList from "../components/BlogWorkList";
import { site } from "../data/content";

export const metadata = {
  title: "Work",
  description: `Case studies and selected work — ${site.pitch}`,
};

export default function WorkPage() {
  return <BlogWorkList />;
}
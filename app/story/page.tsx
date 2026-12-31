import { createPageMetadata } from "@/lib/metadata";
import StoryPage from "@/components/StoryPage/StoryPage";

export const metadata = createPageMetadata(
  "Our Story",
  "Learn about LOWKEY's approach to thoughtful, uncomplicated skincare and everyday care.",
);

export default function Page() {
  return <StoryPage />;
}

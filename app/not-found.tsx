import { ScaffoldPage } from "@/components/ScaffoldPage";

export default function NotFound() {
  return (
    <ScaffoldPage
      eyebrow="404"
      title="That page isn't in focus."
      blurb="The page you're looking for doesn't exist or has moved. Head back to the overview, or start a conversation with us directly."
    />
  );
}

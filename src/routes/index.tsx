import { createFileRoute } from "@tanstack/react-router";

const title = "Holiday HQ — Live Santa Tracker";
const description =
  "Follow Santa's sleigh live on Christmas Eve: a 3D globe and map, sleigh speed, gifts delivered, and when he arrives near you.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The tracker is a self-contained page in public/holiday-hq.html; this route shows it full screen.
function Index() {
  return (
    <main className="fixed inset-0 bg-background">
      <h1 className="sr-only">Holiday HQ — Live Santa Tracker</h1>
      <iframe
        src="/holiday-hq.html"
        title="Holiday HQ live Santa tracker"
        allow="geolocation; fullscreen"
        className="h-full w-full border-0"
      />
    </main>
  );
}

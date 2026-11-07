import { createFileRoute } from "@tanstack/react-router";
import Privacy from "@/pages/kamrok/Privacy";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_studio/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy policy — Website, Apps & Games | KAMROK",
      description:
        "How KAMROK handles information across our website, apps and games, including Hnefatafl, Google Analytics, AdMob, advertising and your privacy choices.",
    }),
  component: Privacy,
});

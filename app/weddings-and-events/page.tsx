import type { Metadata } from "next";
import { Ensembles } from "@/components/Ensembles";
import { PageIntro } from "@/components/PageIntro";
import { PerformanceMarketing } from "@/components/PerformanceMarketing";
import { UpcomingPerformances } from "@/components/UpcomingPerformances";
import { WeddingPackagesAvailability } from "@/components/WeddingPackagesAvailability";
import { readPublishedPageIntro } from "@/lib/supabasePageIntros";
import { readPublishedPricing } from "@/lib/supabaseSiteContent";

const socialTitle = "Minneapolis Wedding Violinist and String Ensembles";
const socialDescription =
  "Live string music you will cherish as you walk down the aisle, and your guests will remember for ceremonies, cocktail hours, dinners, and celebrations.";
const socialImage = "/media/brahms-stained-glass.jpg";

export const metadata: Metadata = {
  title: "Minneapolis-St. Paul Wedding and Event Violinist",
  description:
    "Live music for weddings, private events, proposals, and memorials in Minneapolis-St. Paul, Minnesota and Wisconsin with solo violin, duos, trios, and string quartets.",
  alternates: {
    canonical: "/weddings-and-events",
  },
  openGraph: {
    title: socialTitle,
    description: socialDescription,
    url: "https://violinistwilliam.com/weddings-and-events",
    siteName: "William Samorey",
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
  },
};

export default async function WeddingsAndEventsPage() {
  const [pageIntro, pricing] = await Promise.all([
    readPublishedPageIntro("performance"),
    readPublishedPricing(),
  ]);

  return (
    <main className="min-h-screen bg-espresso text-ivory">
      <PageIntro
        pageKey="performance"
        content={pageIntro}
        eyebrow="Weddings & Events"
        title="Live string music, curated by William, for the moments you'll remember."
        copy="William offers and curates live music ranging from solo violin to chamber ensembles for weddings, celebrations, private events, and special gatherings."
      />
      <PerformanceMarketing />
      <WeddingPackagesAvailability pricing={pricing} />
      <Ensembles />
      <UpcomingPerformances />
    </main>
  );
}

import { redirect } from "next/navigation";
import { HomePageContent } from "@/components/home/HomePageContent";

/**
 * Keep the original portfolio as the default until the owner changes
 * PORTFOLIO_HOME_VERSION to "v2" in the deployment environment.
 */
export default function HomePage() {
  if (process.env.PORTFOLIO_HOME_VERSION === "v2") {
    redirect("/v2/");
  }

  return <HomePageContent />;
}

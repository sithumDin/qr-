import { LandingPage } from "@/components/LandingPage";
import { sriLanka } from "@/content/srilanka";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: sriLanka.title, description: sriLanka.description, path: "/sri-lanka" });
export default function Page() {
  return <LandingPage page={sriLanka} path="/sri-lanka" />;
}

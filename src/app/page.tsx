import { AnnouncementBar } from "@/components/announcement-bar";
import { Hero } from "@/components/hero";
import { Newsletter } from "@/components/newsletter";
import { Oils } from "@/components/oils";
import { OliveBranch } from "@/components/olive-branch";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Story } from "@/components/story";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <Story />
        <OliveBranch className="pt-16 pb-0 lg:pt-24" />
        <Oils />
        <Newsletter />
      </main>
      <SiteFooter />
    </>
  );
}

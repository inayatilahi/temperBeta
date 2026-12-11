import { createServerSupabaseClient } from "@/lib/supabase/server";
import { LandingNav } from "@/components/landing/LandingNav";
import { HeroSection } from "@/components/landing/HeroSection";
import { AlmanacShowcase } from "@/components/landing/AlmanacShowcase";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { AccessFaqSection } from "@/components/landing/AccessFaqSection";
import { LandingFooter } from "@/components/landing/LandingFooter";

export const dynamic = "force-dynamic";

export default async function LandingPage() {
  let isAuthenticated = false;

  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isAuthenticated = Boolean(user);
  }

  return (
    <div className="min-h-screen">
      <LandingNav isAuthenticated={isAuthenticated} />
      <main>
        <HeroSection isAuthenticated={isAuthenticated} />
        <AlmanacShowcase />
        <FeaturesSection />
        <AccessFaqSection />
      </main>
      <LandingFooter />
    </div>
  );
}

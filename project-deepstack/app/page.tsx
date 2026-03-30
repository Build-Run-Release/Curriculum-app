import { Suspense } from 'react';
import { Hero } from '@/components/hero';
import { FeatureGrid } from '@/components/feature-grid';
import { StatsSection } from '@/components/stats-section';
import { CTASection } from '@/components/cta-section';
import { DonationTransparency } from '@/components/donation-transparency';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<LoadingSpinner />}>
        <Hero />
        <FeatureGrid />
        <StatsSection />
        <DonationTransparency />
        <CTASection />
      </Suspense>
    </div>
  );
}

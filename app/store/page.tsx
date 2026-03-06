import { Hero } from '@/components/sections/hero';
import { TrustBar } from '@/components/sections/trust-bar';
import { ProblemSolution } from '@/components/sections/problem-solution';
import { Benefits } from '@/components/sections/benefits';
import { SocialProofReviews } from '@/components/sections/social-proof-reviews';
import { HowItWorks } from '@/components/sections/how-it-works';
import { ComparisonTable } from '@/components/sections/comparison-table';
import { FaqPreview } from '@/components/sections/faq-preview';
import { FinalCta } from '@/components/sections/final-cta';

export const metadata = {
  title: 'Trio Charge Station — Charge Phone, Watch & Earbuds at Once',
  description:
    'Stop juggling cables. The Trio Charge Station charges your phone, smartwatch, and wireless earbuds simultaneously. $49.99, free shipping, 30-day returns.',
};

export default function StorePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ProblemSolution />
      <Benefits />
      <SocialProofReviews />
      <HowItWorks />
      <ComparisonTable />
      <FaqPreview />
      <FinalCta />
    </main>
  );
}

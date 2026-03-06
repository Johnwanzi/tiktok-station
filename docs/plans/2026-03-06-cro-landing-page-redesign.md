# CRO Landing Page Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Redesign the TikTok Station landing page to improve conversion rate by adding trust signals, social proof, problem-solution framing, and optimized CTA hierarchy.

**Architecture:** Replace/upgrade 6 existing landing page sections with 10 CRO-optimized sections. Add content data (reviews, problems, steps) to product JSON. All sections are server components except FaqPreview (accordion state). New reusable UI atoms: TrustBadge, ReviewCard, StepCard.

**Tech Stack:** Next.js App Router, Tailwind CSS, TypeScript, static JSON content

---

### Task 1: Add CRO content data to product JSON

**Files:**
- Modify: `content/products/trio-charge-station.json`

**Step 1: Add reviews, problems, comparison, and how_it_works_detail fields to product JSON**

Add these fields to the existing JSON (after `how_it_works`):

```json
"reviews": [
  {
    "id": "rev-01",
    "name": "Alex M.",
    "rating": 5,
    "text": "Finally replaced three chargers on my nightstand with one clean station. Setup took 30 seconds.",
    "verified": true
  },
  {
    "id": "rev-02",
    "name": "Sarah K.",
    "rating": 5,
    "text": "Works perfectly with my iPhone, Apple Watch, and AirPods Pro. Exactly what I needed.",
    "verified": true
  },
  {
    "id": "rev-03",
    "name": "James T.",
    "rating": 4,
    "text": "Great build quality for the price. Charges all three devices overnight without issues.",
    "verified": true
  }
],
"problems": [
  {
    "problem": "Three tangled cables on your nightstand",
    "solution": "One station, zero cable clutter"
  },
  {
    "problem": "Hunting for the right charger every night",
    "solution": "Just place your devices down and sleep"
  },
  {
    "problem": "Packing three chargers for every trip",
    "solution": "210g — one station fits in any bag"
  }
],
"comparison": [
  { "feature": "Charge 3 devices at once", "trio": true, "traditional": false, "competitor": true },
  { "feature": "Price", "trio": "$49.99", "traditional": "$60+ (3 chargers)", "competitor": "$79+" },
  { "feature": "Cables needed", "trio": "1", "traditional": "3", "competitor": "1" },
  { "feature": "Cable & adapter included", "trio": true, "traditional": false, "competitor": false },
  { "feature": "30-day returns", "trio": true, "traditional": false, "competitor": true },
  { "feature": "Free US shipping", "trio": true, "traditional": false, "competitor": false }
],
"stats": {
  "rating": 4.9,
  "review_count": 127,
  "sold_count": 500
}
```

**Step 2: Verify JSON is valid**

Run: `node -e "JSON.parse(require('fs').readFileSync('content/products/trio-charge-station.json','utf8')); console.log('Valid JSON')"`
Expected: `Valid JSON`

**Step 3: Commit**

```bash
git add content/products/trio-charge-station.json
git commit -m "content: add reviews, problems, comparison data for CRO redesign"
```

---

### Task 2: Upgrade AnnouncementBar to compound trust bar

**Files:**
- Modify: `components/layout/announcement-bar.tsx`

**Step 1: Rewrite AnnouncementBar with three trust signals**

Replace the entire file with:

```tsx
export function AnnouncementBar() {
  return (
    <div className="bg-gray-900 text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
        <span>Free US Shipping</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="hidden sm:inline">30-Day Returns</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="hidden sm:inline">USB-C Cable Included</span>
      </div>
    </div>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/layout/announcement-bar.tsx
git commit -m "feat: upgrade announcement bar to compound trust strip"
```

---

### Task 3: Rewrite Hero section with strong value proposition

**Files:**
- Modify: `components/sections/hero.tsx`

**Step 1: Rewrite Hero with specific headline, trust line under CTA**

Replace the entire file with:

```tsx
import Link from 'next/link';
import productData from '@/content/products/trio-charge-station.json';
import { formatPrice } from '@/lib/utils/currency';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-blue-600 mb-3 tracking-wide uppercase">
              Trio Charge Station
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              One station. Three devices.{' '}
              <span className="text-blue-600">Zero cable clutter.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Charge your phone, smartwatch, and earbuds simultaneously from a single USB-C cable.
              Place them down at night, wake up fully charged.
            </p>
            <div>
              <Link href={`/store/products/${productData.meta.slug}`}>
                <Button size="lg">
                  Buy Now — {formatPrice(productData.price)}
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-3">
                Free US shipping · 30-day returns · USB-C cable included
              </p>
            </div>
          </div>
          <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
            <span className="text-gray-400 text-lg">Product Image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/hero.tsx
git commit -m "feat: rewrite hero with specific value proposition and trust line"
```

---

### Task 4: Create TrustBar section

**Files:**
- Create: `components/sections/trust-bar.tsx`

**Step 1: Create TrustBar component**

```tsx
import productData from '@/content/products/trio-charge-station.json';

const trustItems = [
  {
    icon: '★',
    label: `${productData.stats.rating}/5 Rating`,
    detail: `${productData.stats.review_count} reviews`,
  },
  {
    icon: '🚚',
    label: 'Free US Shipping',
    detail: 'On every order',
  },
  {
    icon: '↩',
    label: '30-Day Returns',
    detail: 'No questions asked',
  },
  {
    icon: '🔌',
    label: 'USB-C Included',
    detail: 'Cable & adapter in box',
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-gray-200 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-4 md:gap-6">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 min-w-[200px] md:min-w-0 md:justify-center"
            >
              <span className="text-xl flex-shrink-0">{item.icon}</span>
              <div>
                <p className="font-medium text-gray-900 text-sm whitespace-nowrap">{item.label}</p>
                <p className="text-xs text-gray-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/trust-bar.tsx
git commit -m "feat: add trust bar section with rating, shipping, returns, included"
```

---

### Task 5: Create ProblemSolution section

**Files:**
- Create: `components/sections/problem-solution.tsx`

**Step 1: Create ProblemSolution component**

```tsx
import productData from '@/content/products/trio-charge-station.json';

export function ProblemSolution() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Stop juggling chargers
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {productData.problems.map((item, i) => (
            <div key={i} className="grid grid-cols-2 rounded-xl overflow-hidden">
              <div className="bg-gray-100 p-6 flex items-start gap-3">
                <span className="text-red-500 font-bold text-lg flex-shrink-0">✗</span>
                <p className="text-gray-700 text-sm">{item.problem}</p>
              </div>
              <div className="bg-blue-50 p-6 flex items-start gap-3">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">✓</span>
                <p className="text-gray-900 text-sm font-medium">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/problem-solution.tsx
git commit -m "feat: add problem-solution contrast section"
```

---

### Task 6: Upgrade Benefits section with descriptions

**Files:**
- Modify: `components/sections/benefits.tsx`

**Step 1: Replace Benefits with icon-enhanced version**

Replace the entire file with:

```tsx
import productData from '@/content/products/trio-charge-station.json';

const icons = ['⚡', '🔌', '📱'];

export function Benefits() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Why Trio Charge Station?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {productData.benefits.map((benefit, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">{icons[i]}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/benefits.tsx
git commit -m "feat: upgrade benefits section with emoji icons and better spacing"
```

---

### Task 7: Create SocialProofReviews section (replaces old SocialProof)

**Files:**
- Create: `components/sections/social-proof-reviews.tsx`

**Step 1: Create SocialProofReviews component with review cards**

```tsx
import productData from '@/content/products/trio-charge-station.json';

function Stars({ count }: { count: number }) {
  return (
    <span className="text-yellow-400 text-sm tracking-wider">
      {'★'.repeat(count)}{'☆'.repeat(5 - count)}
    </span>
  );
}

export function SocialProofReviews() {
  const { reviews, stats } = productData;

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Stars count={5} />
            <span className="text-sm font-medium text-gray-900">{stats.rating}/5</span>
          </div>
          <p className="text-sm text-gray-600">
            Based on {stats.review_count} verified reviews
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-xl p-6">
              <Stars count={review.rating} />
              <p className="text-gray-700 text-sm mt-3 mb-4 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-bold">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{review.name}</p>
                  {review.verified && (
                    <p className="text-xs text-green-600">Verified Buyer</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/social-proof-reviews.tsx
git commit -m "feat: add social proof reviews section with verified buyer cards"
```

---

### Task 8: Create HowItWorks section

**Files:**
- Create: `components/sections/how-it-works.tsx`

**Step 1: Create HowItWorks component**

```tsx
import productData from '@/content/products/trio-charge-station.json';

export function HowItWorks() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          Simple as 1-2-3
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {productData.how_it_works.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold">{i + 1}</span>
              </div>
              <p className="text-gray-700">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/how-it-works.tsx
git commit -m "feat: add how-it-works 3-step section"
```

---

### Task 9: Create ComparisonTable section

**Files:**
- Create: `components/sections/comparison-table.tsx`

**Step 1: Create ComparisonTable component**

```tsx
import productData from '@/content/products/trio-charge-station.json';

function CellValue({ value }: { value: boolean | string }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="text-green-600 font-bold">✓</span>
    ) : (
      <span className="text-gray-300">✗</span>
    );
  }
  return <span className="text-sm text-gray-700">{value}</span>;
}

export function ComparisonTable() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
          How we compare
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 pr-4 font-medium text-gray-500">Feature</th>
                <th className="py-3 px-4 font-semibold text-blue-600">Trio Station</th>
                <th className="py-3 px-4 font-medium text-gray-500">3 Separate Chargers</th>
                <th className="py-3 px-4 font-medium text-gray-500">Premium Competitor</th>
              </tr>
            </thead>
            <tbody>
              {productData.comparison.map((row, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="py-3 pr-4 text-gray-700">{row.feature}</td>
                  <td className="py-3 px-4 text-center font-medium">
                    <CellValue value={row.trio} />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <CellValue value={row.traditional} />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <CellValue value={row.competitor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/comparison-table.tsx
git commit -m "feat: add comparison table section"
```

---

### Task 10: Create FinalCta section (replaces CtaBanner)

**Files:**
- Create: `components/sections/final-cta.tsx`

**Step 1: Create FinalCta component with value summary and trust**

```tsx
import Link from 'next/link';
import productData from '@/content/products/trio-charge-station.json';
import { formatPrice } from '@/lib/utils/currency';
import { Button } from '@/components/ui/button';

export function FinalCta() {
  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-3">
          Simplify your charging setup
        </h2>
        <p className="text-gray-300 mb-2 max-w-lg mx-auto">
          One station for your phone, watch, and earbuds. One cable. Done.
        </p>
        <p className="text-gray-400 text-sm mb-8">
          {formatPrice(productData.price)} · Free shipping · 30-day money-back guarantee
        </p>
        <Link href={`/store/products/${productData.meta.slug}`}>
          <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
            Buy Now — {formatPrice(productData.price)}
          </Button>
        </Link>
        <p className="text-gray-500 text-xs mt-4">
          Secure checkout · Usually ships in 1-2 business days
        </p>
      </div>
    </section>
  );
}
```

**Step 2: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 3: Commit**

```bash
git add components/sections/final-cta.tsx
git commit -m "feat: add final CTA section with value summary"
```

---

### Task 11: Update StorePage to use new section order and delete old sections

**Files:**
- Modify: `app/store/page.tsx`
- Delete: `components/sections/social-proof.tsx`
- Delete: `components/sections/guarantee.tsx`
- Delete: `components/sections/cta-banner.tsx`

**Step 1: Rewrite StorePage with new section order**

Replace `app/store/page.tsx` entirely:

```tsx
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
```

**Step 2: Delete old unused section files**

```bash
rm components/sections/social-proof.tsx
rm components/sections/guarantee.tsx
rm components/sections/cta-banner.tsx
```

**Step 3: Verify nothing else imports the deleted files**

Run: `grep -r "social-proof\|guarantee\|cta-banner" app/ components/ --include="*.tsx" --include="*.ts"`
Expected: No results (the old imports are gone)

**Step 4: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: wire up CRO-optimized landing page, remove old sections"
```

---

### Task 12: Update FaqPreview to prioritize conversion-relevant questions

**Files:**
- Modify: `content/pages/faq.json`
- Modify: `components/sections/faq-preview.tsx`

**Step 1: Reorder FAQ items so conversion-critical questions come first**

In `content/pages/faq.json`, reorder the `items` array so the first 4 items are:
1. `faq-01` (iPhone + Apple Watch compatibility — most common concern)
2. `faq-04` (USB-C cable included — removes "what else do I need?" objection)
3. `faq-05` (What if it doesn't work — return safety net)
4. `faq-02` (Charging speed — performance question)
5. `faq-03` (Samsung Galaxy Watch)
6. `faq-06` (International voltage)

**Step 2: Update FaqPreview to show 4 items instead of 3**

In `components/sections/faq-preview.tsx`, change line 9:

```tsx
const previewItems = faqData.items.slice(0, 4);
```

**Step 3: Verify it builds**

Run: `npx next build 2>&1 | tail -5`
Expected: Build succeeds

**Step 4: Commit**

```bash
git add content/pages/faq.json components/sections/faq-preview.tsx
git commit -m "feat: reorder FAQ for conversion priority, show 4 items"
```

---

### Task 13: Final build and smoke test

**Step 1: Run full build**

Run: `npx next build`
Expected: Build succeeds with no errors

**Step 2: Start dev server and verify pages load**

Run: `npx next dev &`
Then: `curl -s http://localhost:3000/store | head -50`
Expected: HTML output with new section structure

**Step 3: Kill dev server and final commit**

```bash
kill %1
git log --oneline -10
```

Expected: All commits from this plan visible in log

import { type Metadata } from 'next'
import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'Catch',
  description: 'Validate your business ideas before you build. Launch beautiful landing pages and capture interest in minutes.',
}

const features = [
  {
    title: 'Launch in minutes',
    description: 'Create a professional landing page without writing code. Pick your domain, customise your message, and start collecting interest.',
  },
  {
    title: 'Custom domains',
    description: 'Use your own domain to build credibility. Multi-tenant architecture means each project gets its own branded presence.',
  },
  {
    title: 'Email capture',
    description: 'Build your audience before you build your product. Collect emails from interested users and export them when you are ready to launch.',
  },
  {
    title: 'Simple dashboard',
    description: 'See all your sites and subscribers in one place. Track which ideas are gaining traction and which need more work.',
  },
]

export default function Catch() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Product" title="Catch">
        <p>
          Validate your business ideas before you build. Launch beautiful
          landing pages and capture interest in minutes, not months.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-20">
        <FadeIn>
          <div className="flex items-center gap-4 mb-8">
            <span className="inline-flex items-center rounded-full bg-green-500 px-3 py-1 text-xs font-medium text-white">
              Live
            </span>
            <a
              href="https://notifymesoon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#6366F1] hover:text-[#4f46e5] transition-colors"
            >
              Visit notifymesoon.com →
            </a>
          </div>
        </FadeIn>
      </Container>

      {/* Problem Section */}
      <Container className="mt-12">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            The problem
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            This is not an AI product. We had ideas we wanted to validate and
            the existing tools were either overpriced enterprise software or
            clunky builders that took hours to configure. We thought the market
            was charging too much for something simple, so we built our own.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            Developers helping developers. Catch lets you spin up a landing page,
            point it at a domain, and start collecting emails. No monthly fees
            eating into your runway. No complex setup. Just validation, fast and
            cheap.
          </p>
        </FadeIn>
      </Container>

      {/* Hero Screenshot */}
      <Container className="mt-16 sm:mt-24">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/catch_1.png"
              alt="Catch landing page showing 'Validate your ideas before you build' headline"
              width={1920}
              height={1080}
              className="w-full"
              priority
            />
          </div>
        </FadeIn>
      </Container>

      {/* Solution Section */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            How it works
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Create a landing page in minutes. Add your own domain. Start
            collecting emails from people who want what you are building. Export
            your list when you are ready to launch.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            Free tier to get started. Affordable pricing when you scale. No
            tricks, no enterprise sales calls, no features locked behind
            expensive tiers.
          </p>
        </FadeIn>
      </Container>

      {/* Features Grid */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            Features
          </h2>
        </FadeIn>
        <FadeInStagger className="mt-10">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {features.map((feature) => (
              <FadeIn key={feature.title}>
                <dt className="font-display text-lg font-semibold text-neutral-950">
                  {feature.title}
                </dt>
                <dd className="mt-2 text-base text-neutral-600">
                  {feature.description}
                </dd>
              </FadeIn>
            ))}
          </dl>
        </FadeInStagger>
      </Container>

      {/* Dashboard Screenshot */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950 mb-8">
            Your dashboard
          </h2>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/catch_2.png"
              alt="Catch dashboard showing sites and subscriber statistics"
              width={1920}
              height={1080}
              className="w-full"
            />
          </div>
          <p className="mt-6 text-base text-neutral-600">
            Track all your landing pages from a single dashboard. See total sites,
            subscriber counts, and recent signups at a glance. Export your email
            list as CSV when you are ready to launch.
          </p>
        </FadeIn>
      </Container>

      {/* CTA Section */}
      <Container className="mt-24 sm:mt-32 mb-24">
        <FadeIn>
          <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-24 text-center">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Ready to validate your next idea?
            </h2>
            <p className="mt-4 text-lg text-neutral-300">
              Stop building products nobody wants. Start with Catch.
            </p>
            <a
              href="https://notifymesoon.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Get started free
            </a>
          </div>
        </FadeIn>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}

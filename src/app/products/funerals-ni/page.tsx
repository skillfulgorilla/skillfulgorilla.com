import { type Metadata } from 'next'
import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'Funerals NI',
  description: 'Public information service for funeral notices in Northern Ireland.',
}

const features = [
  {
    title: 'Image galleries with animation',
    description: 'Upload multiple images per notice with an animated carousel. Auto-rotating slideshows, navigation controls, and smooth GPU-accelerated transitions.',
  },
  {
    title: 'Advanced search',
    description: 'Find notices by name, town, or funeral date. Sort by published date, funeral date, or date of death. Fast, indexed search across all notices.',
  },
  {
    title: 'Notifications',
    description: 'Subscribe to specific funeral directors or burial locations. Get notified when new notices are published that match your criteria.',
  },
  {
    title: 'API access for organisations',
    description: 'JWT-authenticated REST API for funeral directors and third-party integrations. Full CRUD operations with JSON:API specification compliance.',
  },
  {
    title: 'AI-friendly',
    description: 'Optimised for AI agents and automated systems. Clean, structured data following best practices for machine readability.',
  },
  {
    title: 'Free for families',
    description: 'Public information that serves a community need. Searching and viewing notices is free and always will be.',
  },
]

export default function FuneralsNI() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Product" title="Funerals NI">
        <p>
          A respectful, accessible way to find funeral notices and pay respects
          across Northern Ireland.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-20">
        <FadeIn>
          <div className="flex items-center gap-4 mb-8">
            <span className="inline-flex items-center rounded-full bg-amber-500 px-3 py-1 text-xs font-medium text-white">
              Coming Soon
            </span>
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
            Finding funeral information should not be difficult during an already
            challenging time. There is a single place to search, but we found it
            hard to use. The search is not intuitive, not fast, and not modern.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            This is not an AI product. It is a public information service that
            we felt should exist. Funeral notices are public information that
            serves a community need. We built it because it felt like the right
            thing to do.
          </p>
        </FadeIn>
      </Container>

      {/* Hero Screenshot */}
      <Container className="mt-16 sm:mt-24">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/funeral_1.png"
              alt="Funerals NI homepage showing recent funeral notices"
              width={1920}
              height={1080}
              className="w-full"
              priority
            />
          </div>
        </FadeIn>
      </Container>

      {/* What it does Section */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            What it does
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Funerals NI collects and presents funeral notices from funeral
            directors across Northern Ireland in one searchable place. Families
            can share detailed notices with multiple images, service times, and
            venue information.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            Each notice supports up to ten images in an animated carousel,
            complete funeral arrangement details including service, committal,
            and wake information, plus flowers and donations instructions.
          </p>
        </FadeIn>
      </Container>

      {/* Individual Notice Screenshot */}
      <Container className="mt-16 sm:mt-24">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950 mb-8">
            Individual notices
          </h2>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/funeral_2.png"
              alt="Individual funeral notice page with image gallery and details"
              width={1920}
              height={1080}
              className="w-full"
            />
          </div>
          <p className="mt-6 text-base text-neutral-600">
            Each notice has its own page with full details, image gallery,
            service times, and venue information. Clean URLs make sharing easy.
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
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
            Funeral director dashboard
          </h2>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/funeral_3.png"
              alt="Funeral director dashboard for managing notices"
              width={1920}
              height={1080}
              className="w-full"
            />
          </div>
          <p className="mt-6 text-base text-neutral-600">
            Funeral directors get their own dashboard to create and manage
            notices. Draft and publish workflows, private notices for internal
            use, and full control over their listings.
          </p>
        </FadeIn>
      </Container>

      {/* CTA Section */}
      <Container className="mt-24 sm:mt-32 mb-24">
        <FadeIn>
          <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-24 text-center">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Interested in early access?
            </h2>
            <p className="mt-4 text-lg text-neutral-300">
              We are working with funeral directors across Northern Ireland.
              Get in touch if you would like to be involved.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Contact us
            </a>
          </div>
        </FadeIn>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}

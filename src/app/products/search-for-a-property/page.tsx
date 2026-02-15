import { type Metadata } from 'next'
import Image from 'next/image'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'SearchForAProperty',
  description: 'AI-first property discovery with agentic search that learns with you.',
}

const features = [
  {
    title: 'Natural language search',
    description: 'Search like you talk. "Has a fireplace and can have a woodburner" or "south-facing garden with space for a shed". The AI understands detail that filters cannot.',
  },
  {
    title: 'PropScout agent',
    description: 'Our agentic search learns with you. Browse properties you like, drag and drop them onto PropScout, and it literally learns your preferences as you search.',
  },
  {
    title: 'AI-first architecture',
    description: 'Built from the ground up with AI at the core. Not a chatbot bolted onto an old system. Every feature is designed around intelligent search.',
  },
  {
    title: 'API access for organisations',
    description: 'REST API for property professionals and third-party integrations. Programmatic access to search and listings.',
  },
  {
    title: 'AI-friendly',
    description: 'Optimised for AI agents and automated systems. Clean, structured data following best practices for machine readability.',
  },
  {
    title: 'Learn as you browse',
    description: 'The more you use it, the better it gets. PropScout builds a profile of what you actually want based on your actions, not just your words.',
  },
]

const exampleSearches = [
  'Has a fireplace and can have a woodburner',
  'Period property with original features',
  'Quiet street but walking distance to shops',
  'Big enough for a home office with natural light',
  'Garden facing south, space for kids to play',
  'Near good schools, under 30 min commute to Belfast',
]

export default function SearchForAProperty() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Product" title="SearchForAProperty">
        <p>
          AI-first property discovery with agentic search that learns with you.
          This is not another property portal. This is what comes next.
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
            This is an AI-first product. Property search today is much the same
            as it was pre-internet when listings were in a newspaper. The only
            real differences are rudimentary search filters and multiple images.
            That is not evolution anymore. A change is needed.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            You cannot search for "has character" or "quiet neighbourhood" or
            "room for a piano". You are stuck with bedrooms, price, and location.
            The nuance of what makes a house a home gets lost in checkboxes.
          </p>
        </FadeIn>
      </Container>

      {/* Hero Screenshot */}
      <Container className="mt-16 sm:mt-24">
        <FadeIn>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/sfp_1.png"
              alt="SearchForAProperty homepage with AI-powered search"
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
            Agentic search
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            SearchForAProperty uses agentic search, marketed as PropScout.
            Instead of filtering by rigid criteria, you describe what you want
            in natural language. The AI interprets your intent and finds
            properties that match the spirit of what you are looking for.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            Browse properties you like and drag them onto PropScout. It literally
            learns with you. The more you use it, the better it understands what
            you actually want, not just what you typed.
          </p>
        </FadeIn>
      </Container>

      {/* Example Searches */}
      <Container className="mt-16">
        <FadeIn>
          <h3 className="font-display text-lg font-semibold text-neutral-950 mb-6">
            Search like you talk
          </h3>
          <div className="flex flex-wrap gap-3">
            {exampleSearches.map((search) => (
              <span
                key={search}
                className="inline-flex items-center rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-700"
              >
                "{search}"
              </span>
            ))}
          </div>
        </FadeIn>
      </Container>

      {/* Property Listings Screenshot */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950 mb-8">
            Property listings
          </h2>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/sfp_2.png"
              alt="Property listings page showing search results"
              width={1920}
              height={1080}
              className="w-full"
            />
          </div>
          <p className="mt-6 text-base text-neutral-600">
            Clean, focused listings that show you what matters. Browse properties
            and add the ones you like to help PropScout learn your preferences.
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

      {/* PropScout Screenshot */}
      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950 mb-8">
            PropScout
          </h2>
          <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-xl">
            <Image
              src="/products/sfp_3.png"
              alt="PropScout agent interface where users can drag properties to train the search"
              width={1920}
              height={1080}
              className="w-full"
            />
          </div>
          <p className="mt-6 text-base text-neutral-600">
            Drag and drop properties you like onto PropScout. It learns your
            preferences in real time, refining its understanding of what you
            are looking for with every interaction.
          </p>
        </FadeIn>
      </Container>

      {/* CTA Section */}
      <Container className="mt-24 sm:mt-32 mb-24">
        <FadeIn>
          <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-24 text-center">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Currently building
            </h2>
            <p className="mt-4 text-lg text-neutral-300">
              SearchForAProperty is in active development. Get in touch if you
              want early access or to discuss partnerships.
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

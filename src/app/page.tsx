import { type Metadata } from 'next'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { RootLayout } from '@/components/RootLayout'

const products = [
  {
    name: 'Catch',
    description: 'Notification and monitoring tools',
    status: 'Live',
    statusColor: 'bg-green-500',
    href: '/products/catch',
  },
  {
    name: 'Funerals NI',
    description: 'Public information service',
    status: 'Coming Soon',
    statusColor: 'bg-amber-500',
    href: '/products/funerals-ni',
  },
  {
    name: 'SearchForAProperty',
    description: 'AI-driven property discovery',
    status: 'Coming Soon',
    statusColor: 'bg-amber-500',
    href: '/products/search-for-a-property',
  },
  {
    name: 'TheOtherDomain',
    description: 'Research and experiments',
    status: 'Research',
    statusColor: 'bg-neutral-500',
    href: '/products/the-other-domain',
  },
]

function Products() {
  return (
    <div id="products" className="mt-24 sm:mt-32 lg:mt-40">
      <SectionIntro
        eyebrow="Our Products"
        title="Software that solves real problems"
      >
        <p>
          We build and operate practical products. Each one started with a genuine
          need and shipped as useful software, not a prototype.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {products.map((product) => (
            <FadeIn key={product.href} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-neutral-950/5 transition hover:bg-neutral-50 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-neutral-950">
                    <Link href={product.href}>
                      <span className="absolute inset-0 rounded-3xl" />
                      {product.name}
                    </Link>
                  </h3>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white ${product.statusColor}`}>
                    {product.status}
                  </span>
                </div>
                <p className="mt-4 text-base text-neutral-600">
                  {product.description}
                </p>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </div>
  )
}

function WhatWeDo() {
  return (
    <div className="mt-24 sm:mt-32 lg:mt-40">
      <SectionIntro
        eyebrow="What We Do"
        title="Practical AI, shipped"
      >
        <p>
          We focus on building things that work, not things that demo well.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeIn>
          <List className="lg:grid lg:grid-cols-3 lg:gap-8">
            <ListItem title="AI product design">
              Designing products where AI is genuinely useful, not bolted on
              for marketing.
            </ListItem>
            <ListItem title="Applied research">
              Exploring new ideas in TheOtherDomain before they become real
              products.
            </ListItem>
            <ListItem title="Building and operating">
              Writing the code, running the infrastructure, and keeping things
              working.
            </ListItem>
          </List>
        </FadeIn>
      </Container>
    </div>
  )
}

function HowWeWork() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-32">
          <h2 className="font-display text-2xl font-semibold text-white">
            How we work
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-t border-white/10 pt-8">
              <h3 className="font-display text-base font-semibold text-white">
                Small and senior
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                No layers, no handoffs. The people who design are the people
                who build.
              </p>
            </div>
            <div className="border-t border-white/10 pt-8">
              <h3 className="font-display text-base font-semibold text-white">
                AI-first engineering
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                AI is part of how we work, not just what we build. It makes us
                faster without cutting corners.
              </p>
            </div>
            <div className="border-t border-white/10 pt-8">
              <h3 className="font-display text-base font-semibold text-white">
                Ship, learn, iterate
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Real users teach you more than research decks. We ship early
                and improve continuously.
              </p>
            </div>
            <div className="border-t border-white/10 pt-8">
              <h3 className="font-display text-base font-semibold text-white">
                No slideware
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                We don't do endless discovery phases or strategy documents.
                We build things.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}

export const metadata: Metadata = {
  description:
    'A boutique AI-native studio shipping practical products that solve real-world problems.',
}

export default async function Home() {
  return (
    <RootLayout>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <FadeIn className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight text-balance text-neutral-950 sm:text-7xl">
            Useful software, built with AI.
          </h1>
          <p className="mt-6 text-xl text-neutral-600">
            A boutique AI-native studio shipping practical products that solve
            real-world problems. We focus on clarity, usefulness, and longevity
            rather than hype.
          </p>
          <div className="mt-10">
            <Link
              href="#products"
              className="inline-flex items-center rounded-full bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4f46e5]"
            >
              Explore our products
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </Container>

      <Products />

      <WhatWeDo />

      <HowWeWork />

      <ContactSection />
    </RootLayout>
  )
}

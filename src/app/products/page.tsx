import { type Metadata } from 'next'
import Link from 'next/link'

import { Border } from '@/components/Border'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

const products = [
  {
    name: 'Catch',
    description: 'Notification and monitoring tools for developers and teams.',
    longDescription:
      'Catch helps you stay on top of what matters. Monitoring, alerts, and notifications that actually work, without the noise.',
    status: 'Live',
    statusColor: 'bg-green-500',
    href: '/products/catch',
  },
  {
    name: 'Funerals NI',
    description: 'Public information service for Northern Ireland.',
    longDescription:
      'A respectful, accessible way to find funeral notices and pay respects. Serving communities across Northern Ireland.',
    status: 'Coming Soon',
    statusColor: 'bg-amber-500',
    href: '/products/funerals-ni',
  },
  {
    name: 'SearchForAProperty',
    description: 'AI-driven property discovery.',
    longDescription:
      "Finding your next home shouldn't mean endless scrolling. AI that understands what you actually want, not just what you typed.",
    status: 'Coming Soon',
    statusColor: 'bg-amber-500',
    href: '/products/search-for-a-property',
  },
  {
    name: 'TheOtherDomain',
    description: 'Research and experiments.',
    longDescription:
      'The place where ideas are explored before becoming real products. Thoughtful experiments that might become something useful.',
    status: 'Research',
    statusColor: 'bg-neutral-500',
    href: '/products/the-other-domain',
  },
]

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Practical software that solves real problems. Built with AI, shipped to real users.',
}

export default function Products() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Our Products" title="Software that works">
        <p>
          We build products that solve genuine problems. Each one ships to real
          users and operates as a live service. No demos, no prototypes. Just
          useful software.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeInStagger className="space-y-16">
          {products.map((product) => (
            <FadeIn key={product.href}>
              <article>
                <Border className="pt-16">
                  <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
                    <h2 className="font-display text-2xl font-semibold text-neutral-950">
                      <Link href={product.href}>{product.name}</Link>
                    </h2>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white ${product.statusColor}`}
                    >
                      {product.status}
                    </span>
                  </div>
                  <p className="mt-4 text-base text-neutral-600">
                    {product.longDescription}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={product.href}
                      className="text-sm font-semibold text-neutral-950 transition hover:text-neutral-700"
                    >
                      Learn more <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </Border>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}

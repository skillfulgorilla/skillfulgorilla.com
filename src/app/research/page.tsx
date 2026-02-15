import { type Metadata } from 'next'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Where ideas are explored before becoming real products.',
}

export default function Research() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Research" title="Where ideas mature">
        <p>
          Not every idea is ready to become a product. Some need time, some need
          validation, and some need to be explored before we know if they're
          worth building.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <FadeIn>
          <div className="max-w-2xl">
            <div className="space-y-6 text-base text-neutral-600">
              <h2 className="font-display text-2xl font-semibold text-neutral-950">TheOtherDomain</h2>
              <p>
                Our research happens in{' '}
                <Link href="/products/the-other-domain" className="font-semibold text-neutral-950">
                  TheOtherDomain
                </Link>
                , a space for experiments, prototypes, and ideas that might
                become products.
              </p>

              <p>
                We believe in building to learn. Rather than spending months on
                research documents and strategy decks, we build small things and
                see what works. TheOtherDomain is where that happens.
              </p>

              <h2 className="mt-12 font-display text-2xl font-semibold text-neutral-950">How research becomes product</h2>
              <p>
                When an experiment proves useful, when people actually want to
                use it, it graduates from research to product. That's how
                SearchForAProperty started. That's how future products will
                start too.
              </p>

              <p>
                The bar for graduation is simple: does this solve a real problem
                for real people? If yes, it becomes a product. If not, we've
                still learned something valuable.
              </p>

              <h2 className="mt-12 font-display text-2xl font-semibold text-neutral-950">Current research areas</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>AI applications for local and regional contexts</li>
                <li>Natural language interfaces for complex tasks</li>
                <li>Tools that make software development more accessible</li>
              </ul>

              <p>
                We don't talk about research until there's something worth
                showing. When there is, you'll find it in TheOtherDomain.
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}

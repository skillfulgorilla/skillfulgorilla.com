import { type Metadata } from 'next'

import { Border } from '@/components/Border'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'
import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Have a meaningful problem? Let's talk.",
}

export default function Contact() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Contact" title="Have a meaningful problem?">
        <p>
          We work best with people who have real problems worth solving. Not
          every project is a fit, but if you think yours might be, we'd like to
          hear about it.
        </p>
      </PageIntro>

      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="max-w-2xl">
          <ContactForm />

          <FadeIn>
            <Border className="mt-16 pt-16">
              <h2 className="font-display text-base font-semibold text-neutral-950">
                What makes a good fit?
              </h2>
              <ul className="mt-6 space-y-4 text-base text-neutral-600">
                <li className="flex gap-3">
                  <span className="text-neutral-950">→</span>
                  <span>A genuine problem that needs solving</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-neutral-950">→</span>
                  <span>Openness to AI-assisted approaches</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-neutral-950">→</span>
                  <span>Interest in building something that lasts</span>
                </li>
              </ul>
            </Border>

            <Border className="mt-16 pt-16">
              <h2 className="font-display text-base font-semibold text-neutral-950">
                Based in
              </h2>
              <p className="mt-6 text-base text-neutral-600">Northern Ireland</p>
            </Border>
          </FadeIn>
        </div>
      </Container>
    </RootLayout>
  )
}

import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = {
  title: 'TheOtherDomain',
  description: 'The experimental arm of SkillfulGorilla. Where the madness happens.',
}

export default function TheOtherDomain() {
  return (
    <RootLayout>
      <PageIntro eyebrow="Research" title="TheOtherDomain">
        <p>
          The experimental arm of SkillfulGorilla. This is where the madness
          happens.
        </p>
      </PageIntro>

      <Container className="mt-16 sm:mt-20">
        <FadeIn>
          <div className="flex items-center gap-4 mb-8">
            <span className="inline-flex items-center rounded-full bg-neutral-500 px-3 py-1 text-xs font-medium text-white">
              Research
            </span>
          </div>
        </FadeIn>
      </Container>

      <Container className="mt-12">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            Why this exists
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            AI has become a buzzword. Everyone claims to have it. Most do not
            know what it means. In an environment like that, the only way to
            separate signal from noise is to experiment. To build things. To
            prove ideas out before betting the house on them.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            TheOtherDomain is where that happens. Quietly, in the background,
            without fanfare. A safe space to try things that might not work.
            Because having a place to fail without consequence is how you
            eventually succeed.
          </p>
        </FadeIn>
      </Container>

      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            The value of accidents
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Penicillin was discovered by accident. The microwave oven came from
            a melted chocolate bar. Post-it notes were a failed adhesive.
            Vulcanised rubber, X-rays, safety glass. The list goes on.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            The greatest breakthroughs rarely come from following a plan. They
            come from tinkering, from curiosity, from exploring things that
            seem pointless until suddenly they are not. That is what happens
            here.
          </p>
        </FadeIn>
      </Container>

      <Container className="mt-24 sm:mt-32">
        <FadeIn>
          <h2 className="font-display text-2xl font-semibold text-neutral-950">
            What we will tell you
          </h2>
          <p className="mt-6 text-lg text-neutral-600">
            Not much. The nature of experiments is that most of them go nowhere.
            Talking about them too early invites expectation. Expectation
            invites pressure. Pressure kills creativity.
          </p>
          <p className="mt-4 text-lg text-neutral-600">
            When something interesting emerges, it will graduate to become a
            real product. Until then, we keep our heads down and keep building.
          </p>
        </FadeIn>
      </Container>

      {/* CTA Section */}
      <Container className="mt-24 sm:mt-32 mb-24">
        <FadeIn>
          <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-24 text-center">
            <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Curious?
            </h2>
            <p className="mt-4 text-lg text-neutral-300">
              If you really want to see what we are up to, you can check out
              the site directly. No promises. No polish. Just experiments.
            </p>
            <a
              href="https://theotherdomain.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Visit TheOtherDomain
            </a>
          </div>
        </FadeIn>
      </Container>

      <ContactSection />
    </RootLayout>
  )
}

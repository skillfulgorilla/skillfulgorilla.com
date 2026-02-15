import { type Metadata } from 'next'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { RootLayout } from '@/components/RootLayout'

function Values() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-32">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold tracking-wider text-white">
              What we believe
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Principles that guide how we work
            </h2>
            <p className="mt-6 text-base text-neutral-400">
              We have strong opinions about how software should be built. These
              aren't marketing statements. They're how we actually operate.
            </p>
          </div>
          <div className="mt-16">
            <GridList>
              <GridListItem title="Ship real things" invert>
                Prototypes and demos don't count. Software isn't real until it's in
                the hands of users solving actual problems.
              </GridListItem>
              <GridListItem title="AI as a tool, not a trend" invert>
                We use AI because it makes us more effective, not because it's
                fashionable. When AI doesn't help, we don't use it.
              </GridListItem>
              <GridListItem title="Small by design" invert>
                We don't want to scale. A small team of senior people can move
                faster and make better decisions than a large team ever could.
              </GridListItem>
            </GridList>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'A boutique AI-native studio shipping practical products that solve real-world problems.',
}

export default async function About() {
  return (
    <RootLayout>
      <PageIntro eyebrow="About us" title="A product studio, not an agency">
        <p>
          SkillfulGorilla builds and operates software products. We're not for
          hire. We build things we believe in and ship them to real users.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            We're based in Northern Ireland, working at the intersection of AI
            and practical software. Our products serve real needs, from property
            search to community services, built with modern technology and
            operated with care.
          </p>
          <p>
            We're deliberately small. No account managers, no project managers,
            no layers between the people who design and the people who build.
            The same people do both, which means fewer handoffs, faster
            decisions, and better products.
          </p>
          <p>
            AI is part of how we work, not just what we build. It makes us
            faster without cutting corners. When we say AI-native, we mean it's
            embedded in our process, from research to development to deployment.
          </p>
        </div>
      </PageIntro>

      <Container className="mt-16">
        <FadeIn>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="border-t border-neutral-200 pt-8">
              <p className="font-display text-4xl font-semibold text-neutral-950">
                4
              </p>
              <p className="mt-2 text-sm text-neutral-600">Live products</p>
            </div>
            <div className="border-t border-neutral-200 pt-8">
              <p className="font-display text-4xl font-semibold text-neutral-950">
                NI
              </p>
              <p className="mt-2 text-sm text-neutral-600">Based in Northern Ireland</p>
            </div>
            <div className="border-t border-neutral-200 pt-8">
              <p className="font-display text-4xl font-semibold text-neutral-950">
                AI-native
              </p>
              <p className="mt-2 text-sm text-neutral-600">From day one</p>
            </div>
          </div>
        </FadeIn>
      </Container>

      <Values />

      <ContactSection />
    </RootLayout>
  )
}

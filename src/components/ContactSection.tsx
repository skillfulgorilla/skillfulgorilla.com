import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'

export function ContactSection() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="rounded-4xl bg-neutral-950 px-6 py-20 sm:px-12 sm:py-32">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-medium text-balance text-white sm:text-4xl">
              Have a meaningful problem?
            </h2>
            <p className="mt-4 text-neutral-400">
              We work best with people who have real problems worth solving.
              If that's you, let's talk.
            </p>
            <div className="mt-6 flex">
              <Button href="/contact" invert>
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}

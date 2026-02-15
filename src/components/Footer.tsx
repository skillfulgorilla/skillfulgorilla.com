import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Logo } from '@/components/Logo'
const navigation = [
  {
    title: 'Products',
    links: [
      { title: 'Catch', href: '/products/catch' },
      { title: 'Funerals NI', href: '/products/funerals-ni' },
      { title: 'SearchForAProperty', href: '/products/search-for-a-property' },
      { title: 'TheOtherDomain', href: '/products/the-other-domain' },
    ],
  },
  {
    title: 'Company',
    links: [
      { title: 'About', href: '/about' },
      { title: 'Research', href: '/research' },
      { title: 'Contact', href: '/contact' },
    ],
  },
]

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8">
        {navigation.map((section, sectionIndex) => (
          <li key={sectionIndex}>
            <div className="font-display text-sm font-semibold tracking-wider text-neutral-950">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-neutral-700">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="mt-4">
                  <Link
                    href={link.href}
                    className="transition hover:text-neutral-950"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="mt-24 w-full sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex flex-col lg:items-end lg:justify-end">
            <p className="font-display text-sm font-semibold tracking-wider text-neutral-950">
              Innovate. Build. Ship.
            </p>
            <p className="mt-4 text-sm text-neutral-600">
              A boutique AI-native studio shipping practical products.
            </p>
          </div>
        </div>
        <div className="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-neutral-950/10 pt-12">
          <Link href="/" aria-label="Home">
            <Logo className="h-8" fillOnHover />
          </Link>
          <p className="text-sm text-neutral-700">
            © SkillfulGorilla {new Date().getFullYear()}
          </p>
        </div>
      </FadeIn>
    </Container>
  )
}

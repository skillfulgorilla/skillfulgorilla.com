'use client'

import { useActionState } from 'react'
import { FadeIn } from '@/components/FadeIn'
import { sendContactEmail } from './actions'

function TextInput({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'input'> & { label: string }) {
  return (
    <div className="group relative z-0 transition-all focus-within:z-10">
      <input
        type="text"
        {...props}
        placeholder=" "
        className="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition focus:border-neutral-950 focus:outline-none focus:ring-neutral-950/5"
      />
      <label
        htmlFor={props.id}
        className="pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950 peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-neutral-950"
      >
        {label}
      </label>
    </div>
  )
}

function TextArea({
  label,
  ...props
}: React.ComponentPropsWithoutRef<'textarea'> & { label: string }) {
  return (
    <div className="group relative z-0 transition-all focus-within:z-10">
      <textarea
        {...props}
        placeholder=" "
        className="peer block w-full border border-neutral-300 bg-transparent px-6 pt-12 pb-4 text-base/6 text-neutral-950 ring-4 ring-transparent transition focus:border-neutral-950 focus:outline-none focus:ring-neutral-950/5"
      />
      <label
        htmlFor={props.id}
        className="pointer-events-none absolute top-8 left-6 origin-left text-base/6 text-neutral-500 transition-all duration-200 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-neutral-950 peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:scale-75 peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-neutral-950"
      >
        {label}
      </label>
    </div>
  )
}

type FormState = { success: boolean; error?: string } | null

async function submitForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  return sendContactEmail(formData)
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitForm, null)

  if (state?.success) {
    return (
      <FadeIn>
        <div className="rounded-2xl bg-neutral-950 px-6 py-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-white">
            Message sent
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Thanks for reaching out. We'll get back to you soon.
          </p>
        </div>
      </FadeIn>
    )
  }

  return (
    <FadeIn>
      <form action={formAction}>
        <h2 className="font-display text-base font-semibold text-neutral-950">
          Get in touch
        </h2>
        {/* Honeypot field - hidden from humans, bots will fill it */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input
            type="text"
            name="website"
            id="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="isolate mt-6 -space-y-px rounded-2xl bg-white/50">
          <TextInput label="Name" name="name" id="name" autoComplete="name" />
          <TextInput
            label="Email"
            type="email"
            name="email"
            id="email"
            autoComplete="email"
          />
          <TextInput
            label="Company"
            name="company"
            id="company"
            autoComplete="organization"
          />
          <TextInput
            label="Phone"
            type="tel"
            name="phone"
            id="phone"
            autoComplete="tel"
          />
          <TextArea label="Message" name="message" id="message" rows={6} />
        </div>

        {state?.error && (
          <p className="mt-4 text-sm text-red-600">{state.error}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-10 inline-flex items-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {isPending ? 'Sending...' : 'Send message'}
        </button>
      </form>
    </FadeIn>
  )
}

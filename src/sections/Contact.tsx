import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react'
import { useActionState } from 'react'
import { contactInfo } from '../data/contactInfo.ts'
import { cn } from '../lib/cn.ts'

type Fields = {
  name: string
  email: string
  subject: string
  message: string
}

type FormState = {
  status: 'idle' | 'success' | 'error'
  message: string
  fields: Fields
}

const emptyFields: Fields = { name: '', email: '', subject: '', message: '' }

const initialState: FormState = {
  status: 'idle',
  message: '',
  fields: emptyFields,
}

const fieldClasses =
  'w-full rounded-xl border border-ink-muted bg-surface px-4 py-3 text-sm placeholder:text-ink-muted dark:border-line-strong'

async function sendMessage(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const read = (key: string) => String(formData.get(key) ?? '')
  const fields: Fields = {
    name: read('name'),
    email: read('email'),
    subject: read('subject'),
    message: read('message'),
  }

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, company: read('company') }),
    })

    if (response.ok) {
      return {
        status: 'success',
        message: "Thanks! Your message was sent. I'll get back to you soon.",
        fields: emptyFields,
      }
    }

    const data: { error?: string } = await response.json().catch(() => ({}))
    return {
      status: 'error',
      message: data.error ?? 'Something went wrong. Please try again.',
      fields,
    }
  } catch {
    return {
      status: 'error',
      message:
        'Could not reach the server. Check your connection and try again.',
      fields,
    }
  }
}

function Contact() {
  const [state, formAction, isPending] = useActionState(
    sendMessage,
    initialState,
  )

  return (
    <section id="contact" className="px-4 py-16 md:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-aos="fade-up" className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-label uppercase">
                <span aria-hidden="true" className="h-0.5 w-6 bg-charcoal" />
                Contact me
              </p>
              <h2 className="text-3xl leading-tight font-bold md:text-4xl lg:text-5xl">
                Let's Work Together
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Have an opportunity, a project or just a question? Send me a
              message — I'd love to hear from you.
            </p>
          </div>

          <p className="flex items-center gap-2 self-start rounded-full bg-surface-2 px-3.5 py-2 text-sm font-medium">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-current"
            />
            Open to opportunities
          </p>

          <ul className="flex flex-col gap-5">
            {contactInfo.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                  className="group flex w-fit max-w-full items-center gap-4 rounded-xl"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-tile text-graphite-0 transition group-hover:opacity-90 group-active:scale-95">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-xs text-label">{label}</span>
                    <span className="font-medium wrap-break-word underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-ink">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="flex flex-col gap-6 self-start rounded-3xl bg-surface-2 p-6 md:p-8"
        >
          <h3
            id="contact-form-title"
            className="text-xl leading-snug font-semibold md:text-2xl"
          >
            Send a Message
          </h3>

          <form
            action={formAction}
            aria-labelledby="contact-form-title"
            className="grid gap-5 md:grid-cols-2"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={100}
                pattern="[\p{L}\p{M}][\p{L}\p{M} .'\-]*"
                title="Use letters only. Spaces, hyphens, apostrophes and periods are allowed."
                autoComplete="name"
                placeholder="Your name"
                defaultValue={state.fields.name}
                className={fieldClasses}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                defaultValue={state.fields.email}
                className={fieldClasses}
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="contact-subject" className="text-sm font-medium">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                placeholder="What's this about?"
                defaultValue={state.fields.subject}
                className={fieldClasses}
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="contact-message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                placeholder="Write your message..."
                defaultValue={state.fields.message}
                className={cn(fieldClasses, 'resize-y')}
              />
            </div>

            {/* Honeypot: hidden from people, so only bots fill it in */}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 md:col-span-2">
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-transparent bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-on-primary transition enabled:hover:opacity-90 enabled:active:scale-95 enabled:active:opacity-80 disabled:opacity-60"
              >
                {isPending ? 'Sending…' : 'Send Message'}
                {isPending ? (
                  <LoaderCircle
                    size={18}
                    aria-hidden="true"
                    className="animate-spin motion-reduce:animate-none"
                  />
                ) : (
                  <Send size={18} aria-hidden="true" />
                )}
              </button>

              <p
                role="status"
                className="flex items-center gap-2 text-sm text-ink-muted"
              >
                {state.status === 'success' && (
                  <CircleCheck size={18} aria-hidden="true" />
                )}
                {state.status === 'error' && (
                  <CircleAlert size={18} aria-hidden="true" />
                )}
                {state.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

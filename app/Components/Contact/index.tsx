import { BuildingOffice2Icon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline'
import type { Person, People, PersonColor } from '../../utils/people'
import Image from 'next/image'
import { salonEmail, salonPhoneDisplay, salonPhoneHref, telHref } from '../../utils/site'
import { BookingForm } from './BookingForm'

const contactCardStyles: Record<PersonColor, {
  card: string
  name: string
  role: string
  phone: string
  email: string
}> = {
  emerald: {
    card: 'from-emerald-200 to-emerald-400 hover:to-emerald-500',
    name: 'text-emerald-950',
    role: 'text-emerald-900',
    phone: 'text-emerald-950',
    email: 'text-emerald-900',
  },
  yellow: {
    card: 'from-yellow-200 to-yellow-400 hover:to-yellow-500',
    name: 'text-yellow-950',
    role: 'text-yellow-900',
    phone: 'text-yellow-950',
    email: 'text-yellow-900',
  },
}

export function ContactCardSimple({ person }: { person: Person }) {
    const styles = contactCardStyles[person.color]
    return (
        <div className={`backdrop-blur-lg shadow-lg rounded-2xl bg-linear-to-br ${styles.card} p-10 max-w-md`}>
          <div className="flex flex-row justify-between items-center gap-4">
            <h3 className={`text-base font-bold h-fit tracking-wide leading-7 ${styles.name}`}>
              {person.name}
            </h3>
            <span className={`text-xs font-medium h-fit ${styles.role}`}>{person.role}</span>
          </div>
            <dl className="mt-3 space-y-1 text-sm leading-6 text-gray-700">
            <div className="mt-1">
                <dt className="sr-only">Phone number</dt>
                <dd className={`font-semibold ${styles.phone}`}>
                  <a href={telHref(person.phone)} className="hover:underline">
                    {person.phone}
                  </a>
                </dd>
            </div>
            <div>
                <dt className="sr-only">Email</dt>
                <dd>
                <a className={`tracking-wide hover:underline ${styles.email}`} href={`mailto:${person.email}`}>
                    {person.email}
                </a>
                </dd>
            </div>
            </dl>
        </div>
    );
}

export function ContactCallout({ people }: { people: People }) {
    return (
        <div className="bg-white py-8 bg-linear-to-b from-white to-slate-200">
            <Image
              height={100}
              width={540}
              src="/break-foliage-up.png"
              className='max-h-60 px-8 max-w-full mx-auto'
              alt=""
            />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl mb-12 lg:mb-20 font-semibold tracking-tight text-slate-900 text-center">Revitalize your hair - book your appointment today!</h2>
          <div className="mx-auto max-w-2xl space-y-16 divide-y divide-gray-100">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 ">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
                {people.map((person) => (
                    <ContactCardSimple key={person.id} person={person} />
                ))}
              </div>
              <div>
                <p className="leading-7 text-gray-600 text-center">
                  Please call ahead to ensure we have time to give you the attention you deserve.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <Image
              height={100}
              width={540}
              src="/break-foliage-down.png"
              className='max-h-60 mt-4 px-8 max-w-full mx-auto'
              alt=""
          />
        </div>
      </div>
    )
}

export function ContactSection({ people }: { people: People }) {
  return (
    <div className="relative isolate bg-pattern pt-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        <div className="relative px-6 pb-8 sm:pb-20 pt-24 sm:pt-32 lg:static lg:px-8 lg:py-48">
          <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">

            <h1 className="text-3xl font-handrawn tracking-wide text-emerald-800">Book an appointment</h1>
            <p className="mt-6 text-lg leading-8 text-slate-700">
              From precision cuts to vibrant color and everything in between, we specialize in creating custom looks that reflect your unique personality and style. Call, email, or send a demo booking request and let us show you the difference our expert team can make.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={salonPhoneHref}
                className="rounded-md bg-emerald-700 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Call {salonPhoneDisplay}
              </a>
              <a
                href={`mailto:${salonEmail}`}
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-700 hover:bg-emerald-50"
              >
                Email {salonEmail}
              </a>
            </div>
            <dl className="mt-10 space-y-4 text-base leading-7 text-slate-700">
              <div className="flex gap-x-4">
                <dt className="flex-none">
                  <span className="sr-only">Address</span>
                  <BuildingOffice2Icon className="h-7 w-6 text-gray-600" aria-hidden="true" />
                </dt>
                <dd>
                  545 Mavis Island
                  <br />
                  Chicago, IL 99191
                </dd>
              </div>
              <div className="flex gap-x-4">
                <dt className="flex-none">
                  <span className="sr-only">Telephone</span>
                  <PhoneIcon className="h-7 w-6 text-gray-600" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="hover:text-emerald-800 hover:underline" href={salonPhoneHref}>
                    {salonPhoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex gap-x-4">
                <dt className="flex-none">
                  <span className="sr-only">Email</span>
                  <EnvelopeIcon className="h-7 w-6 text-gray-600" aria-hidden="true" />
                </dt>
                <dd>
                  <a className="hover:text-emerald-800 hover:underline" href={`mailto:${salonEmail}`}>
                    {salonEmail}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-10">
              <BookingForm />
            </div>
          </div>
        </div>

        <div className="relative px-6 pb-20 pt-12 sm:pt-32 lg:static lg:px-8 lg:py-48">
          <div className='mx-auto max-w-xl lg:mx-0 lg:max-w-lg flex flex-col gap-8'>
            <h2 className="sr-only">Stylists</h2>
            {people.map((person) => (
                <ContactCardSimple key={person.id} person={person} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

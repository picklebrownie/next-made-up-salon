import Link from 'next/link';
import Image from 'next/image'
import { DecorativeBlob } from '../DecorativeBlob'

const adText = 'Now offering Bridal consultations!'
const adButtonText = 'Learn More'
const heroButtonText= 'Book Now'
const heroSecondaryButtonText = 'More Services'
const addButtonLink = '/services'
const heroButtonLink = '/contact'
const heroSecondaryButtonLink = '/services'

const HeroText = () => {
    return (
         <>
            Self-care starts here at our <span className='text-yellow-800'>Made Up Salon</span>. Trust our hair care experts to prioritize your satisfaction, from consultation to finish. Book now for a transformative hair experience.
         </>
    )
}
const HeroTitle = () => {
    return (
        <>
            Revamp your look, <br/> renew your routine.
        </>
    )
}

export function Hero(){
    return (
        <div className="relative isolate overflow-hidden pt-14 lg:bg-white">
        <div className="absolute inset-0 -z-10 lg:left-1/2">
          <Image
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            src="/hero-home.webp"
            alt=""
            className="object-cover opacity-20 blur-xs lg:opacity-100 lg:blur-none"
            priority
          />
        </div>
        <DecorativeBlob
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 lg:hidden"
          innerClassName="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="relative z-10 lg:-mt-14 lg:w-full lg:max-w-2xl lg:bg-white lg:pt-14">
            <svg
              className="absolute -top-14 bottom-0 right-8 hidden h-[calc(100%+3.5rem)] w-80 translate-x-1/2 transform fill-white lg:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 90,0 50,100 0,100" />
            </svg>
            <div className="relative px-6 py-32 sm:py-36 lg:px-8 lg:py-56">
              <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
                <div className="mb-8 flex justify-center lg:mb-10 lg:justify-start">
                  <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-slate-800 ring-1 ring-slate-900/10 hover:ring-slate-900/20">
                      {adText} {' '}
                      <Link
                        className="font-semibold text-yellow-800"
                        href={addButtonLink}
                      >
                        <span className="absolute inset-0" aria-hidden="true" />
                          {adButtonText}
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                  </div>
                </div>
                <div className="text-center lg:text-left">
                  <h1 className="text-4xl font-handrawn tracking-tight text-stone-950 sm:text-6xl">
                      <HeroTitle />
                  </h1>
                  <p className="mt-6 px-8 text-lg leading-8 text-stone-800 lg:px-0 lg:text-gray-700">
                      <HeroText />
                  </p>
                  <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
                    <Link
                      className="rounded-md bg-emerald-700 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                      href={heroButtonLink}
                    >
                      {heroButtonText}
                    </Link>
                    <Link
                      className="text-sm font-semibold leading-6 text-slate-900"
                      href={heroSecondaryButtonLink}
                    >
                      {heroSecondaryButtonText} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='absolute bottom-0 h-28 w-full bg-linear-to-b from-transparent to-white lg:hidden'>
        </div>
        <DecorativeBlob
          className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)] lg:hidden"
          innerClassName="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>
    )
}

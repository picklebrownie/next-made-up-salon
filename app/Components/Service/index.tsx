import Image from "next/image"
import Link from "next/link"
import type { Service } from "../../utils/services"

function ServiceCard({
    service,
    imageOnRight = false,
}: {
    service: Service
    imageOnRight?: boolean
}) {
    return (
        <article className="grid w-full max-w-5xl grid-cols-1 gap-4 px-4 md:grid-cols-12 md:items-center md:gap-6 md:px-8">
            <div className={`relative h-64 overflow-hidden rounded-xl ring-1 ring-inset ring-gray-900/10 md:col-span-5 md:h-80 ${imageOnRight ? 'md:order-2' : ''}`}>
                <Image
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="bg-gray-50 object-cover"
                />
            </div>
            <div className={`md:col-span-7 ${imageOnRight ? 'md:order-1 md:text-end' : ''}`}>
                <h3 className="text-3xl font-handrawn leading-10 tracking-wide text-yellow-800">
                    {service.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600 md:text-base">{service.description}</p>
            </div>
        </article>
    )
}

export function ServiceCardLeft({ service }: { service: Service }) {
    return <ServiceCard service={service} />
}

export function ServiceCardRight({ service }: { service: Service }) {
    return <ServiceCard service={service} imageOnRight />
}

export function ServicesSectionHome({services} : {services: Service[]}) {
    return (
        <div className='pt-8 grid w-full'>
            <div className='bg-linear-to-b from-transparent to-emerald-50 grid pt-4'>
                <div className="relative mx-auto h-20 w-40 sm:h-32 sm:w-60 lg:h-44 lg:w-96">
                    <Image
                        fill
                        sizes="(min-width: 1024px) 384px, (min-width: 640px) 240px, 160px"
                        src="/break-comb.png"
                        className='object-contain opacity-70'
                        alt=""
                    />
                </div>
            </div>
            <div className='bg-linear-to-t from-transparent to-emerald-50 grid pb-12'>
                <h2 className='pt-8 text-center text-3xl font-handrawn tracking-wide text-yellow-800'>Featured Techniques</h2>
                <p className='mt-8 text-lg leading-8 text-gray-600 text-center px-8 lg:pt-8 max-w-2xl justify-self-center'>
                    Made Up Salon is a full-service salon, offering a wide range of services to meet your hair care needs. Here are some featured <Link href="/services" className='font-semibold text-yellow-800 underline-offset-2 hover:underline'>services</Link> we offer.
                </p>
            </div>
            <div className="mt-4 gap-y-10 lg:mt-20 grid justify-items-center">
                {services.map(function(service, i) {
                    if(i % 2 === 0) {
                        return <ServiceCardLeft key={service.id}  service={service} />
                    }  else {
                        return <ServiceCardRight key={service.id} service={service} />
                    }
                })}
            </div>
        </div>
    )
}

export function ServicesList({services}: {services: Service[]}) {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
          <h2 className="sr-only">More Services</h2>

          <div className="grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
            {services.map((service) => (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md"
              >
                <div className="relative aspect-4/3 bg-gray-200">
                  <Image
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col space-y-2 p-4 text-center bg-pattern">
                  <h3 className="text-2xl tracking-wide font-handrawn text-yellow-800">
                      {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 text-center">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    )
  }

  export function ServiceHero() {
    return (
        <div className="relative isolate overflow-hidden px-6 pt-40 pb-8 md:pt-60 lg:px-8">
            <Image
            height={800}
            width={420}
            src="/hero-services.png"
            alt=""
            className="absolute top-4 right-0 -z-10 h-full max-w-[45%] object-contain object-right opacity-10 md:top-24 md:max-w-none lg:right-8 xl:right-32"
            priority
            />
            <div className="mx-auto max-w-4xl text-center">
                <h1 className="text-4xl font-handrawn tracking-wide text-yellow-800 sm:text-5xl">Treat yourself</h1>
                <p className="text-lg tracking-wide italic text-gray-700">and your bridal party!</p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                We&apos;re excited to announce that our salon now offers <span className="font-bold text-gray-800">bridal hair and makeup services</span> for the entire bridal party! Whether you&apos;re looking for a classic updo or beachy waves, we&apos;ve got you covered. And for your bridesmaids, we offer a range of styles to suit any hair type or preference. Our makeup artists will ensure that everyone looks and feels their best, with a look that complements your wedding theme and personal style.
                </p>
            </div>
        </div>
    )
  }

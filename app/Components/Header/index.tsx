"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from 'react'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { socials } from "../../utils/socials";
import { navigation } from "../../utils/site";
import Image from 'next/image'

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const pathname = usePathname()

    return (
        <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto px-4">
          <div className="px-6 pt-6 lg:max-w-2xl lg:pl-8 lg:pr-0">
            <nav className="flex items-center justify-between lg:justify-start" aria-label="Global">
              <Link href="/" className="-m-1.5 p-1.5 pr-6">
                <span className="sr-only">Made Up Salon</span>
                <div className="relative h-20 w-20">
                  <Image
                    fill
                    sizes="80px"
                    alt="Made Up Salon"
                    src="/logo.svg"
                    priority
                  />
                </div>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700 lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              <div className="hidden lg:ml-12 lg:flex lg:gap-x-14">
                {navigation.map((item) => {
                  const current = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={current ? 'page' : undefined}
                      className={`text-sm font-semibold leading-6 ${current ? 'text-yellow-800' : 'text-gray-900'}`}
                    >
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            </nav>
          </div>
        </div>
        <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
          <div className="fixed inset-0 z-50 bg-gray-900/20" />
          <DialogPanel id="mobile-menu" className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-4 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <DialogTitle className="sr-only">Main menu</DialogTitle>
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="-m-1.5 p-1.5"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Made Up Salon</span>
                <div className="relative h-20 w-64">
                  <Image
                    fill
                    sizes="256px"
                    className="object-contain object-left"
                    src="/made-up-salon-full-logo.png"
                    alt="Made Up Salon"
                  />
                </div>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6">
                <div className="space-y-2 px-6 py-6">
                  {navigation.map((item) => {
                    const current = pathname === item.href
                    return (
                      <Link
                          className={`-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 hover:bg-gray-50 ${current ? 'bg-gray-50 text-yellow-800' : 'text-gray-900'}`}
                          href={item.href}
                          key={item.name}
                          aria-current={current ? 'page' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                      >
                          {item.name}
                      </Link>
                    )
                  })}
                </div>
                <div className="pt-6 pb-2 absolute inset-x-0 bottom-0 bg-pattern border-t border-gray-500/10">
                    <div className="flex justify-center space-x-6 md:order-2">
                        {socials.map((item) => (
                        <a key={item.name} href={item.href} className="text-gray-600 hover:text-yellow-800">
                            <span className="sr-only">{item.name}</span>
                            <item.icon className="h-6 w-6 transition ease-in-out duration-300 hover:scale-125" aria-hidden="true" />
                        </a>
                        ))}
                    </div>
                    <div className="pt-4">
                        <p className="text-center text-xs leading-5 text-gray-600">
                        Created by Kayla
                        </p>
                    </div>
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
    )
}

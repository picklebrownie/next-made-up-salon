export const siteUrl = 'https://made-up-salon.vercel.app'

export const siteName = 'Made Up Salon'

export const siteDescription = 'Renew your Doo at this Made Up Salon'

export const salonPhoneDisplay = '+1 (555) 234-5678'
export const salonPhoneHref = 'tel:+15552345678'
export const salonEmail = 'hello@example.com'

export const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
] as const

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

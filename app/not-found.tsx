import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <p className="text-sm font-semibold text-yellow-800">404</p>
      <h1 className="mt-3 text-4xl font-handrawn tracking-wide text-gray-900">This page could not be found</h1>
      <p className="mt-4 max-w-md text-lg leading-8 text-gray-600">
        The page you are looking for is not on the Made Up Salon site. Head back home to browse services or book a visit.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-emerald-700 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Back to home
      </Link>
    </div>
  )
}

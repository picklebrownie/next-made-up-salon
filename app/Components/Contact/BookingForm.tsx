"use client"

import { FormEvent, useState } from 'react'
import { people } from '../../utils/people'

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="rounded-xl bg-white/80 p-4 text-sm leading-6 text-gray-700 ring-1 ring-gray-200" role="status">
        Thanks for the demo request. This sample form does not send a real booking. Please call or email the salon to confirm an appointment.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white/80 p-5 ring-1 ring-gray-200">
      <h2 className="text-lg font-semibold text-gray-900">Request a demo appointment</h2>
      <div>
        <label htmlFor="booking-name" className="block text-sm font-medium text-gray-700">Name</label>
        <input id="booking-name" name="name" required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900" />
      </div>
      <div>
        <label htmlFor="booking-email" className="block text-sm font-medium text-gray-700">Email</label>
        <input id="booking-email" name="email" type="email" required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900" />
      </div>
      <div>
        <label htmlFor="booking-stylist" className="block text-sm font-medium text-gray-700">Preferred stylist</label>
        <select id="booking-stylist" name="stylist" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900">
          <option value="">No preference</option>
          {people.map((person) => (
            <option key={person.id} value={person.id}>{person.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="booking-notes" className="block text-sm font-medium text-gray-700">Notes</label>
        <textarea id="booking-notes" name="notes" rows={3} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900" />
      </div>
      <button
        type="submit"
        className="rounded-md bg-emerald-700 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Send demo request
      </button>
    </form>
  )
}

import type { Metadata } from "next"
import { ContactSection } from "../Components/Contact"
import { people } from "../utils/people"

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Call, email, or send a demo booking request to Made Up Salon.',
}

export default function Contact() {
    return (
        <ContactSection people={people} />
    )
}

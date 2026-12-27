export type PersonColor = 'emerald' | 'yellow'

export type Person = {
  id: string
  name: string
  role: string
  bio: string
  imageUrl: string
  imageAlt: string
  phone: string
  email: string
  color: PersonColor
}

export type People = Array<Person>

export const people: People = [
  {
    name: 'Lily',
    id: 'lily',
    role: 'Precision Cut Expert',
    phone: '+1 (555) 905-2345',
    email: 'lily@madeup.com',
    color: 'emerald',
    imageUrl: '/headshot-lily.webp',
    imageAlt: 'Lily, precision cut expert, smiling in a black top',
    bio: 'With over a decade of experience in the industry, Lily is a master of precision cuts and skilled in creating modern and classic styles alike. She has a talent for bringing out the best in every client\'s hair and loves to stay up-to-date with the latest hair trends and techniques. Lily\'s dedication to her craft shines through in every cut she delivers, making her a trusted stylist for her many loyal clients.',
  },
  {
    name: 'Rose',
    id: 'rose',
    role: 'Color Specialist',
    phone: '+1 (555) 905-3456',
    email: 'rose@madeup.com',
    color: 'yellow',
    imageUrl: '/headshot-rose.webp',
    imageAlt: 'Rose, color specialist, smiling while holding a red rose',
    bio: 'Rose is a color specialist with a keen eye for creating stunning color transformations. She has a passion for experimenting with different shades and techniques, from subtle highlights to bold, fashion-forward hues. With years of experience under her belt, Rose has honed her skills to deliver flawless color results every time. Her commitment to her clients and love for her craft make her an invaluable member of the Lily and Rose team.',
  },
]

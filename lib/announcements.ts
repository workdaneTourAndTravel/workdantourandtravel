// Home page announcements. To add one: add an entry here, then add its text to
// lib/i18n/announcements.ts (English and Amharic) under the same `id`.
// Remove an entry (or set `active: false`) when it is no longer open.

export type Announcement = {
  id: string
  type: "vacancy" | "news"
  active: boolean
  image: string
  /** Number of qualification lines in the i18n file (ann.<id>.q1 ... qN). */
  qualifications: number
  contact?: {
    email: string
    telegram: string // handle without the @
    whatsapp: string // digits only, with country code
    whatsappLabel: string
  }
}

export const announcements: Announcement[] = [
  {
    id: "seniorTravelOfficer",
    type: "vacancy",
    active: true,
    image: "/announcements/senior-travel-services-officer.jpg",
    qualifications: 5,
    contact: {
      email: "workdaneuae@gmail.com",
      telegram: "workdan1",
      whatsapp: "971509064877",
      whatsappLabel: "+971 50 906 4877",
    },
  },
]

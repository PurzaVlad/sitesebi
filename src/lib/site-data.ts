import { unstable_cache } from 'next/cache'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'

import type { Media, Property, SiteSetting, TeamMember } from '@/payload-types'
import { publishedOnly } from '@/collections/Properties'
import config from '@/payload.config'
import { adamProfile, agencyContact, agencyIdentity, sebastianProfile } from './agency'
import { rebsEnabled } from './rebs'
import { loadRebsListings } from './rebs-listings'

export type Listing = Omit<Property, 'images' | 'agent' | 'currency'> & {
  currency?: 'EUR' | 'RON' | 'USD' | null
  zeroCommission?: boolean
  /** Public reference shown on the page, e.g. CP3456893 from REBS. */
  reference: string
  /** Locality and, inside Timișoara, the neighbourhood; they feed the location filter. */
  city?: string | null
  zone?: string | null
  cover: string
  gallery: string[]
  agent?: Agent | null
  detailGroups?: { title: string; rows: { label: string; value: string }[] }[]
  featureGroups?: { title: string; items: string[] }[]
  videoUrl?: string | null
  virtualTourUrl?: string | null
  /** Set for listings that come from the REBS CRM; used to link viewings and leads back to it. */
  crm?: { propertyId: number; agentId: number | null; propertyType: number }
}

export type Agent = Omit<TeamMember, 'photo'> & { photoUrl: string }

const now = new Date().toISOString()

export const defaultSettings: SiteSetting = {
  id: 0,
  agencyName: agencyIdentity.brand,
  city: 'Timișoara',
  ...agencyContact,
  address: null,
  heroTitle: 'Locul potrivit se simte ca acasă.',
  heroSubtitle: 'Proprietăți atent selectate în Timișoara și împrejurimi, prezentate clar și fără presiune.',
}

export const demoAgents: Agent[] = [
  {
    id: -1,
    ...sebastianProfile,
    photoUrl: '/images/sebastian-hepes.jpg',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: -2,
    ...adamProfile,
    photoUrl: '/images/adam-mihai-portrait.jpg',
    createdAt: now,
    updatedAt: now,
  },
]

const demoListingData: Omit<Listing, 'reference'>[] = [
  {
    id: -1,
    title: 'Vilă contemporană cu grădină matură',
    slug: 'vila-contemporana-dumbravita',
    transaction: 'sale',
    propertyType: 'house',
    status: 'available',
    price: 389000,
    currency: 'EUR',
    location: 'Dumbrăvița, Timiș',
    shortDescription: 'Arhitectură curată, lumină naturală și o grădină gândită pentru seri liniștite în familie.',
    description: 'O casă atent proiectată pentru viața de zi cu zi: zone de zi ample, bucătărie deschisă, dormitoare bine proporționate și legătură firească între interior și grădină. Finisajele sunt neutre și durabile, iar zona oferă acces rapid către oraș.',
    area: 186,
    landArea: 520,
    rooms: 5,
    bathrooms: 3,
    yearBuilt: 2024,
    energyClass: 'A',
    features: [{ feature: 'Încălzire în pardoseală' }, { feature: 'Terasă acoperită' }, { feature: 'Două locuri de parcare' }, { feature: 'Sistem smart home' }],
    featured: true,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
    cover: '/images/property-villa.jpg',
    gallery: ['/images/property-villa.jpg', '/images/property-house.jpg', '/images/property-apartment.jpg'],
    agent: demoAgents[0],
  },
  {
    id: -2,
    title: 'Apartament luminos lângă Parcul Botanic',
    slug: 'apartament-parcul-botanic',
    transaction: 'sale',
    propertyType: 'apartment',
    status: 'available',
    price: 164000,
    currency: 'EUR',
    location: 'Cetate, Timișoara',
    shortDescription: 'Un apartament echilibrat, renovat complet, la câteva minute de centrul orașului.',
    description: 'Situat într-o clădire bine întreținută, apartamentul combină detaliile clasice cu o amenajare contemporană. Zona de zi este generoasă, dormitoarele sunt retrase, iar parcul și centrul sunt la distanță de mers pe jos.',
    area: 78,
    rooms: 3,
    bathrooms: 2,
    floor: '2 / 4',
    yearBuilt: 1986,
    energyClass: 'B',
    features: [{ feature: 'Renovat complet' }, { feature: 'Balcon' }, { feature: 'Boxă la subsol' }, { feature: 'Aer condiționat' }],
    featured: true,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
    cover: '/images/property-apartment.jpg',
    gallery: ['/images/property-apartment.jpg', '/images/property-penthouse.jpg'],
    agent: demoAgents[1],
  },
  {
    id: -3,
    title: 'Penthouse cu terasă panoramică',
    slug: 'penthouse-terasa-torontalului',
    transaction: 'sale',
    propertyType: 'penthouse',
    status: 'reserved',
    price: 278000,
    currency: 'EUR',
    location: 'Torontalului, Timișoara',
    shortDescription: 'Spații deschise, terasă de 64 m² și vedere amplă peste nordul orașului.',
    description: 'Un penthouse aerisit, cu o zonă de zi concepută în jurul terasei și ferestre ample pe două orientări. Proprietatea se vinde complet finisată și include două locuri de parcare.',
    area: 112,
    rooms: 4,
    bathrooms: 2,
    floor: '7 / 7',
    yearBuilt: 2023,
    energyClass: 'A',
    features: [{ feature: 'Terasă 64 m²' }, { feature: 'Lift' }, { feature: 'Două parcări' }, { feature: 'Vedere panoramică' }],
    featured: true,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
    cover: '/images/property-penthouse.jpg',
    gallery: ['/images/property-penthouse.jpg', '/images/property-apartment.jpg'],
    agent: demoAgents[1],
  },
  {
    id: -4,
    title: 'Casă calmă, aproape de Pădurea Verde',
    slug: 'casa-padurea-verde',
    transaction: 'rent',
    propertyType: 'house',
    status: 'available',
    price: 1350,
    currency: 'EUR',
    location: 'Ghiroda, Timiș',
    shortDescription: 'Casă mobilată, cu birou separat și curte privată, disponibilă imediat.',
    description: 'Potrivită pentru o familie care își dorește apropiere de natură și acces bun către oraș. Casa este mobilată complet, are o zonă de lucru separată și o curte ușor de întreținut.',
    area: 148,
    landArea: 390,
    rooms: 4,
    bathrooms: 2,
    yearBuilt: 2021,
    energyClass: 'A',
    features: [{ feature: 'Complet mobilată' }, { feature: 'Birou separat' }, { feature: 'Curte privată' }, { feature: 'Disponibilă imediat' }],
    featured: false,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
    cover: '/images/property-house.jpg',
    gallery: ['/images/property-house.jpg', '/images/property-villa.jpg'],
    agent: demoAgents[1],
  },
]

const localReference = (id: number) => `LC-${String(Math.abs(id)).padStart(4, '0')}`

export const demoListings: Listing[] = demoListingData.map((listing) => ({ ...listing, reference: localReference(listing.id) }))

function mediaUrl(value: number | Media | null | undefined, size?: 'card' | 'thumbnail') {
  if (!value || typeof value === 'number') return null
  return (size && value.sizes?.[size]?.url) || value.url || null
}

const localPhotos: Record<string, string> = {
  [sebastianProfile.name]: '/images/sebastian-hepes.jpg',
  [adamProfile.name]: '/images/adam-mihai-portrait.jpg',
}

function mapAgent(agent: TeamMember): Agent {
  return {
    ...agent,
    // Keep the portrait's original framing; square CMS thumbnails can crop the face.
    photoUrl: mediaUrl(agent.photo) || localPhotos[agent.name] || '',
  }
}

function mapProperty(property: Property): Listing {
  const gallery = (property.images || [])
    .map((image) => mediaUrl(image))
    .filter((url): url is string => Boolean(url))

  return {
    ...property,
    reference: localReference(property.id),
    cover: (property.images || []).map((image) => mediaUrl(image, 'card')).find(Boolean) || gallery[0] || '/images/property-villa.jpg',
    gallery: gallery.length ? gallery : ['/images/property-villa.jpg'],
    agent: property.agent && typeof property.agent === 'object' ? mapAgent(property.agent) : null,
  }
}

export const getSettings = unstable_cache(async () => {
  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    return {
      ...defaultSettings,
      ...settings,
      agencyName: settings.agencyName === 'LC Estate Partners' ? agencyIdentity.brand : settings.agencyName || defaultSettings.agencyName,
      address: settings.address === 'Str. Eugeniu de Savoya 12, Timișoara' ? null : settings.address,
    }
  } catch {
    return defaultSettings
  }
}, ['site-settings'], { revalidate: 60 })

async function loadListings(draft: boolean) {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'properties',
      depth: 2,
      limit: 100,
      sort: '-publishedAt',
      draft,
      where: draft ? undefined : publishedOnly,
    })
    return result.docs.length ? result.docs.map(mapProperty) : demoListings
  } catch {
    return demoListings
  }
}

const getPublishedListings = unstable_cache(() => loadListings(false), ['properties'], { revalidate: 30 })

const phoneKey = (phone?: string | null) => (phone || '').replace(/\D/g, '').slice(-9)

// Prefer the site's own team profile (curated photo and bio) for the agent REBS assigns.
function withTeamProfile(agent: Agent | null | undefined, team: Agent[]) {
  if (!agent) return agent
  const local = team.find((member) =>
    (phoneKey(member.phone) && phoneKey(member.phone) === phoneKey(agent.phone)) ||
    member.name.localeCompare(agent.name, 'ro', { sensitivity: 'base' }) === 0)
  return local ? { ...local, phone: agent.phone || local.phone } : agent
}

// The last good CRM copy, so a REBS outage never empties the site.
let lastRebsListings: Listing[] | null = null

async function getRebsListings() {
  try {
    const [listings, team] = await Promise.all([loadRebsListings(), getAgents()])
    lastRebsListings = listings.map((listing) => ({ ...listing, agent: withTeamProfile(listing.agent, team) }))
  } catch (error) {
    console.error('[REBS] Proprietățile nu au putut fi încărcate:', error)
  }
  return lastRebsListings || []
}

// Draft mode is only enabled through /api/preview, which requires an admin session.
export async function getListings() {
  // Reading draft mode also keeps listing pages dynamic, so they always reflect the latest cached CRM data.
  const { isEnabled } = await draftMode()
  if (rebsEnabled) return getRebsListings()
  return isEnabled ? loadListings(true) : getPublishedListings()
}

// Old links keep working after a title change, because the CRM reference ends every slug.
export function findListing(listings: Listing[], slug: string) {
  const exact = listings.find((item) => item.slug === slug)
  if (exact) return exact
  const reference = slug.match(/-(cp\d+)(-inchiriere)?$/i)
  if (!reference) return undefined
  const rent = Boolean(reference[2])
  return listings.find((item) => item.reference.toLowerCase() === reference[1].toLowerCase() && (item.transaction === 'rent') === rent)
    || listings.find((item) => item.reference.toLowerCase() === reference[1].toLowerCase())
}

export const getAgents = unstable_cache(async () => {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'team-members',
      depth: 1,
      limit: 50,
      sort: 'order',
      where: { active: { equals: true } },
    })

    if (!result.docs.length) return demoAgents

    return result.docs.map(mapAgent)
  } catch {
    return demoAgents
  }
}, ['team-members'], { revalidate: 60 })

const currencySymbol = (currency: Listing['currency']) => (currency === 'RON' ? 'lei' : currency === 'USD' ? '$' : '€')

export function formatPrice(property: Pick<Listing, 'price' | 'currency' | 'transaction'>) {
  const formatted = new Intl.NumberFormat('ro-RO').format(property.price)
  const suffix = property.transaction === 'rent' ? ' / lună' : ''
  return `${formatted} ${currencySymbol(property.currency)}${suffix}`
}

export function formatPricePerArea(property: Pick<Listing, 'price' | 'currency' | 'transaction' | 'area'>) {
  if (property.transaction !== 'sale' || !property.area) return null
  const formatted = new Intl.NumberFormat('ro-RO').format(Math.round(property.price / property.area))
  return `${formatted} ${currencySymbol(property.currency)} / m²`
}

export type LocationOption = { value: string; label: string; detail?: string }

const plainText = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

// Listings without explicit city/zone (CMS or demo data) use "Zonă, Localitate" from the location text.
function placeOf(listing: Listing) {
  if (listing.city) return { city: listing.city, zone: listing.zone || null }
  const parts = listing.location.split(',').map((part) => part.trim()).filter(Boolean)
  const last = parts[parts.length - 1] || ''
  // "Dumbrăvița, Timiș" names the county last; "Cetate, Timișoara" names a neighbourhood first.
  if (/^timi[sș]$/i.test(last)) return { city: parts[0], zone: null }
  return { city: last, zone: parts.length > 1 ? parts[0] : null }
}

export function matchesLocation(listing: Listing, value: string) {
  const wanted = plainText(value)
  const { city, zone } = placeOf(listing)
  return plainText(city) === wanted || (zone ? plainText(zone) === wanted : false)
}

const countLabel = (count: number) => `${count} ${count === 1 ? 'proprietate' : 'proprietăți'}`

// Timișoara is split into its neighbourhoods; every other locality is one option.
export function getLocationOptions(listings: Listing[]): LocationOption[] {
  const cities = new Map<string, number>()
  const zones = new Map<string, number>()
  for (const listing of listings) {
    const { city, zone } = placeOf(listing)
    if (!city) continue
    cities.set(city, (cities.get(city) || 0) + 1)
    if (zone && plainText(city) === 'timisoara') zones.set(zone, (zones.get(zone) || 0) + 1)
  }
  const byName = (a: [string, number], b: [string, number]) => a[0].localeCompare(b[0], 'ro')
  const timisoara = [...cities].find(([city]) => plainText(city) === 'timisoara')
  return [
    ...(timisoara ? [{ value: timisoara[0], label: 'Timișoara', detail: `Toate zonele · ${countLabel(timisoara[1])}` }] : []),
    ...[...zones].sort(byName).map(([zone, count]) => ({ value: zone, label: zone, detail: `Timișoara · ${countLabel(count)}` })),
    ...[...cities].filter(([city]) => city !== timisoara?.[0]).sort(byName).map(([city, count]) => ({ value: city, label: city, detail: `Împrejurimi · ${countLabel(count)}` })),
  ]
}

export function getSimilarListings(listings: Listing[], property: Listing, count = 3) {
  const candidates = listings.filter((item) => item.id !== property.id && item.transaction === property.transaction)
  // Same property type first, then the closest price.
  return candidates
    .sort((a, b) =>
      Number(b.propertyType === property.propertyType) - Number(a.propertyType === property.propertyType) ||
      Math.abs(a.price - property.price) - Math.abs(b.price - property.price))
    .slice(0, count)
}

export const typeLabels: Record<Listing['propertyType'], string> = {
  apartment: 'Apartament',
  house: 'Casă / Vilă',
  penthouse: 'Penthouse',
  land: 'Teren',
  commercial: 'Spațiu comercial',
}

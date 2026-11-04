import { ArrowUpRight, Camera, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { agencyIdentity } from '@/lib/agency'
import type { SiteSetting } from '@/payload-types'
import { Logo } from './Logo'

export function Footer({ settings }: { settings: SiteSetting }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <Logo light />
          <p>Imobiliare explicate simplu. Proprietăți atent selectate, consultanță onestă și timp pentru decizia ta.</p>
        </div>
        <div>
          <h3>Explorează</h3>
          <Link href="/proprietati">Proprietăți</Link>
          <Link href="/credit">Credit</Link>
          <Link href="/echipa">Echipa</Link>
          <Link href="/#servicii">Servicii</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${(settings.phone || '').replace(/\s/g, '')}`}><Phone size={15} />{settings.phone}</a>
          {settings.whatsapp && <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp</a>}
          <a href={`mailto:${settings.email}`}><Mail size={15} />{settings.email}</a>
          {settings.address && <span><MapPin size={15} />{settings.address}</span>}
          <span><MapPin size={15} />Sediu social · {agencyIdentity.registeredOffice}</span>
        </div>
        <div className="footer-cta">
          <h3>Ai o proprietate?</h3>
          <p>Primești o evaluare realistă și un plan clar de promovare.</p>
          <Link href="/contact?tip=evaluare#formular-contact">Solicită o evaluare <ArrowUpRight size={17} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {agencyIdentity.legalName} · CUI {agencyIdentity.taxId} · Reg. Com. {agencyIdentity.registrationNumber}</span>
        <div>
          <Link href="/politica-confidentialitate">Confidențialitate</Link>
          <a href="https://anpc.ro/">ANPC</a>
          <a href="https://reclamatiisal.anpc.ro/">
            <Image
              className="footer-sal"
              src="/images/anpc-sal.png"
              alt="ANPC — Soluționarea alternativă a litigiilor"
              width={250}
              height={50}
              unoptimized
            />
          </a>
          {settings.instagram && <a href={settings.instagram} aria-label="Instagram"><Camera size={16} /></a>}
        </div>
      </div>
    </footer>
  )
}

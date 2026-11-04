import { CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { agencyIdentity } from '@/lib/agency'
import { getSettings } from '@/lib/site-data'

export const metadata = { title: 'Contact' }

type SearchParams = Promise<{ tip?: string; proprietate?: string; id?: string; trimis?: string }>

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const [settings, params] = await Promise.all([getSettings(), searchParams])
  const isValuation = params.tip === 'evaluare'
  const questionSource = params.proprietate ? 'property' : 'contact'
  const defaultSource = isValuation ? 'valuation' : questionSource
  const prefilledMessage = params.proprietate ? `Bună ziua, mă interesează proprietatea „${params.proprietate}”. Aș dori mai multe detalii.` : ''

  return (
    <>
      <Header settings={settings} current="/contact" />
      <section className="contact-page">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="eyebrow">Suntem aproape</span>
            <h1>{isValuation ? 'Hai să vedem cât valorează proprietatea ta.' : 'Începem cu o conversație simplă.'}</h1>
            <p>{isValuation ? 'Trimite-ne câteva informații. Te contactăm pentru o evaluare realistă, fără obligații.' : 'Scrie-ne ce cauți sau ce vrei să vinzi. Revenim cu întrebările potrivite, fără discursuri de vânzare.'}</p>
            <div className="contact-details">
              <a href={`tel:${(settings.phone || '').replace(/\s/g, '')}`}><Phone /><span><small>Telefon</small><strong>{settings.phone}</strong></span></a>
              <a href={`mailto:${settings.email}`}><Mail /><span><small>E-mail</small><strong>{settings.email}</strong></span></a>
              {settings.address && <div><MapPin /><span><small>Birou</small><strong>{settings.address}</strong></span></div>}
              <div><MapPin /><span><small>Sediu social</small><strong>{agencyIdentity.registeredOffice}</strong></span></div>
              <div><Clock3 /><span><small>Program</small><strong>Luni–Vineri, 09:00–18:00</strong></span></div>
            </div>
            <a className="whatsapp-link" href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Preferi WhatsApp? Scrie-ne aici.</a>
          </div>
          <div id="formular-contact" className="contact-form-wrap">
            {params.trimis === 'da' ? (
              <div className="form-success"><CheckCircle2 /><span className="eyebrow">Mesaj trimis</span><h2>Mulțumim. Revenim cât mai curând.</h2><p>Solicitarea ta este deja în panoul echipei. Echipa te va contacta în legătură cu solicitarea.</p></div>
            ) : (
              <form key={defaultSource + ':' + (params.id || '')} className="contact-form" action="/api/contact" method="post">
                {params.id && <input type="hidden" name="propertyId" value={params.id} />}
                <label className="hidden-field">Nu completa acest câmp<input name="website" tabIndex={-1} autoComplete="off" /></label>
                <fieldset className="credit-purpose">
                  <legend>Ce te interesează? *</legend>
                  <label>
                    <input type="radio" name="source" value={questionSource} defaultChecked={defaultSource === questionSource} required />
                    <span>{params.proprietate ? 'Întrebare despre anunț' : 'Întrebare'}</span>
                  </label>
                  <label>
                    <input type="radio" name="source" value="valuation" defaultChecked={defaultSource === 'valuation'} />
                    <span>Evaluarea unei proprietăți</span>
                  </label>
                </fieldset>
                <div className="form-row"><label><span>Nume și prenume *</span><input name="name" required autoComplete="name" placeholder="Cum te numești?" /></label><label><span>Telefon *</span><input name="phone" required type="tel" autoComplete="tel" placeholder="07xx xxx xxx" /></label></div>
                <label><span>E-mail</span><input name="email" type="email" autoComplete="email" placeholder="nume@email.ro" /></label>
                <label><span>Mesaj *</span><textarea name="message" required rows={6} defaultValue={prefilledMessage} placeholder="Scrie întrebarea ta sau câteva detalii despre proprietatea pe care vrei să o evaluăm." /></label>
                <label className="checkbox-label"><input type="checkbox" required /><span>Sunt de acord ca datele mele să fie folosite pentru a fi contactat în legătură cu această solicitare.</span></label>
                <small>Folosim datele de contact și mesajul ca să îți răspundem sau să discutăm evaluarea solicitată. <a className="form-privacy-link" href="/politica-confidentialitate" target="_blank" rel="noreferrer" aria-label="Politica de confidențialitate (se deschide într-o filă nouă)">Politica de confidențialitate</a></small>
                <button className="button button--accent" type="submit"><span>Trimite mesajul</span><Send size={17} /></button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  )
}

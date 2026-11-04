import { ArrowRight, CheckCircle2, Phone } from 'lucide-react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { creditTopics } from '@/lib/credit'
import { getSettings } from '@/lib/site-data'

export const metadata = { title: 'Credit imobiliar' }

type SearchParams = Promise<{ trimis?: string; eroare?: string }>

export default async function CreditPage({ searchParams }: { searchParams: SearchParams }) {
  const [settings, params] = await Promise.all([getSettings(), searchParams])

  return (
    <>
      <Header settings={settings} current="/credit" />
      <section className="contact-page credit-page">
        <div className="container contact-grid">
          <div className="contact-copy credit-copy">
            <span className="eyebrow">Credit imobiliar</span>
            <h1>Hai să discutăm despre finanțare.</h1>
            <p>Lasă-ne datele de contact și revenim cu un telefon ca să discutăm ce informații îți sunt utile și care pot fi următorii pași.</p>
            <a className="whatsapp-link" href={`tel:${(settings.phone || '').replace(/\s/g, '')}`}><Phone size={18} /> Preferi să discutăm direct? Sună-ne.</a>
          </div>
          <div className="contact-form-wrap">
            {params.trimis === 'da' ? (
              <div className="form-success"><CheckCircle2 /><span className="eyebrow">Solicitare înregistrată</span><h2>Mulțumim. Te contactăm.</h2><p>Am primit datele tale pentru discuția despre finanțare.</p></div>
            ) : (
              <form className="contact-form" action="/api/credit" method="post">
                <label className="hidden-field">Nu completa acest câmp<input name="website" tabIndex={-1} autoComplete="off" /></label>
                {params.eroare && <p className="form-error" role="alert">Verifică numele și numărul de telefon.</p>}
                <div className="form-row"><label><span>Nume și prenume *</span><input name="name" required autoComplete="name" placeholder="Cum te numești?" /></label><label><span>Telefon *</span><input name="phone" required type="tel" autoComplete="tel" placeholder="07xx xxx xxx" /></label></div>
                <label><span>E-mail</span><input name="email" type="email" autoComplete="email" placeholder="nume@email.ro" /></label>
                <fieldset className="credit-purpose">
                  <legend>Ce te interesează? (opțional)</legend>
                  {creditTopics.map(({ value, label }) => (
                    <label key={value}><input type="radio" name="purpose" value={value} /><span>{label}</span></label>
                  ))}
                </fieldset>
                <small>Folosim datele pentru a te contacta în legătură cu această solicitare. <a className="form-privacy-link" href="/politica-confidentialitate" target="_blank" rel="noreferrer" aria-label="Politica de confidențialitate (se deschide într-o filă nouă)">Politica de confidențialitate</a></small>
                <button className="button button--accent" type="submit"><span>Cere să fii contactat</span><ArrowRight size={18} /></button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  )
}

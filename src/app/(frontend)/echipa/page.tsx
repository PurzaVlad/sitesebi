import { ArrowRight, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

import { AgentPhoto } from '@/components/AgentPhoto'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getAgents, getSettings } from '@/lib/site-data'

export const metadata = { title: 'Echipa' }

export default async function TeamPage() {
  const [settings, agents] = await Promise.all([getSettings(), getAgents()])

  return (
    <>
      <Header settings={settings} current="/echipa" />
      <section className="page-hero page-hero--team">
        <div className="container team-hero-grid">
          <div><span className="eyebrow">Oameni, nu agenți de vânzări</span><h1>Nu plimbăm acte, închidem tranzacții.</h1></div>
          <div><p>Suntem o echipă dinamică, orientată spre performanță și soluții rapide. Aici primești strategii de marketing moderne, reprezentare puternică în negocieri și un consultant care luptă pentru obiectivul tău.</p></div>
        </div>
      </section>
      <section className="section team-section">
        <div className="container team-grid">
          {agents.map((agent) => (
            <article className="team-card" key={agent.id}>
              <AgentPhoto name={agent.name} src={agent.photoUrl} className="team-card__photo" sizes="(max-width: 800px) 100vw, 48vw" />
              <div className="team-card__copy"><span>{agent.role}</span><h2>{agent.name}</h2><p>{agent.bio}</p><div className="team-card__contacts">{agent.phone && <a href={`tel:${agent.phone.replace(/\s/g, '')}`}><Phone size={17} />{agent.phone}</a>}{agent.email && <a href={`mailto:${agent.email}`}><Mail size={17} />{agent.email}</a>}</div></div>
            </article>
          ))}
        </div>
      </section>
      <section className="team-values">
        <div className="container">
          <div><span className="eyebrow eyebrow--light">Ce ne ține împreună</span><h2>Standardele noastre<br />nu sunt negociabile.</h2></div>
          <div className="values-list"><article><span>01</span><h3>Spunem lucrurilor pe nume.</h3><p>Un preț nerealist sau o proprietate nepotrivită nu devin mai bune dacă le ambalăm frumos.</p></article><article><span>02</span><h3>Pregătim fiecare detaliu.</h3><p>De la fotografii la acte și negociere, experiența bună se construiește înainte de vizionare.</p></article><article><span>03</span><h3>Rămânem curioși.</h3><p>Piața se schimbă. Învățăm constant și ne bazăm recomandările pe informații actuale.</p></article></div>
        </div>
      </section>
      <section className="section"><div className="container centered-cta"><h2>Poate suntem echipa potrivită pentru tine.</h2><p>Spune-ne ce vrei să obții și vedem împreună cum putem ajuta.</p><Link className="button button--dark" href="/contact">Începe o conversație <ArrowRight size={18} /></Link></div></section>
      <Footer settings={settings} />
    </>
  )
}

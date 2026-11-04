import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { agencyIdentity } from '@/lib/agency'
import { getSettings } from '@/lib/site-data'

export const metadata = { title: 'Politica de confidențialitate' }

export default async function PrivacyPage() {
  const settings = await getSettings()

  return (
    <>
      <Header settings={settings} />
      <article className="legal-page container">
        <h1>Politica de confidențialitate</h1>
        <h2>Cine gestionează datele</h2>
        <p>{agencyIdentity.legalName}, CUI {agencyIdentity.taxId}, nr. Registrul Comerțului {agencyIdentity.registrationNumber}, cu sediul social în {agencyIdentity.registeredOffice}, operează site-ul {agencyIdentity.brand}.</p>
        <h2>Ce date colectăm</h2>
        <p>Formularele de contact, evaluare și vizionare colectează datele de contact și informațiile pe care le furnizezi pentru solicitarea ta. Echipa le folosește pentru a răspunde și a gestiona solicitarea.</p>
        <h2>Cereri de credit</h2>
        <p>Formularul de credit colectează și informațiile financiare pe care le introduci. Echipa gestionează cererile în panoul site-ului și poate folosi CRM-ul REBS pentru urmărirea lor. Datele pot fi transmise consultantului financiar partener pentru analiza solicitată.</p>
        <h2>Cât timp păstrăm datele</h2>
        <p>Datele se păstrează pe perioada necesară gestionării solicitării și îndeplinirii obligațiilor legale aplicabile.</p>
        <h2>Drepturile tale</h2>
        <p>Pentru întrebări sau solicitări privind accesul, corectarea ori ștergerea datelor tale, scrie-ne la <a href={'mailto:' + settings.email}>{settings.email}</a>.</p>
      </article>
      <Footer settings={settings} />
    </>
  )
}

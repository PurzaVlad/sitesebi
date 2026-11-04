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
        <p>Colectăm numele, telefonul, e-mailul dacă îl completezi și detaliile pe care ni le trimiți. Le folosim ca să răspundem la întrebări, să discutăm evaluările solicitate și să programăm ori să confirmăm vizionările.</p>
        <h2>Cereri de credit</h2>
        <p>Formularul de credit include și informații financiare, cum ar fi suma dorită, avansul și venitul declarat. Le folosim pentru analiza solicitată și pentru a te contacta în legătură cu cererea.</p>
        <h2>Unde ajung datele</h2>
        <p>Solicitările se salvează în panoul site-ului și pot fi transmise în CRM-ul REBS pentru gestionarea lor. Pentru cererile de credit, consultantul financiar partener poate primi datele necesare analizei.</p>
        <h2>Cât timp păstrăm datele</h2>
        <p>Datele se păstrează pe perioada necesară gestionării solicitării și îndeplinirii obligațiilor legale aplicabile.</p>
        <h2>Drepturile tale</h2>
        <p>Pentru întrebări sau solicitări privind accesul, corectarea ori ștergerea datelor tale, scrie-ne la <a href={'mailto:' + settings.email}>{settings.email}</a>.</p>
      </article>
      <Footer settings={settings} />
    </>
  )
}

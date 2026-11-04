import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { agencyContact, agencyIdentity } from '@/lib/agency'
import { getSettings } from '@/lib/site-data'

export const metadata = { title: 'Politica de confidențialitate' }

export default async function PrivacyPage() {
  const settings = await getSettings()
  const creditPartner = settings.creditPartnerName || 'consultantul financiar partener'

  return (
    <>
      <Header settings={settings} />
      <article className="legal-page container">
        <h1>Politica de confidențialitate</h1>
        <p>Ultima actualizare <time dateTime="2026-11-04">4 noiembrie 2026</time></p>
        <p>Această politică explică ce se întâmplă cu datele tale când cauți o proprietate pe site-ul LC Estate, ne scrii pentru o evaluare, ceri o vizionare sau soliciți sprijin pentru finanțare.</p>

        <h2>Cine răspunde de datele tale</h2>
        <p>Operatorul datelor este {agencyIdentity.legalName}, CUI {agencyIdentity.taxId}, înregistrată în Registrul Comerțului cu nr. {agencyIdentity.registrationNumber}, cu sediul social în {agencyIdentity.registeredOffice}. Ne poți scrie la <a href={'mailto:' + agencyContact.email}>{agencyContact.email}</a> sau ne poți suna la <a href={'tel:' + agencyContact.phone.replaceAll(' ', '')}>{agencyContact.phone}</a>.</p>

        <h2>Ce date folosim când ne trimiți o solicitare</h2>
        <ul>
          <li><strong>Contact și evaluare.</strong> Primim numele, telefonul, tipul solicitării și mesajul tău. Dacă le furnizezi, primim adresa de e-mail și detaliile despre proprietate. Folosim aceste date ca să îți răspundem, să identificăm anunțul care te interesează sau să discutăm despre evaluarea și vânzarea proprietății tale.</li>
          <li><strong>Vizionare.</strong> Primim numele, telefonul, proprietatea aleasă, data și intervalul orar, plus e-mailul și observațiile dacă le completezi. Folosim datele ca să rezervăm intervalul, să confirmăm vizionarea și să te anunțăm dacă apar schimbări.</li>
          <li><strong>Finanțare.</strong> Primim numele, telefonul, tipul finanțării, suma solicitată și, după caz, e-mailul, avansul disponibil, venitul net lunar, detaliile pe care le adaugi și opțiunea de sprijin pentru acte și programarea la notar. Folosim datele pentru a înțelege cererea, a te contacta și a facilita discuția cu {creditPartner}. Formularul inițiază o discuție despre finanțare. O eventuală decizie de creditare aparține finanțatorului.</li>
          <li><strong>Telefon, e-mail și WhatsApp.</strong> Când ne contactezi direct, folosim datele de contact, mesajele și informațiile pe care alegi să ni le comunici ca să îți răspundem și să continuăm discuția.</li>
        </ul>
        <p>Câmpurile marcate cu asterisc sunt necesare pentru a trimite formularul. Dacă lipsesc, nu putem prelua solicitarea prin acel formular. E-mailul și câmpurile opționale pot fi lăsate necompletate. În mesajele libere, trimite doar informațiile relevante pentru solicitare și evită să incluzi CNP, copii ale actelor sau date de card.</p>

        <h2>De ce putem prelucra aceste date</h2>
        <ul>
          <li><strong>Demersuri la cererea ta.</strong> Când ne ceri o vizionare, o evaluare sau sprijin pentru o tranzacție ori finanțare, prelucrăm datele necesare pentru a face demersurile solicitate înaintea încheierii unui contract sau, dacă avem deja un contract cu tine, pentru executarea lui, conform art. 6 alin. (1) lit. b din GDPR.</li>
          <li><strong>Interese legitime.</strong> Gestionăm întrebările generale, păstrăm istoricul necesar al discuțiilor și protejăm site-ul împotriva erorilor, spamului și accesului neautorizat. Când este necesar, folosim datele pentru a constata, exercita sau apăra un drept. Aceste interese se întemeiază pe art. 6 alin. (1) lit. f din GDPR, ținând cont de drepturile și libertățile tale.</li>
          <li><strong>Obligații legale.</strong> Când o obligație legală impune păstrarea sau comunicarea unor date, prelucrarea se întemeiază pe art. 6 alin. (1) lit. c din GDPR.</li>
        </ul>

        <h2>Cine poate primi datele</h2>
        <p>Solicitările sunt înregistrate în panoul de administrare al site-ului. Echipa autorizată le folosește pentru a prelua și urmări cererea. În funcție de solicitare, datele relevante pot fi sincronizate în CRM-ul REBS pentru evidența contactelor, a cererilor și a vizionărilor.</p>
        <p>Pentru finanțare, putem comunica datele necesare către {creditPartner} dacă soliciți să fii pus în legătură cu acesta. Pentru analiza ulterioară sau depunerea unui dosar, consultantul și finanțatorul îți explică separat cum prelucrează datele pe care le primesc în cadrul serviciilor lor.</p>
        <p>Furnizorii de găzduire (Vercel), de infrastructură pentru stocarea datelor, de administrare IT și de e-mail pot prelucra datele necesare furnizării serviciilor lor. Dacă alegi să ne scrii prin WhatsApp, datele sunt prelucrate și de acel serviciu, potrivit <a href="https://www.whatsapp.com/legal/privacy-policy-eea">politicii sale de confidențialitate</a>. Putem transmite date autorităților când legea ne obligă.</p>

        <h2>Prelucrarea în afara Spațiului Economic European</h2>
        <p>În funcție de furnizor și de configurația serviciului, datele gestionate prin infrastructura de găzduire sau de comunicare pot fi prelucrate și în afara Spațiului Economic European. Un astfel de transfer trebuie să se bazeze pe un mecanism permis de GDPR, cum ar fi o decizie de adecvare aplicabilă sau clauzele contractuale standard ale Comisiei Europene. Ne poți scrie pentru detalii despre transferurile care te privesc și, după caz, pentru o copie a garanțiilor aplicabile.</p>

        <h2>Cât timp păstrăm datele</h2>
        <p>Stabilim durata după scopul solicitării. Pentru mesaje și evaluări contează timpul necesar pentru răspuns și continuarea discuției. Pentru vizionări contează gestionarea programării și a comunicărilor legate de ea. Pentru finanțare contează perioada în care cererea este în lucru și trebuie urmărită. Dacă discuția duce la un contract, datele necesare gestionării lui se păstrează și pe durata executării. Unele date pot fi păstrate ulterior dacă legea o cere sau dacă sunt necesare pentru soluționarea unei reclamații ori apărarea unui drept. Pentru jurnalele tehnice, durata depinde de timpul necesar depistării și investigării problemelor de funcționare sau securitate.</p>

        <h2>Vizitarea site-ului și datele tehnice</h2>
        <p>Când accesezi o pagină, infrastructura de găzduire poate prelucra adresa IP, informații despre browser, pagina solicitată și momentul accesului pentru a livra pagina, a diagnostica erorile și a asigura securitatea serviciului. Zona de administrare folosește cookie-uri de sesiune pentru autentificare. Dacă alegi un link către un serviciu extern, acel serviciu aplică propriile reguli privind datele și cookie-urile.</p>

        <h2>Drepturile tale și cum le poți exercita</h2>
        <p>În condițiile prevăzute de GDPR, poți cere:</p>
        <ul>
          <li><strong>Acces.</strong> Poți afla dacă îți prelucrăm datele și poți primi o copie a acestora.</li>
          <li><strong>Rectificare.</strong> Poți cere corectarea informațiilor greșite sau completarea lor.</li>
          <li><strong>Ștergere sau restricționare.</strong> Poți solicita ștergerea datelor ori limitarea folosirii lor, când sunt îndeplinite condițiile legale.</li>
          <li><strong>Portabilitate.</strong> Când prelucrarea automată se bazează pe contract sau pe consimțământ, poți primi datele pe care ni le-ai furnizat într-un format reutilizabil și, dacă este posibil tehnic, poți cere transmiterea lor altui operator.</li>
          <li><strong>Opoziție.</strong> Te poți opune prelucrării bazate pe interes legitim din motive care țin de situația ta.</li>
        </ul>
        <p>Site-ul nu ia decizii bazate exclusiv pe prelucrare automată care să producă efecte juridice sau să te afecteze într-un mod similar semnificativ. Dacă o prelucrare se bazează pe consimțământ, îl poți retrage oricând, fără a afecta prelucrările anterioare retragerii.</p>
        <p>Trimite cererea la <a href={'mailto:' + agencyContact.email}>{agencyContact.email}</a>. Dacă avem îndoieli rezonabile privind identitatea, îți putem cere informațiile strict necesare pentru verificare. Îți răspundem în cel mult o lună de la primirea cererii. Dacă solicitarea este complexă sau sunt mai multe solicitări, termenul poate fi prelungit cu până la două luni, cu informarea ta și explicarea motivelor în prima lună.</p>
        <p>Poți depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal sau te poți adresa instanței competente. <a href="https://www.dataprotection.ro/index.jsp?lang=ro&amp;page=procedura_plangerilor">Procedura de depunere a unei plângeri la ANSPDCP</a>.</p>
      </article>
      <Footer settings={settings} />
    </>
  )
}

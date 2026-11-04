import Image from 'next/image'
import Link from 'next/link'

import { agencyIdentity } from '@/lib/agency'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link className={`logo${light ? ' logo--light' : ''}`} href="/" aria-label={agencyIdentity.brand + ' — pagina principală'}>
      <Image className="logo__image" src="/images/lc-estate-logo-web.png" alt={agencyIdentity.brand} width={581} height={512} priority />
    </Link>
  )
}

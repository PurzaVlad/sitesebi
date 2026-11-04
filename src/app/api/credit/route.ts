import { after, NextResponse } from 'next/server'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { creditTopics } from '@/lib/credit'
import { rebsEnabled } from '@/lib/rebs'
import { pushCreditToRebs, syncToRebs } from '@/lib/rebs-leads'

function value(form: FormData, key: string) {
  const entry = form.get(key)
  return typeof entry === 'string' ? entry.trim() : ''
}

export async function POST(request: Request) {
  const form = await request.formData()
  if (value(form, 'website')) return NextResponse.redirect(new URL('/credit?trimis=da', request.url), 303)

  const name = value(form, 'name')
  const phone = value(form, 'phone')
  const email = value(form, 'email')

  if (name.length < 2 || phone.length < 6) {
    return NextResponse.redirect(new URL('/credit?eroare=date', request.url), 303)
  }

  const purpose = value(form, 'purpose')
  const topic = creditTopics.find((option) => option.value === purpose)?.label
  const message = topic ? `Solicitare de contact despre finanțare. Interes: ${topic}.` : 'Solicitare de contact despre finanțare.'
  const payload = await getPayload({ config })
  const lead = await payload.create({
    collection: 'leads',
    data: {
      name,
      phone,
      email: email || undefined,
      source: 'credit',
      message,
    },
  })

  if (rebsEnabled) {
    after(async () => {
      const crmStatus = await syncToRebs(() => pushCreditToRebs({ name, phone, email, topic }))
      await payload.update({ collection: 'leads', id: lead.id, data: { crmStatus } })
    })
  }

  return NextResponse.redirect(new URL('/credit?trimis=da', request.url), 303)
}

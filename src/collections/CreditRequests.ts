import type { CollectionConfig } from 'payload'

import { creditTopics } from '../lib/credit'
import { notifyTeam } from '../lib/notifications'
import { crmStatusField } from './crmFields'

const isAdmin = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)

export const CreditRequests: CollectionConfig = {
  slug: 'credit-requests',
  labels: { singular: 'Cerere de credit', plural: 'Cereri de credit' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'requestedAmount', 'purpose', 'status', 'createdAt'],
    group: 'Relații clienți',
  },
  access: {
    create: isAdmin,
    read: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return
        const topic = creditTopics.find((option) => option.value === doc.purpose)?.label
        await notifyTeam(req.payload, {
          subject: `Cerere nouă de credit: ${doc.name}`,
          rows: [
            ['Nume', doc.name], ['Telefon', doc.phone], ['E-mail', doc.email],
            ['Tip', topic || doc.purpose], ['Suma dorită (€)', doc.requestedAmount],
            ['Avans (€)', doc.downPayment], ['Venit net lunar (lei)', doc.monthlyIncome],
            ['Sprijin notar', doc.notaryHelp ? 'Da' : 'Nu'], ['Detalii', doc.message],
          ],
        })
      },
    ],
  },
  fields: [
    { name: 'name', label: 'Nume', type: 'text', required: true },
    { name: 'phone', label: 'Telefon', type: 'text', required: true },
    { name: 'email', label: 'E-mail', type: 'email' },
    {
      name: 'purpose',
      label: 'Scopul creditului',
      type: 'select',
      required: true,
      options: creditTopics,
    },
    { name: 'requestedAmount', label: 'Suma dorită (€)', type: 'number', required: true, min: 1000 },
    { name: 'downPayment', label: 'Avans disponibil (€)', type: 'number', min: 0 },
    { name: 'monthlyIncome', label: 'Venit net lunar (lei)', type: 'number', min: 0 },
    { name: 'notaryHelp', label: 'Dorește sprijin pentru notar', type: 'checkbox', defaultValue: false },
    { name: 'message', label: 'Detalii', type: 'textarea' },
    {
      name: 'status',
      label: 'Status intern',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Nouă', value: 'new' },
        { label: 'Contactată', value: 'contacted' },
        { label: 'În analiză', value: 'review' },
        { label: 'Închisă', value: 'closed' },
      ],
      access: { create: isAdmin, read: isAdmin, update: isAdmin },
    },
    crmStatusField,
  ],
}

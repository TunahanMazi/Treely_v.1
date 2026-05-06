import { z } from 'zod'

export const purchaseSchema = z.object({
  package_type: z.enum(['15kg', '30kg', '45kg'], {
    error: 'Geçerli bir paket tipi seçiniz',
  }),
})

export type PurchaseInput = z.infer<typeof purchaseSchema>

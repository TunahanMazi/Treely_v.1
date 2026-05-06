import { z } from 'zod'

export const treeSchema = z.object({
  location: z.string().min(3, 'Konum en az 3 karakter olmalıdır'),
  total_capacity_kg: z.number().int().positive('Kapasite pozitif olmalıdır').default(120),
  status: z.enum(['active', 'inactive']).default('active'),
})

export const shipmentSchema = z.object({
  package_id: z.string().uuid('Geçerli bir paket ID gereklidir'),
  status: z.enum(['pending', 'harvested', 'packaged', 'shipped', 'delivered'], {
    error: 'Geçerli bir kargo durumu seçiniz',
  }),
})

export const trackingNumberSchema = z.object({
  package_id: z.string().uuid('Geçerli bir paket ID gereklidir'),
  tracking_number: z.string().min(5, 'Takip numarası en az 5 karakter olmalıdır'),
})

export type TreeInput = z.infer<typeof treeSchema>
export type ShipmentInput = z.infer<typeof shipmentSchema>
export type TrackingNumberInput = z.infer<typeof trackingNumberSchema>

import { z } from 'zod'

export const deliveryAddressSchema = z.object({
  name: z.string().min(2, 'Ad en az 2 karakter olmalıdır'),
  surname: z.string().min(2, 'Soyad en az 2 karakter olmalıdır'),
  address: z.string().min(10, 'Adres en az 10 karakter olmalıdır'),
  city: z.string().min(2, 'Şehir en az 2 karakter olmalıdır'),
  postal_code: z
    .string()
    .regex(/^\d{5}$/, 'Posta kodu 5 haneli olmalıdır'),
  phone: z
    .string()
    .regex(/^(\+90|0)?[5][0-9]{9}$/, 'Geçerli bir telefon numarası giriniz'),
})

export type DeliveryAddressInput = z.infer<typeof deliveryAddressSchema>

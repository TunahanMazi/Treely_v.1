import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  password: z.string().min(8, 'Şifre en az 8 karakter olmalıdır'),
  username: z
    .string()
    .min(3, 'Kullanıcı adı en az 3 karakter olmalıdır')
    .max(30, 'Kullanıcı adı en fazla 30 karakter olabilir')
    .regex(/^[a-zA-Z0-9_]+$/, 'Kullanıcı adı sadece harf, rakam ve alt çizgi içerebilir'),
  full_name: z.string().min(2, 'Ad Soyad en az 2 karakter olmalıdır').optional(),
  phone: z
    .string()
    .regex(/^\d+$/, 'Lütfen rakam giriniz')
    .refine(
      (phone) => !phone.startsWith('0'),
      'Başında sıfır olmadan tuşlayınız.'
    )
    .refine(
      (phone) => phone.length === 10,
      'Telefon numarası 10 rakamdan oluşmalıdır'
    ),
})

export const loginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  password: z.string().min(1, 'Şifre gereklidir'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

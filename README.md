# Anteroom

> **the context layer for every meeting**  
> B2B ekipler için bağlam katmanı — e-posta, takvim ve CRM'i birleştirip her görüşmeden önce özet hazırlar, riskli dealleri işaretler, follow-up taslaklarını senin onayınla gönderir.

---

## Tech Stack

| Katman      | Teknoloji                                                |
|-------------|----------------------------------------------------------|
| Framework   | Next.js 16 (App Router, TypeScript)                      |
| Styling     | Tailwind CSS v4 + CSS custom properties                  |
| Fonts       | Space Grotesk · Inter · JetBrains Mono (next/font/google)|
| Veritabanı  | MongoDB Atlas (mongoose-free, native driver v6)          |
| E-posta     | Resend                                                   |
| Deploy      | Vercel (zero-config)                                     |

---

## Proje Yapısı

```
anteroom/
├── app/
│   ├── layout.tsx              # Root layout — fontlar, meta, lang="tr"
│   ├── page.tsx                # Ana sayfa — bileşenleri birleştirir
│   ├── globals.css             # Tailwind v4 + marka tokenları
│   └── api/
│       └── waitlist/
│           └── route.ts        # POST /api/waitlist
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── ThresholdVisual.tsx
│   ├── WaitlistForm.tsx        # "use client"
│   ├── FeatureCards.tsx
│   ├── WaitlistCTA.tsx
│   └── Footer.tsx
├── lib/
│   ├── mongodb.ts              # Connection pooling (singleton)
│   └── rateLimit.ts            # In-memory rate limiter
├── .env.example                # Şablon — kopyala ve doldur
└── .env.local                  # Gerçek değerler (gitignore'da)
```

---

## Kurulum

### 1. Repo'yu klonla

```bash
git clone <repo-url>
cd anteroom
```

### 2. Bağımlılıkları yükle

```bash
npm install
```

### 3. Ortam değişkenlerini ayarla

```bash
cp .env.example .env.local
```

`.env.local` dosyasını aç ve aşağıdaki değerleri doldur:

---

## Ortam Değişkenleri

| Değişken           | Açıklama                                                                 | Örnek                              |
|--------------------|--------------------------------------------------------------------------|------------------------------------|
| `MONGODB_URI`      | MongoDB Atlas bağlantı string'i                                          | `mongodb+srv://user:pass@cluster…` |
| `RESEND_API_KEY`   | [Resend](https://resend.com/api-keys) API anahtarı                       | `re_xxxxxxxxxxxx`                  |
| `RESEND_FROM_EMAIL`| Gönderici e-posta (domain doğrulanmış olmalı)                            | `Anteroom <hello@anteroom.so>`     |

> **Not:** `MONGODB_URI` veya `RESEND_API_KEY` olmadan geliştirme sunucusu yine de başlar — sadece `/api/waitlist` POST isteğinde hata döner.

### MongoDB Atlas Kurulumu

1. [Atlas](https://cloud.mongodb.com) → yeni cluster oluştur (M0 free tier yeterli)
2. Database Access → yeni kullanıcı ekle
3. Network Access → `0.0.0.0/0` (geliştirme için) veya Vercel IP'leri
4. Connect → Drivers → bağlantı string'ini kopyala → `MONGODB_URI`'ya yapıştır

### Resend Kurulumu

1. [Resend](https://resend.com) hesabı oluştur
2. API Keys → yeni anahtar → `RESEND_API_KEY`'e yapıştır
3. Test için `RESEND_FROM_EMAIL=Anteroom <onboarding@resend.dev>` kullanabilirsin
   _(sadece kendi hesabına mail atar)_
4. Production için Domains → kendi domainini doğrula → `hello@anteroom.so` gibi bir adres kullan

---

## Local'de Çalıştırma

```bash
npm run dev
```

Tarayıcıda aç: [http://localhost:3000](http://localhost:3000)

### API'yi Test Et

```bash
# Başarılı kayıt (201)
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Aynı email tekrar (409)
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Geçersiz email (400)
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"gecersiz-email"}'
```

---

## Production Build

```bash
npm run build
npm run start
```

---

## Vercel Deploy

1. [Vercel](https://vercel.com) → "Import Git Repository"
2. Framework: **Next.js** (otomatik algılar)
3. Environment Variables bölümüne `.env.local`'deki değerleri ekle
4. Deploy et — zero-config çalışır

> **Önemli:** Vercel'de rate limiter her serverless function instance'ında ayrı çalışır.  
> Yüksek trafikte Redis/Upstash tabanlı bir rate limiter ile değiştirmeni öneririm.

---

## Marka Tokenları

| Token              | Değer     | Kullanım                    |
|--------------------|-----------|------------------------------|
| `--color-ink`      | `#1B1B19` | Primary text, button bg      |
| `--color-paper`    | `#F6F4EF` | Page background              |
| `--color-paper-raised` | `#FFFFFF` | Cards, inputs             |
| `--color-teal`     | `#0F6E56` | Accent, links, tag text      |
| `--color-teal-tint`| `#DCEEE8` | Brief card background        |
| `--color-warm-gray`| `#8A8780` | Secondary text, eyebrow      |
| `--color-warm-gray-light` | `#E4E1D9` | Borders, pill bg       |

---

## Lisans

Proprietary — tüm hakları saklıdır.

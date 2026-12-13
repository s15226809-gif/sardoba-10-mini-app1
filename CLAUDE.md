# Namangan Sardoba, 10-do'kon: Telegram Mini App

## Loyiha haqida
- Do'kon: Namangan Sardoba bozori, 10-do'kon
- Ish vaqti: 09:00–17:00
- Sotiladi: sharlar, bezaklar, yangi mahsulotlar (bayram va tadbir bezaklari)
- Manzil: Namangan Sardoba bozori, 10-do'kon (qavat/qator keyinroq qo'shiladi)
- Til: faqat toza o'zbek tili (lotin yozuvi)
- Aloqa: faqat Telegram (telefon raqam qo'shilmaydi)
- Buyurtma: mijoz mini app orqali buyurtma beradi, u admin Telegram akkauntiga yuboriladi

## Texnologiya
- Frontend: React + Vite (TypeScript)
- Telegram: `@twa-dev/sdk` yoki to'g'ridan-to'g'ri `window.Telegram.WebApp`
- Serverless API: Vercel `api/` papkasi (Node.js)
- Bot: Telegram Bot API (buyurtmani admin chatga yuborish)
- Deploy: Vercel

## Sirlar (secrets) qoidalari
- Bot tokeni, Vercel tokeni va boshqa kalitlar kodga yozilmaydi.
- Ular faqat muhit o'zgaruvchilari (environment variables) orqali ulanadi.
- `.env` fayli `.gitignore` ga qo'shilgan bo'lishi shart.
- Admin Telegram: `@Olimjon33` (https://t.me/Olimjon33). Buyurtmalar shu akkauntga yuboriladi.
- Ma'lumot yuboriladigan joy: `ADMIN_CHAT_ID` (muhit o'zgaruvchisi). Bu raqam username'dan farq qiladi: bot `@Olimjon33` ga yozishi uchun admin avval botni `/start` qilishi shart.

## Muhit o'zgaruvchilari
| Nom | Vazifasi |
|---|---|
| `BOT_TOKEN` | Telegram bot tokeni (BotFather'dan) |
| `ADMIN_CHAT_ID` | Buyurtmalar yuboriladigan admin chat ID |
| `VITE_SHOP_NAME` | Do'kon nomi (frontendda ko'rsatiladi) |

## Deploy buyrug'i (Vercel)
```
npx vercel deploy --prod --yes --token "$VERCEL_TOKEN"
```
`VERCEL_TOKEN` ni kodga yozmang, uni muhitda saqlang.

## Hozirgi holat
- [ ] Katalog sahifasi (sharlar, bezaklar, yangi mahsulotlar)
- [ ] Savat
- [ ] Buyurtma formasi va yuborish (`api/order.ts`)
- [ ] Do'kon sahifasi (manzil, ish vaqti, Telegram aloqa)
- [ ] Bot ulanishi (admin username/chat ID kutilmoqda)
- [ ] Xarita (koordinatalar kutilmoqda)
- [ ] Deploy

## Ochiq savollar
- Bot: `@bezaklar_10_bot`
- Admin chat ID: `2042696416` (`ADMIN_CHAT_ID` sifatida ishlatiladi)
- Bot tokeni (BotFather'dan, faqat muhit o'zgaruvchisi sifatida)
- Mahsulotlar narxi va rasmlari

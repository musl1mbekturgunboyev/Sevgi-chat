# Bizning olam — o'rnatish va Vercel'ga chiqarish qo'llanmasi

Bu hujjat sizni A dan Z gacha olib boradi: Supabase'da ma'lumotlar bazasi
yaratishdan tortib, saytni Vercel'da jonli qilishgacha.

Umumiy vaqt: ~20 daqiqa.

---

## 1-qadam — Supabase loyihasi yaratish

1. https://supabase.com saytiga kiring, hisobingiz bilan tizimga kiring.
2. **New project** tugmasini bosing.
3. Loyiha nomini xohlagancha qo'ying (masalan `sevgi-chat`), parol o'rnating
   (buni eslab qoling, lekin saytda kerak bo'lmaydi), region — eng yaqinini
   tanlang.
4. Loyiha tayyor bo'lishini kuting (~1-2 daqiqa).

## 2-qadam — Jadval yaratish

1. Chap menyudan **SQL Editor** ni tanlang.
2. **New query** tugmasini bosing.
3. Loyihadagi `supabase-setup.sql` faylining butun mazmunini nusxalab,
   shu yerga joylashtiring.
4. **Run** tugmasini bosing. "Success" degan xabar chiqishi kerak.

Bu sizga `messages` nomli jadval yaratadi va xavfsizlik qoidalarini
(Row Level Security) yoqadi — ya'ni faqat ilovangiz orqali, sizning
maxsus kalitingiz bilan yozish/o'qish mumkin bo'ladi, tashqaridan
tasodifiy kirish bo'lmaydi.

## 3-qadam — API kalitlarini olish

1. Chap menyudan **Project Settings** (tishli g'ildirakcha) → **API**.
2. Ikkita qiymatni nusxalab oling:
   - **Project URL** (masalan `https://abcxyz.supabase.co`)
   - **anon public** kaliti (uzun harf-raqamli satr)

Bu ikkalasi **maxfiy emas** — ular brauzerda ko'rinadi, lekin xavfsiz,
chunki 2-qadamda o'rnatilgan qoidalar tufayli faqat belgilangan
amallarni bajarish mumkin.

## 4-qadam — Loyihani GitHub'ga yuklash

Kompyuteringizda terminal (Mac: Terminal, Windows: PowerShell yoki
Git Bash) oching va loyiha papkasiga kiring:

```bash
cd sevgi-chat
git init
git add .
git commit -m "Birinchi versiya"
```

GitHub'da yangi, **bo'sh** repository yarating (README qo'shmasdan):
https://github.com/new — nomini xohlagancha qo'ying, **Private** qilib
qo'yishni tavsiya qilaman.

Keyin terminalda:

```bash
git remote add origin https://github.com/SIZNING-USERNAME/sevgi-chat.git
git branch -M main
git push -u origin main
```

(`SIZNING-USERNAME` o'rniga haqiqiy GitHub foydalanuvchi nomingizni
yozing.)

## 5-qadam — Vercel'ga ulash

1. https://vercel.com saytiga kiring, GitHub hisobingiz bilan kiring.
2. **Add New → Project** tugmasini bosing.
3. Hozir yuklagan `sevgi-chat` repository'ni tanlang va **Import**
   bosing.
4. **Environment Variables** bo'limini oching va ikkita qiymat qo'shing:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | 3-qadamda olgan Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 3-qadamda olgan anon public kalit |

5. **Deploy** tugmasini bosing va ~1-2 daqiqa kuting.

Tayyor bo'lgach, Vercel sizga `https://sevgi-chat-xxxx.vercel.app`
kabi havola beradi — shu havolani ikkalangiz ham telefon brauzerida
ochasiz.

## 6-qadam — Ishlatish

1. Havolani oching.
2. Ismingizni va **ikkalangiz oldindan kelishib olgan maxfiy kalit
   so'zni** kiriting (masalan, faqat ikkalangizga ma'lum bir ibora).
3. Sevgilingiz ham xuddi shu havolani ochib, o'z ismini va **bir xil**
   kalit so'zni kiritadi.
4. Xabar yozib yuborasiz — u darhol ikkala tomonda ham ko'rinadi.

**Muhim:** kalit so'z ikkalangizda bir xil bo'lishi shart — aks holda
xabarlar "kalit so'z noto'g'ri" deb chiqadi. Kalit so'zni hech qachon
yozib, kimgadir yubormang; uni faqat og'zaki yoki shaxsan kelishib
oling.

## Xavfsizlik haqida muhim eslatma

- Xabarlar matni brauzeringizda shifrlanib, **shifrlangan holda**
  ma'lumotlar bazasiga yuboriladi. Supabase paneliga kirgan odam ham
  (agar siz unga ruxsat bermasangiz, hech kim kira olmaydi) faqat
  shifrlangan matnni ko'radi, asl matnni emas.
- Sayt havolasi va kalit so'zni qancha kishi bilsa, shuncha kishi
  kira oladi — bu "parol bilan kirish" emas, balki "havolani va kalit
  so'zni bilish" orqali himoyalanish. Havolangizni hech kimga
  yubormang va GitHub repository'ngizni **Private** qilib qo'yganingizga
  ishonch hosil qiling.
- Agar yanada kuchli himoya kerak bo'lsa (masalan, har bir kishi uchun
  alohida login va parol), buni keyingi bosqichda qo'shish mumkin —
  ayting, men qo'shib beraman.

## Muammo yuzaga kelsa

- **Sayt ochilmaydi / oq ekran**: Vercel loyihangizda **Deployments**
  bo'limiga kirib, qizil (xato) yozuvni bosing va matnni menga
  yuboring — sababini topib beraman.
- **"Xabarlarni yuklab bo'lmadi" xatosi**: Environment Variables
  to'g'ri kiritilganini tekshiring (bo'sh joy yoki qo'shimcha belgi
  bo'lmasligi kerak).
- **Xabar "kalit so'z noto'g'ri" deb chiqadi**: ikkalangiz bir xil
  kalit so'z kiritganingizni tekshiring (katta-kichik harflar ham
  muhim).

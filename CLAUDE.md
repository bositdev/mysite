# Portfolio sayti

Bir sahifali, sodda va tez ochiladigan shaxsiy portfolio sayti. Maqsad: tashrif buyuruvchi bir daqiqa ichida men kimligimni, nima qilishimni va men bilan qanday bog'lanishni bilib olsin.

## Egasi haqida ma'lumot

Saytni boshlashdan oldin shu joylar to'ldiriladi. Bo'sh qolgani bo'lsa, o'ylab topma, mendan so'ra.

- Ism: Fayzullayev Abdulbosit
- Kasb: Junior Python Backend Developer
- Tanishtiruv, "Men haqimda" matni va ko'nikmalar: `index.html` ichida
- Loyihalar: Ish Bor, Ombor Pro (ikkalasining ham havolasi hozircha yo'q)
- Email: fayzullayevabdulbosit004@gmail.com
- Telegram: https://t.me/shaxobiddinovich_04
- GitHub: https://github.com/bositdev

## Texnologiya

- Faqat HTML, CSS va ozgina JavaScript
- Framework, kutubxona va build jarayoni yo'q
- `index.html` brauzerda to'g'ridan-to'g'ri ochilishi kerak

```
index.html
style.css
main.js
```

## Sahifa bo'limlari

1. **Header**: ism va menyu (Men haqimda, Loyihalar, Aloqa)
2. **Bosh qism**: ism, kasb, qisqa tanishtiruv, "Loyihalarni ko'rish" tugmasi
3. **Men haqimda**: qisqa matn va ko'nikmalar ro'yxati
4. **Loyihalar**: kartochkalar (nom, tavsif, havolasi bo'lsa havola), rasmsiz
5. **Aloqa**: email va ijtimoiy tarmoq havolalari, forma yo'q
6. **Footer**: ism va yil

## Dizayn

Uslub: yorug', sokin, bo'sh joyi ko'p. Bitta urg'u rangi yetarli.

| Vazifasi | Rang |
|---|---|
| Fon | `#FAFAF7` |
| Kartochka foni | `#FFFFFF` |
| Asosiy matn | `#2B2D2F` |
| Ikkinchi darajali matn | `#5F6663` |
| Urg'u (tugma, havola) | `#2F6F5E` |
| Chegara chiziqlari | `#E4E6E1` |

- Ranglar `style.css` boshida CSS o'zgaruvchilari sifatida yoziladi
- Shrift: `system-ui, sans-serif`
- Matn o'lchami 17px, qator balandligi 1.6
- Kontent kengligi ko'pi bilan 960px
- Bo'limlar orasi: kompyuterda 96px, telefonda 56px
- Burchak radiusi 10px
- Animatsiya: faqat hover paytida rangning yengil o'zgarishi (0.2s)

Ishlatilmaydi: gradient, og'ir soya, parallaks, slayder, pop-up, avtomatik ijro etiladigan video.

## Ish rejasi

Bosqichlar tartib bilan bajariladi. Oraliq tasdiq kutilmaydi, sayt to'liq tekshirilgach ko'rsatiladi.

- [x] **1. Tayyorgarlik**: yuqoridagi ma'lumotlarni tekshirish, papka va fayllarni yaratish
- [x] **2. HTML**: barcha bo'limlarni semantik teglar bilan yozish (`header`, `main`, `section`, `footer`)
- [x] **3. Asosiy CSS**: ranglar, shrift, oraliqlar, tugma va havolalar
- [x] **4. Bo'limlar dizayni**: bosh qism, loyiha kartochkalari, aloqa
- [x] **5. Moslashuvchanlik**: 360px, 768px va 1280px kengliklarda tekshirish
- [x] **6. JavaScript**: telefonda menyuni ochish va yopish
- [x] **7. Yakuniy tekshiruv**: quyidagi ro'yxat bo'yicha
- [x] **8. Joylash**: GitHub Pages'ga chiqarish (faqat men aytganimda)

## Kod qoidalari

- Sayt matni o'zbek tilida (lotin), `<html lang="uz">`
- Class nomlari inglizcha va tushunarli: `project-card`, `hero-title`
- CSS avval telefon uchun yoziladi, katta ekran `min-width` bilan qo'shiladi
- Inline style ishlatilmaydi
- Rasmlar WebP formatida, har biri 200 KB dan kichik, `alt` matni bilan
- So'ralmagan bo'lim yoki funksiya qo'shilmaydi

## Tayyor deb hisoblash shartlari

- [x] Barcha havolalar ishlaydi
- [x] Telefonda gorizontal aylantirish (scroll) paydo bo'lmaydi
- [x] Menyu va havolalardan klaviatura bilan foydalanish mumkin
- [x] `title` va `meta description` yozilgan
- [x] Brauzer konsolida xato yo'q
- [x] `[...]` ko'rinishidagi to'ldirilmagan joy qolmagan

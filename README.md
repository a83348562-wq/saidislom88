# OLTIN QANOT
## Ishga tushirish
Zipni oching, index.html ni brauzerda oching (rasmlar uchun internet kerak). Netlify/Vercel: papkani shundayligicha yuklang.
## Sozlash
config.js — telefonlar, manzil, ijtimoiy tarmoqlar, ish vaqti, narxlar, yetkazish. images.css — rasmlar (nth-child tartibi menyu tartibiga mos).
## Rasmlar
Wikimedia Commons'dan vaqtinchalik namunalar. Litsenziyalari har xil: saytni e’lon qilishdan oldin har bir fayl sahifasidagi muallif va shartlarni ko‘rsating yoki o‘z rasmlaringizga almashtiring.
## Demo va haqiqiy tizim
Akkaunt, buyurtma, sharh va status faqat brauzerda saqlanadi. Parol SHA-256 xeshi saqlanadi, lekin bu haqiqiy himoya emas.
Ishlab chiqarish uchun backend kerak: autentifikatsiya (bcrypt/argon2), buyurtmalar bazasi va xodimlarga xabar, serverda narx hisoblash, to‘lov integratsiyasi.
## Admin panel (hali yo‘q)
Backend bilan quriladi: admin roli serverda tekshiriladi; /products, /promos, /orders/:id/status, /customers, /reports/daily API'lari.

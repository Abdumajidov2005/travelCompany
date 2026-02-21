1️⃣ background-attachment nima?

Bu xossa fon rasmi (background-image) sahifa yoki element skroll bo‘lganda:

birga harakatlanadimi

yoki joyida qotib turadimi

shuni belgilaydi.

Asosiy qiymatlar:
background-attachment: scroll; /* default */
background-attachment: fixed;
background-attachment: local;
2️⃣ background-attachment: fixed; nima qiladi?

👉 Fon rasm sahifaga nisbatan qotib turadi
👉 Kontent skroll bo‘ladi, lekin fon harakatlanmaydi

Bu parallax effektga o‘xshash ko‘rinish beradi.

Misol:
body {
  background-image: url("bg.jpg");
  background-attachment: fixed;
  background-size: cover;
  background-repeat: no-repeat;
}

📌 Natija:

Matn pastga siljiydi

Orqa fon esa joyida qoladi

3️⃣ Qayerlarda qo‘llaniladi?
✅ 1. Parallax dizaynlar

Veb-saytni zamonaviy va chiroyli ko‘rsatish uchun.

🟢 Landing page
🟢 Portfolio saytlar
🟢 Blog headerlari

✅ 2. Full-screen background

Butun sahifa fonini “jonli” qilish uchun.

.hero {
  height: 100vh;
  background-image: url("hero.jpg");
  background-attachment: fixed;
}
✅ 3. Estetik dizayn uchun

Saytga chuqurlik (depth) hissi beradi.

4️⃣ Nima uchun kerak?

✔️ Vizual effekt uchun
✔️ Foydalanuvchi e’tiborini tortish uchun
✔️ Zamonaviy dizayn yaratish uchun
✔️ JavaScript ishlatmasdan effekt berish uchun

5️⃣ Kamchiliklari ⚠️

❌ Mobil qurilmalarda ko‘pincha ishlamaydi
❌ Ba’zi brauzerlarda performance muammosi bo‘lishi mumkin
❌ Katta rasmlar sahifani sekinlashtiradi

📱 Mobil uchun tavsiya:

@media (max-width: 768px) {
  body {
    background-attachment: scroll;
  }
}
6️⃣ fixed va scroll farqi
Qiymat  Natija
scroll  Fon kontent bilan birga harakatlanadi
fixed  Fon joyida qotib turadi
local  Element ichida skroll bo‘lsa harakatlanadi
7️⃣ Qachon ishlatmaslik kerak?

🚫 Juda uzun sahifalarda
🚫 Mobil-first dizaynda
🚫 Performance muhim bo‘lsa

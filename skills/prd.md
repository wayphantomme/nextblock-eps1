# Fitur: Chat AI

## Tujuan
Tambahkan chat AI di landing page. Chat hanya menjawab seputar bisnis ini.

## Tampilan
- Tombol chat di pojok kanan bawah, bisa dibuka dan ditutup
- Pesan user di kanan, balasan AI di kiri
- Tampilkan teks "Sedang mengetik..." saat menunggu jawaban

## Teknis
- Panggil Gemini API dari server lewat app/api/chat/route.ts. Jangan dari browser.
- Pakai package @google/genai.
- API key dibaca dari GEMINI_API_KEY di file .env. Jangan pernah ditulis di kode.
- Isi system.md dibaca di server setiap request dan dikirim sebagai systemInstruction.
- Pesan user dikirim terpisah sebagai pesan user. Jangan digabung ke system prompt.
- Jangan atur temperature atau thinking. Pakai bawaan.

## Model dan fallback
Coba model sesuai urutan ini. Urutan dari RPD tertinggi ke terendah:
1. gemini-3.1-flash-lite
2. gemini-3.5-flash-lite
3. gemini-3.6-flash
4. gemini-3.8-flash

Aturan:
- Mulai dari model nomor 1.
- Kalau error 429 (kuota habis), 503, atau 404, otomatis coba model berikutnya.
- Kalau semua model gagal, balas: "Chat sedang penuh. Coba lagi sebentar ya, atau hubungi kami lewat kontak di halaman ini."
- Jangan pernah pakai model Gemini 1.5 atau 2.0.

## Pengaman
- Maksimal 500 karakter per pesan user. Kalau lebih, tolak dengan sopan.
- Kirim maksimal 10 pesan terakhir sebagai riwayat.
- Dari browser, terima hanya pesan berperan "user" dan "model". Buang peran lain.
- Set maxOutputTokens 500.
- Jangan tampilkan pesan error teknis atau API key ke pengunjung.

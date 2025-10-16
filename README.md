# Reunion WhatsApp Bot — Salawe (SMUNDA Bogor Angkatan 2000)

Bot sederhana untuk menjawab otomatis pertanyaan FAQs reuni di grup WhatsApp.

## Fitur
- Balas otomatis berdasarkan keyword (Bahasa Indonesia).
- FAQ tersimpan di `config.json` (mudah diedit).
- Tidak butuh OpenAI atau API eksternal.

## Cara Jalankan (Render.com atau lokal)
1. Install dependencies:
```bash
npm install
```
2. Jalankan:
```bash
node bot.js
```
Scan QR code dengan WhatsApp (nomor yang akan menjalankan bot).

## Render.com
- Tambahkan `Procfile` (sudah termasuk) dengan isi:
```
web: node bot.js
```
- Deploy ke Render Web Service.
- Lihat QR code di logs Render → scan dengan WhatsApp.

## Catatan
- Bot hanya merespon pesan di grup.
- Gunakan nomor khusus untuk bot, bukan nomor pribadi.
- Sesi tersimpan di folder `.wwebjs_auth` (otomatis oleh LocalAuth).

Kontak panitia: https://salawe.buatsemua.id/#kontak
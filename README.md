# Aplikasi Chatting Sederhana dengan Supabase

Aplikasi chatting sederhana yang dibuat menggunakan HTML, CSS, dan JavaScript, dengan Supabase sebagai backend untuk penyimpanan data dan real-time updates.

## Cara Menjalankan

1. Buka file `index.html` di browser modern (Chrome, Firefox, dll.).
2. Masukkan nama Anda dan pesan, lalu klik "Kirim".
3. Pesan akan muncul secara real-time.

## Setup Supabase

- Buka [dashboard Supabase Anda](https://supabase.com/dashboard/project/ongalacmitiuokcwkyps).
- Pergi ke **SQL Editor**.
- Jalankan query berikut untuk membuat tabel `simple_chat`:

```sql
CREATE TABLE simple_chat (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

- Aktifkan **Row Level Security (RLS)** di tabel `simple_chat` (di bagian Authentication > Policies).
- Buat policy baru untuk allow insert dan select:
  - Untuk insert: `auth.role() = 'anon'` atau tanpa kondisi jika tidak ada auth.
  - Untuk select: `auth.role() = 'anon'` atau tanpa kondisi.
- Dapatkan **Project URL** dan **anon key** dari Settings > API, lalu ganti di `script.js`.

## Troubleshooting

- Jika pesan tidak muncul, periksa console browser untuk error (biasanya terkait API key atau koneksi internet).
- Pastikan RLS diaktifkan dan policy benar di Supabase.
- Untuk production, gunakan HTTPS dan secure API keys.

## Dependensi

- Supabase JS SDK (dimuat dari CDN di `index.html`).

---
sidebar_position: 1
title: 'Cara Kerja Spring MVC'
---

## 🧭 Alur Sebuah Request

```
Browser ──▶ DispatcherServlet ──▶ Controller
                  │                    │ mengisi Model, mengembalikan nama view
                  │ ◀──────────────────┘
                  ▼
          ViewResolver ──▶ View (JSP) ──▶ HTML ──▶ Browser
```

1. Semua request yang dipetakan masuk ke **`DispatcherServlet`**.
2. Ia mencari method controller yang cocok.
3. Controller memproses request, mengisi **model**, lalu mengembalikan **nama view**.
4. **View resolver** menerjemahkan nama itu menjadi file view.
5. View membaca model dan menghasilkan HTML.

## 🎭 Tiga Peran

| Bagian | Tugas | Dibuat oleh |
| --- | --- | --- |
| **Controller** | Menerima request dan mengatur prosesnya | Anda |
| **Model** | Membawa data dari controller ke view | Diisi oleh Anda |
| **View** | Menampilkan data | Anda |
| `DispatcherServlet` | **Front controller**, pintu masuk request | **Sudah disediakan Spring** |

:::tip
Controller sebaiknya tipis. Aturan bisnis diletakkan di service, seperti pada aplikasi berlapis.
:::

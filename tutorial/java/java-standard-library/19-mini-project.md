---
sidebar_position: 20
title: 'Mini Project: Pencatat Pengeluaran'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menggabungkan beberapa API Standard Library dalam satu program.
:::

## 🎯 Kebutuhan

Kita akan membuat **pencatat pengeluaran** sederhana yang:

1. menyimpan data ke file teks;
2. membaca kembali data tersebut;
3. menolak baris yang tidak valid dan mencatatnya;
4. menghitung total dengan presisi;
5. menampilkan laporan dalam format Indonesia.

## 🧰 API yang Dipakai

| Kebutuhan | API | Materi |
| --- | --- | --- |
| ID unik | `UUID` | [Random dan UUID](./11-random-dan-uuid.md) |
| Nilai uang | `BigDecimal` | [BigDecimal](./06-biginteger-bigdecimal.md) |
| Tanggal | `LocalDate`, `DateTimeFormatter` | [Tanggal dan Waktu](./08-tanggal-dan-waktu.md) |
| Validasi | `Objects` | [Class Objects](./02-class-objects.md) |
| File | `Files`, `Path` | [Path dan Files](./12-path-dan-files.md) |
| Tampilan | `NumberFormat`, `Locale` | [Format dan Locale](./07-format-angka-locale.md) |
| Catatan masalah | `Logger` | [Logging](./17-logging.md) |

Format setiap baris data adalah `id;tanggal;kategori;jumlah`. Karena `;` menjadi pemisah, kategori tidak boleh mengandung karakter tersebut.

## 💻 Program Lengkap

```java
import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.file.Files;
import java.nio.file.Path;
import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.TreeMap;
import java.util.UUID;
import java.util.logging.Level;
import java.util.logging.Logger;

public class Main {
    private static final Logger LOG = Logger.getLogger(Main.class.getName());
    private static final Locale INDONESIA = Locale.forLanguageTag("id-ID");
    private static final DateTimeFormatter TAMPILAN =
            DateTimeFormatter.ofPattern("d MMMM uuuu", INDONESIA);

    record Pengeluaran(UUID id, LocalDate tanggal, String kategori, BigDecimal jumlah) {
        Pengeluaran {
            Objects.requireNonNull(id, "id wajib diisi");
            Objects.requireNonNull(tanggal, "tanggal wajib diisi");
            Objects.requireNonNull(jumlah, "jumlah wajib diisi");
            if (kategori == null || kategori.isBlank()
                    || kategori.contains(";") || kategori.contains("\n")) {
                throw new IllegalArgumentException("kategori tidak valid");
            }
            if (jumlah.signum() <= 0) {
                throw new IllegalArgumentException("jumlah harus lebih dari nol");
            }
        }

        static Pengeluaran baru(String tanggal, String kategori, String jumlah) {
            return new Pengeluaran(UUID.randomUUID(), LocalDate.parse(tanggal),
                    kategori, new BigDecimal(jumlah));
        }

        String keBaris() {
            return String.join(";", id.toString(), tanggal.toString(),
                    kategori, jumlah.toPlainString());
        }

        static Pengeluaran dariBaris(String baris) {
            String[] bagian = baris.split(";", -1);
            if (bagian.length != 4) {
                throw new IllegalArgumentException("jumlah kolom harus 4");
            }
            return new Pengeluaran(UUID.fromString(bagian[0]), LocalDate.parse(bagian[1]),
                    bagian[2], new BigDecimal(bagian[3]));
        }
    }

    static void simpan(Path file, List<Pengeluaran> data) throws IOException {
        Files.write(file, data.stream().map(Pengeluaran::keBaris).toList());
    }

    static List<Pengeluaran> muat(Path file) throws IOException {
        List<Pengeluaran> hasil = new ArrayList<>();
        List<String> semua = Files.readAllLines(file);

        for (int i = 0; i < semua.size(); i++) {
            try {
                hasil.add(Pengeluaran.dariBaris(semua.get(i)));
            } catch (IllegalArgumentException | DateTimeParseException e) {
                LOG.log(Level.WARNING, "Baris {0} dilewati: {1}",
                        new Object[] {i + 1, e.getMessage()});
            }
        }
        return hasil;
    }

    static void cetakLaporan(List<Pengeluaran> data) {
        NumberFormat rupiah = NumberFormat.getCurrencyInstance(INDONESIA);
        Map<String, BigDecimal> perKategori = new TreeMap<>();
        BigDecimal total = BigDecimal.ZERO;

        System.out.println("=== Daftar Pengeluaran ===");
        for (Pengeluaran p : data) {
            System.out.printf("%-18s %-12s %s%n",
                    p.tanggal().format(TAMPILAN), p.kategori(), rupiah.format(p.jumlah()));
            perKategori.merge(p.kategori(), p.jumlah(), BigDecimal::add);
            total = total.add(p.jumlah());
        }

        System.out.println();
        System.out.println("=== Total per Kategori ===");
        perKategori.forEach((kategori, jumlah) ->
                System.out.printf("%-12s %s%n", kategori, rupiah.format(jumlah)));

        System.out.println();
        System.out.println("Total    : " + rupiah.format(total));
        if (!data.isEmpty()) {
            BigDecimal rata = total.divide(BigDecimal.valueOf(data.size()), 2, RoundingMode.HALF_UP);
            System.out.println("Rata-rata: " + rupiah.format(rata));
        }
    }

    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("pengeluaran", ".txt");

        simpan(file, List.of(
                Pengeluaran.baru("2026-11-02", "Makan", "35000"),
                Pengeluaran.baru("2026-11-03", "Transport", "18000"),
                Pengeluaran.baru("2026-11-05", "Makan", "42500")));

        // baris rusak untuk menguji penanganan error
        Files.writeString(file, "data rusak\n", java.nio.file.StandardOpenOption.APPEND);

        cetakLaporan(muat(file));
    }
}
```

📌 Contoh output (nilainya akan berbeda di komputer Anda):

```text
=== Daftar Pengeluaran ===
2 November 2026    Makan        Rp35.000,00
3 November 2026    Transport    Rp18.000,00
5 November 2026    Makan        Rp42.500,00

=== Total per Kategori ===
Makan        Rp77.500,00
Transport    Rp18.000,00

Total    : Rp95.500,00
Rata-rata: Rp31.833,33
Nov 29, 2026 4:24:17 PM Main muat
WARNING: Baris 4 dilewati: jumlah kolom harus 4
```

Peringatan dari logger dikirim ke *standard error*, sehingga posisinya di terminal dapat berbeda dari output laporan. Tampilan peringatannya juga mengikuti pengaturan komputer.

## 🔍 Hal yang Perlu Diperhatikan

* **Validasi ada di dalam record**, sehingga data yang dimuat dari file diperiksa dengan aturan yang sama seperti data baru.
* **Data disimpan dalam format netral**: tanggal ISO dan angka tanpa format Rupiah. Format Indonesia hanya dipakai saat tampil.
* **Satu baris rusak tidak menggagalkan semuanya.** Baris tersebut dicatat lalu dilewati.
* `UUID` dibuat acak, tetapi tidak ditampilkan di laporan.
* Contoh ini memakai file sementara. Untuk menyimpan data permanen, gunakan lokasi pilihan Anda. Perhatikan bahwa `simpan` **menimpa** isi file.

## 🚀 Tantangan

1. Baca pengeluaran baru dari input pengguna dengan `Scanner`.
2. Tambahkan filter pengeluaran berdasarkan bulan.
3. Baca lokasi file data dari `Properties`.
4. Buat salinan cadangan file sebelum menyimpan.
5. Tambahkan [unit test](/java/java-unit-test) untuk `dariBaris`.

## 🎯 Ringkasan

Program yang berguna dapat dibangun hanya dengan JDK. Pisahkan penyimpanan, validasi, dan tampilan agar setiap bagian mudah diubah.

---
sidebar_position: 17
title: 'Ringkasan dan Troubleshooting'
---

## 🗺️ Peta Konsep

| Konsep | Penjelasan |
| --- | --- |
| **Autentikasi** | Siapa Anda: nama pengguna dan password, atau token |
| **Otorisasi** | Apa yang boleh Anda lakukan: berdasarkan role |
| **Filter keamanan** | Spring Security bekerja lewat servlet filter, diaktifkan oleh `AbstractSecurityWebApplicationInitializer` |
| **`SecurityFilterChain`** | Aturan keamanan HTTP. Boleh lebih dari satu, dibedakan dengan `securityMatcher` dan `@Order` |
| **`UserDetailsService`** | Sumber data pengguna: memori atau JDBC |
| **`PasswordEncoder`** | Penanganan password: `{noop}` dan `{bcrypt}` |
| **CSRF** | Token pada setiap formulir. Aktif secara bawaan |

## 🧩 Konfigurasi Akhir

Gabungan dari semua bab, pada project uji:

```java title="config/KeamananConfig.java"
@Configuration
@EnableWebSecurity
public class KeamananConfig {

    @Bean
    public UserDetailsService userDetailsService(DataSource securityDataSource) {
        return new JdbcUserDetailsManager(securityDataSource);
    }

    @Bean
    @Order(3)
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(DispatcherType.FORWARD, DispatcherType.ERROR).permitAll()
                        .requestMatchers("/resources/**", "/publik").permitAll()
                        .requestMatchers("/").hasRole("KARYAWAN")
                        .requestMatchers("/pemimpin/**").hasRole("MANAJER")
                        .requestMatchers("/sistem/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .formLogin(form -> form
                        .loginPage("/tampilkan-login")
                        .loginProcessingUrl("/proses-login")
                        .permitAll())
                .oauth2Login(oauth2 -> oauth2.loginPage("/tampilkan-login"))
                .logout(logout -> logout.permitAll())
                .exceptionHandling(ex -> ex.accessDeniedPage("/akses-ditolak"));
        return http.build();
    }
}
```

## 🆚 Perbedaan dengan Kursus

| Kursus (Spring Security 5) | Seri ini (Spring Security 7) |
| --- | --- |
| `extends WebSecurityConfigurerAdapter` | Bean `SecurityFilterChain` |
| `configure(AuthenticationManagerBuilder)` dan `inMemoryAuthentication()` | Bean `UserDetailsService` |
| `authorizeRequests()` dan `antMatchers()` | `authorizeHttpRequests()` dan `requestMatchers()` |
| Konfigurasi gaya berantai dengan `.and()` | Lambda DSL |
| Hanya request awal yang diperiksa | Semua dispatch diperiksa, termasuk FORWARD |
| c3p0 | HikariCP |
| Hash dibuat lewat situs web | Hash dibuat dengan `PasswordEncoder` |
| `GET /logout` | `POST /logout` dengan token CSRF |

## 💥 Troubleshooting

| Gejala | Periksa |
| --- | --- |
| Halaman login kustom mengalihkan ke dirinya sendiri | Tambahkan `dispatcherTypeMatchers(FORWARD, ERROR).permitAll()`. Lihat [bab login kustom](/spring/springframework/spring-security/login-form-kustom) |
| CSS pada halaman login tidak termuat | `requestMatchers("/resources/**").permitAll()` |
| Login atau logout menghasilkan 403 | Formulir tidak membawa token CSRF. Pakai `form:form`, atau tambahkan token manual |
| 405 pada request POST yang ditolak | Halaman akses ditolak memakai `@GetMapping`. Ganti dengan `@RequestMapping` |
| `GET /logout` menghasilkan 404 | Logout harus POST |
| Pesan galat login tidak tampil | Halaman kustom harus memeriksa `param.error` sendiri |
| Aplikasi tidak mulai, semua halaman 503 | Lihat bagian *Melihat Galat Startup* di bawah |
| 503 setelah mengubah `DB_PASSWORD` | Variabel dibaca saat startup. Setel di terminal yang sama, lalu jalankan ulang |
| `IllegalArgumentException: ... must have a password encoding prefix` | Password di database tanpa `{noop}` atau `{bcrypt}` |
| Login selalu gagal setelah migrasi ke bcrypt | Kolom `password` kurang dari 68 karakter, atau hash terpotong |
| `hasRole("KARYAWAN")` selalu menolak pengguna dari database | Pada tabel `authorities`, tulis `ROLE_KARYAWAN`, bukan `KARYAWAN` |
| Filter keamanan tidak aktif | Class `SecurityWebAppInitializer` belum dibuat |
| `Unable to locate a supported JSON message converter` | Tambahkan Jackson, terutama untuk `oauth2Login` |
| Token JWT kedaluwarsa masih diterima | Toleransi selisih jam bawaan. Atur `JwtTimestampValidator` |
| Klaim `roles` pada JWT memuat `FACTOR_PASSWORD` | Saring hanya yang berawalan `ROLE_` |

## 🔍 Melihat Galat Startup

Jika semua halaman menjawab 503, aplikasi gagal dimulai tetapi pesan galatnya tidak tampak. Pada percobaan, `mvn -q jetty:run` tidak mencetak penyebabnya, karena Jetty mencatat lewat SLF4J yang belum memiliki implementasi.

Tambahkan sementara:

```xml
<dependency>
    <groupId>org.slf4j</groupId>
    <artifactId>slf4j-simple</artifactId>
    <version>2.0.17</version>
    <scope>runtime</scope>
</dependency>
```

Lalu jalankan `mvn jetty:run` **tanpa** `-q`, dan cari baris `Caused by`. Pada percobaan, cara ini menampilkan penyebab asli, misalnya `Unable to locate a supported JSON message converter`. Hapus dependency itu setelah selesai.

## ✅ Praktik yang Baik

* **Jangan** menyimpan password polos. Pakai `{bcrypt}`.
* Biarkan CSRF **aktif** untuk aplikasi berbasis browser.
* Simpan rahasia, seperti password database, kunci JWT, dan client secret, di environment variable.
* Pembatasan URL di server adalah keamanan sebenarnya. Tag JSP hanya mengatur tampilan.
* Letakkan aturan khusus lebih dulu dan `anyRequest()` paling akhir.
* Gunakan HTTPS pada produksi.
* Beri masa berlaku pendek pada token.
* Jangan mencatat password atau token pada log.

## 🏋️ Latihan

1. Tambahkan role `HRD` dan halaman `/hrd` yang hanya bisa dibuka role itu.
2. Ubah aturan `/pemimpin/**` agar bisa dibuka `MANAJER` **atau** `ADMIN` dengan `hasAnyRole`.
3. Tambahkan pengguna baru langsung di database dengan hash bcrypt buatan Anda sendiri, lalu coba login.
4. Pada project peserta, amankan halaman daftar dan batasi tombol hapus hanya untuk `ADMIN`. Ingat bahwa tombol hapus memakai `<form>` biasa.
5. Buat endpoint `GET /api/peserta` yang mengembalikan data dan hanya bisa diakses dengan token JWT.

## ➡️ Selanjutnya

Materi berikutnya pada kursus ini adalah **Spring REST**: membangun API dengan JSON. Bab JWT di seri ini adalah pengantar yang berguna untuk mengamankannya.

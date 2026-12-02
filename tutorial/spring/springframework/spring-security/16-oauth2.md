---
sidebar_position: 16
title: 'Tambahan: OAuth2 Login'
---

:::info Bab tambahan
Bab ini juga di luar kursus. Alur login penuh dengan penyedia sungguhan membutuhkan *client id* dan *client secret* dari akun Anda, sehingga yang **diuji** di sini adalah: konfigurasi aktif, dan pengguna dialihkan ke penyedia dengan parameter yang benar. Bagian yang bergantung pada penyedia sungguhan ditandai.
:::

## 🤔 Apa itu OAuth2?

**OAuth2** adalah standar untuk **mendelegasikan akses**. Contoh yang paling akrab: tombol **"Login dengan GitHub"** atau "Login dengan Google". Aplikasi Anda tidak pernah melihat password GitHub pengguna.

| Peran | Pada contoh kita |
| --- | --- |
| **Resource owner** | Pengguna |
| **Client** | Aplikasi kita |
| **Authorization server** | GitHub: memverifikasi pengguna dan menerbitkan token |
| **Resource server** | API GitHub: menyajikan data pengguna jika token valid |

## 🔄 Alur Authorization Code

```
1. Pengguna menekan "Login dengan GitHub"
2. Aplikasi mengalihkan browser ke GitHub (authorization endpoint)
3. Pengguna login di GitHub dan menyetujui akses
4. GitHub mengalihkan kembali ke aplikasi dengan sebuah code
5. Aplikasi menukar code dengan access token (komunikasi server ke server)
6. Aplikasi memakai token untuk membaca profil pengguna
7. Pengguna dianggap sudah login
```

Langkah 5 dilakukan di sisi server dengan *client secret*, sehingga token tidak melewati browser.

## 🛠️ Langkah

1. Mendaftarkan aplikasi di penyedia, untuk mendapat *client id* dan *secret*.
2. Menambahkan dependency.
3. Mendaftarkan `ClientRegistration`.
4. Mengaktifkan `oauth2Login`.
5. Menambahkan tombol pada halaman login.

## 1️⃣ Mendaftarkan Aplikasi (di Penyedia)

*Tidak dicoba di sini.* Pada GitHub, buat **OAuth App** di pengaturan developer. Isi **callback URL** dengan:

```
http://localhost:8080/login/oauth2/code/github
```

Alamat itu sama persis dengan `redirect_uri` yang dikirim aplikasi pada percobaan di bawah. GitHub lalu memberi *client id* dan *client secret*. Simpan keduanya di environment variable:

```bash
export GITHUB_CLIENT_ID='...'
export GITHUB_CLIENT_SECRET='...'
```

## 2️⃣ Dependency

```xml title="pom.xml"
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-oauth2-client</artifactId>
    <version>7.2.0</version>
</dependency>
<dependency>
    <groupId>tools.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>3.3.0</version>
</dependency>
```

Jackson dibutuhkan untuk membaca respons JSON dari penyedia. Tanpanya, aplikasi gagal dimulai:

```text
Factory method 'filterChain' threw exception with message:
Unable to locate a supported JSON message converter
```

## 3️⃣ Client Registration

Spring menyediakan pengaturan siap pakai untuk penyedia populer lewat `CommonOAuth2Provider`:

```java title="config/OAuth2Config.java"
package com.timposulabs.keamanan.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.security.config.oauth2.client.CommonOAuth2Provider;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.registration.InMemoryClientRegistrationRepository;

@Configuration
public class OAuth2Config {

    @Bean
    public ClientRegistrationRepository clientRegistrationRepository(Environment env) {
        ClientRegistration github = CommonOAuth2Provider.GITHUB.getBuilder("github")
                .clientId(env.getRequiredProperty("GITHUB_CLIENT_ID"))
                .clientSecret(env.getRequiredProperty("GITHUB_CLIENT_SECRET"))
                .build();
        return new InMemoryClientRegistrationRepository(github);
    }
}
```

`getBuilder("github")` memberi nama **registration id** `github`, yang akan muncul di URL. Daftarkan `OAuth2Config` pada konfigurasi root:

```java title="config/WebAppInitializer.java"
return new Class<?>[] {KeamananConfig.class, DatabaseConfig.class, JwtConfig.class, OAuth2Config.class};
```

## 4️⃣ Mengaktifkan oauth2Login

```java title="config/KeamananConfig.java"
http
        .authorizeHttpRequests(...)
        .formLogin(...)
        .oauth2Login(oauth2 -> oauth2.loginPage("/tampilkan-login"))
        .logout(...)
```

`loginPage` memakai halaman login kita, supaya tombol OAuth2 dan form biasa berada di satu tempat.

## 5️⃣ Tombol pada Halaman Login

```html title="webapp/WEB-INF/view/login-bootstrap.jsp"
<hr>
<a class="btn btn-outline-dark w-100"
   href="${pageContext.request.contextPath}/oauth2/authorization/github">Login dengan GitHub</a>
```

Alamat `/oauth2/authorization/{registrationId}` disediakan Spring Security. Anda tidak menulis controller.

## ▶️ Hasil Percobaan

Dengan *client id* dan *secret* palsu, untuk menguji konfigurasi saja:

```bash
curl -i http://localhost:8080/oauth2/authorization/github
```

```text title="Output"
HTTP/1.1 302 Found
Location: https://github.com/login/oauth/authorize?response_type=code&client_id=uji-client-id&scope=read:user&state=<acak>&redirect_uri=http://localhost:8080/login/oauth2/code/github&code_challenge=Ub7sixu...&code_challenge_method=S256
```

| Parameter | Arti |
| --- | --- |
| `response_type=code` | Alur Authorization Code |
| `client_id` | Identitas aplikasi kita di GitHub |
| `scope=read:user` | Izin yang diminta: membaca profil pengguna |
| `state` | Nilai acak yang diperiksa saat kembali, untuk menolak permintaan palsu |
| `redirect_uri` | Tujuan GitHub mengembalikan pengguna |
| `code_challenge`, `S256` | **PKCE**: lapisan keamanan tambahan pada pertukaran code |

Percobaan lain:

| Percobaan | Hasil |
| --- | --- |
| Halaman login memuat tautan "Login dengan GitHub" | Ya |
| `GET /login/oauth2/code/github?code=xyz&state=palsu` | 302 ke `/tampilkan-login?error`: `state` tidak cocok, ditolak |
| Login form biasa dan API JWT | Tetap berjalan seperti sebelumnya |

**Tidak diuji**: penukaran code dengan token dan pembacaan profil GitHub, karena membutuhkan akun dan aplikasi OAuth sungguhan.

## 👤 Setelah Login: Role

Pengguna yang masuk lewat OAuth2 tidak ada pada tabel `users` kita, sehingga tidak punya role seperti `KARYAWAN`. Aturan `hasRole("KARYAWAN")` akan menolaknya. Ada dua pendekatan umum:

* **Memetakan** pengguna OAuth2 ke role lokal, misalnya dengan `OAuth2UserService` yang mencari atau membuat pengguna lokal dan memberinya role.
* Membuat aturan khusus untuk pengguna OAuth2, misalnya hanya boleh membuka halaman tertentu.

Keduanya *tidak dicoba* pada seri ini. Rancang pemetaannya sesuai kebutuhan aplikasi Anda.

## 🧭 OAuth2 sebagai Resource Server

Pada bab JWT, aplikasi kita menerbitkan token sendiri. Pada sistem yang lebih besar, token biasanya diterbitkan oleh **authorization server** terpisah, misalnya Keycloak atau penyedia identitas lain. Aplikasi kita lalu hanya **memverifikasi** token itu. Kodenya hampir sama dengan bab JWT: `oauth2ResourceServer().jwt()`. Bedanya, `JwtDecoder` dibuat dari alamat penerbit (*issuer*), sehingga kunci verifikasinya diambil dari penerbit itu. Skenario ini tidak dicoba di sini.

## ⚠️ Catatan Keamanan

* Simpan *client secret* di environment variable atau penyimpanan rahasia, bukan di Git.
* Minta **scope seperlunya**.
* Gunakan HTTPS pada produksi. `http://localhost` hanya untuk pengembangan.
* Jangan menganggap OAuth2 otomatis berarti autentikasi. Untuk mengetahui **siapa** pengguna, penyedia biasanya memakai lapisan **OpenID Connect** di atas OAuth2.

---
sidebar_position: 5
title: 'Struktur Project Spring Boot'
---

## 📁 File Utama dari Spring Initializr

```
quickstart
├── .mvn/wrapper/maven-wrapper.properties
├── mvnw
├── mvnw.cmd
├── pom.xml
└── src
    ├── main
    │   ├── java/com/timposulabs/quickstart
    │   └── resources
    │       ├── application.properties
    │       ├── static
    │       └── templates
    └── test/java/com/timposulabs/quickstart
```

## 1️⃣ Maven Wrapper

`mvnw` (macOS/Linux) dan `mvnw.cmd` (Windows) menjalankan Maven dengan **versi yang ditentukan project**. Versi tersebut ditulis di `.mvn/wrapper/maven-wrapper.properties`. Jika belum tersedia di komputer, Maven diunduh otomatis.

Simpan `mvnw`, `mvnw.cmd`, dan folder `.mvn` di Git agar semua anggota tim dan server CI memakai versi yang sama.

:::tip
Jika muncul `Permission denied` di macOS atau Linux, jalankan `chmod +x mvnw`.
:::

## 2️⃣ `pom.xml`

Berisi *parent*, koordinat project, versi Java, daftar dependency, dan `spring-boot-maven-plugin`. Plugin tersebut menyediakan perintah `spring-boot:run` dan membuat JAR yang bisa langsung dijalankan.

## 3️⃣ `application.properties`

Tempat konfigurasi aplikasi:

```properties
spring.application.name=quickstart
```

Format YAML (`application.yaml`) juga didukung. Pilih **salah satu** agar tidak membingungkan.

## 4️⃣ `static` dan `templates`

| Folder | Isi | Cara akses |
| --- | --- | --- |
| `static` | CSS, JavaScript, gambar | Langsung lewat URL. `static/css/gaya.css` menjadi `/css/gaya.css` |
| `templates` | Template halaman, misalnya Thymeleaf | Lewat controller |

:::warning
Jangan memakai folder `src/main/webapp` pada aplikasi yang dikemas sebagai **JAR**. Folder tersebut ditujukan untuk kemasan WAR.
:::

:::warning
Isi `static` bisa diunduh siapa pun yang bisa mengakses aplikasi, kecuali dibatasi aturan keamanan. Jangan menaruh file rahasia di sana.
:::

## 5️⃣ Folder Test

Initializr membuat satu test yang memuat *Application Context*:

```java
@SpringBootTest
class QuickstartApplicationTests {

    @Test
    void contextLoads() {
    }
}
```

Walaupun kosong, test ini gagal jika *Application Context* tidak bisa dibuat, misalnya karena konfigurasi yang salah. Testing dibahas pada seri [Spring Boot Unit Test](/spring/springboot-unit-test).

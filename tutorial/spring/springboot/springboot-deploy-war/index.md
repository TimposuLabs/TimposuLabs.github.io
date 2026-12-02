---
sidebar_position: 14
---

# Deploy WAR ke Tomcat

:::info Materi tambahan
Seri ini **tidak ada** di CC kursus Udemy. Pada kursus, topik ini hanya berupa dua lecture FAQ tanpa caption (WAR dengan JSP dan WAR dengan Thymeleaf). Isinya disusun sendiri dan **dicoba sungguhan** dengan Spring Boot 4.0.1, Thymeleaf, dan Apache Tomcat 11.0.15.
:::

## 🤔 Apa yang Dipelajari?

Secara bawaan, Spring Boot menghasilkan **JAR** yang membawa Tomcat sendiri dan dijalankan dengan `java -jar`. Namun sebagian organisasi sudah punya **Tomcat** (atau server aplikasi lain) yang terpasang, dan mengharuskan aplikasi dipasang ke sana sebagai **WAR**.

Seri ini menunjukkan cara mengubah project Spring Boot menjadi WAR, memasangnya ke Tomcat yang terpisah, dan apa saja yang berubah.

## ✍️ Materi

1. JAR dan WAR: kapan memakai yang mana.
2. Mengubah project menjadi WAR.
3. Memasang WAR ke Tomcat.
4. Ringkasan dan troubleshooting.

## 📚 Studi Kasus

Aplikasi kecil `halo-war`: satu halaman Thymeleaf, satu file CSS, dan satu endpoint REST. Cukup untuk membuktikan bahwa tampilan, aset statis, dan REST bekerja setelah dipasang di Tomcat.

## 💻 Prasyarat

* [Spring Boot Quickstart](/spring/springboot/springboot-quickstart)
* [Spring Boot MVC dengan Thymeleaf](/spring/springboot/springboot-mvc)
* JDK 21 atau lebih baru dan Maven 3.

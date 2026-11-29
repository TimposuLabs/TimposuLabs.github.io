---
sidebar_position: 2
title: 'Cara Install Maven'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memasang Maven dan memverifikasinya di Windows, Linux, atau macOS.
:::

Untuk menginstal Apache Maven, kita hanya perlu beberapa step:

1. men-download file zip Maven.
2. unzip ke folder Maven.
3. dan mengkonfigurasi environment variables.

Maven tidak tergantung pada sistem operasi tertentu, karena maven berjalan di atas JVM, jadi pastikan Java sudah terinstall. 

## Download Apache Maven

Untuk download Maven kunjungi [https://maven.apache.org/download.cgi](https://maven.apache.org/download.cgi), pada tutorial ini saya mendownload versi file Binary zip archive:



## Setting Path

Agar JDK dan Maven dapat dipanggil dari terminal, kita perlu mendaftarkan folder `bin` masing-masing ke variable **Path** sistem operasi. Kita mulai dari JDK, lalu Maven.

### Setting Path di Windows

Untuk setting path, bisa dilakukan di pengaturan Environment Variables Windows, pada menu Search Windows Start ketik `Environment` lalu pilih `Edit the system environment variables`. 

![Environment Variables](/img/general/environment-windows.jpg "Environment Variables")

Selanjutnya akan muncul window system properties, lanjut pilih Environment Variables.

![Environment Variables](/img/general/environment-windows2.jpg "Environment Variables")

Kemudian pada bagian System variables edit variable yang bernama **Path** lalu klik edit untuk mengubahnya.

![Environment Variables](/img/general/environment-windows3.jpg "Environment Variables")

Klik **New** untuk menambah variable baru.

![Environment Variables](/img/general/environment-windows4.jpg "Environment Variables")

Tambahkan lokasi folder OpenJDK yang sudah diekstrak, contoh lokasi ada di `C:\Program Files\Java\jdk-17\bin`, lalu klik **OK**. 

![Environment Variables](/img/java/environment-windows-path.jpg "Environment Variables")

Selanjutnya kita akan mencoba JDK dan JRE apakah sudah terinstal dengan baik dan benar di Windows. Buka command prompt dengan cara ketik `cmd` pada menu start windows dan masukan perintah `java -version` dan `javac -version`.

Perintah `java -version` untuk melakukan pengecekan terhadap versi JRE yang ada. Jika versi Java keluar seperti gambar dibawah ini, maka JRE berhasil terinstall.

![Java Version Windows](/img/java/java-version-win.jpg "Java Version Windows")

Perintah `javac -version` untuk melakukan pengecekan terhadap versi Java Compiler yang ada. Jika versi `javac` keluar seperti gambar dibawah ini, maka JDK berhasil terinstall.

![Javac Version Windows](/img/java/javac-version-win.jpg "Javac Version Windows")

Jika berhasil, JDK sudah siap. Selanjutnya, kita memasang Maven.

### Setting Maven di Windows

1. Ekstrak file zip Maven ke sebuah folder, misalnya `C:\Tools\apache-maven-3.9.9`.
2. Buka **Environment Variables** seperti langkah sebelumnya.
3. Tambahkan system variable **`JAVA_HOME`** yang berisi folder JDK, **tanpa** `\bin`. Contoh: `C:\Program Files\Java\jdk-21`.
4. Tambahkan folder `bin` milik Maven ke **Path**, misalnya `C:\Tools\apache-maven-3.9.9\bin`.
5. Tutup semua terminal, lalu buka terminal **baru**.
6. Verifikasi dengan perintah berikut.

```powershell
mvn -version
```

Hasilnya menampilkan versi Maven, `Maven home`, dan versi Java yang dipakai, mirip dengan contoh pada bagian Linux di bawah. Pastikan versi Java-nya sesuai dengan yang Anda inginkan.

### Setting Path di Linux dan Mac OS

Untuk setting path di Linux dan macOS, kita perlu menambahkan baris di bawah ini ke file `.bashrc`, `.profile`, atau `.zshrc` di home directory. Pada contoh ini, Maven berada di `/opt/maven-3.9.9`.

1. Pindah ke home directory anda:

```
cd ~
```

2. Buka file `.bashrc` atau `.profile` atau `.zshrc`.

3. Tambahkan baris di bawah ini, lalu sesuaikan dengan lokasi Maven dan JDK Anda.

```
export JAVA_HOME=/opt/jdk-21.0.6+7
export MAVEN_HOME=/opt/maven-3.9.9
export PATH=$MAVEN_HOME/bin:$PATH
```

Selanjutnya kita akan mencoba verifikasi apakah Maven sudah terinstal dengan baik dan benar di Linux atau Mac. Buka terminal baru (atau jalankan `source` pada file yang diubah) dan masukan perintah `mvn -version`.

```
mvn -version

Apache Maven 3.9.9 (cecedd343002696d0abb50b32b541b8a6ba2883f)
Maven home: /opt/maven-3.9.9
Java version: 21.0.6, vendor: Eclipse Adoptium, runtime: /opt/jdk-21.0.6+7
Default locale: en_US, platform encoding: UTF-8
OS name: "linux", version: "6.12.15-200.fc41.x86_64", arch: "amd64", family: "unix"
```

Jika berhasil mengeluarkan output seperti contoh di atas, maka maven sudah terinstal.

## Latihan

1. Jalankan `mvn -version`, lalu catat versi Maven dan Java yang dipakai.
2. Apa perbedaan isi `JAVA_HOME` dan Path?

## Ringkasan

Maven memerlukan JDK. Atur `JAVA_HOME`, tambahkan folder `bin` Maven ke Path, lalu verifikasi dengan `mvn -version`.

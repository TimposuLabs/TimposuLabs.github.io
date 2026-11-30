---
sidebar_position: 4
title: 'Cara Install Java'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memasang JDK dan memeriksa hasilnya.
:::

Untuk mengembangkan aplikasi Java, setidaknya kita membutuhkan compiler dan runtime Java. Seperti yang sudah diterangkan pada [artikel sebelumnya](/java/java-dasar/jdk-jre-jvm), kita membutuhkan dua paket aplikasi yaitu :

* JDK (Java Development Kit), paket aplikasi untuk melakukan kompilasi source kode Java menjadi binary/bytecode Java.
* JRE (Java Runtime Environment), paket aplikasi untuk menjalankan file binary/bytecode Java yang telah dicompile Java.

Tapi kita cukup menginstall JDK saja, karena di dalam paket JDK sudah terdapat JRE. Jadi, kita cukup mendownload JDK saja, untuk menginstall Java.

Untuk menginstal JDK sebenarnya ada beberapa cara, bisa dengan cara instalasi manual dan instalasi melalui repositori. Pada tutorial ini kita akan menggunakan cara manual.

## Download JDK

Pada seri tutorial ini kita memakai **JDK 25**, yaitu versi LTS (*Long Term Support*). Distribusi yang disarankan adalah [Eclipse Temurin](https://adoptium.net/temurin/releases/), karena gratis, *open source*, dan menerima pembaruan.

:::info
Distribusi lain, misalnya [Oracle JDK](https://www.oracle.com/java/technologies/downloads/) atau [Amazon Corretto](https://aws.amazon.com/corretto/), juga dapat dipakai. Proses instalasinya mirip, jadi silakan menyesuaikan.
:::

Pada halaman unduhan, pilih versi **25**, paket **JDK**, lalu sesuaikan sistem operasi dan arsitektur komputer Anda.

:::note
Sebagian screenshot di halaman ini masih menampilkan JDK 17. Langkahnya sama, tetapi nomor versi dan nama folder di komputer Anda akan berbeda.
:::

JDK tersedia untuk Linux, Windows, dan macOS. Pada tutorial ini kita memakai format arsip (`zip`/`tar.gz`), jadi cukup diunduh dan diekstrak ke direktori / folder yang diinginkan. Isi direktori JDK setelah diekstrak kurang lebih seperti gambar di bawah ini (isi direktori setiap sistem operasi mungkin ada perbedaan, di bawah ini isi direktori JDK pada Linux).

![Direktori JDK](/img/java/isi-jdk.png "Direktori JDK")

## Setting Path

Agar lokasi JDK bisa diketahui sistem operasi, kita perlu mendaftarkan lokasi direktori/folder `bin` yang ada di dalam direktori/folder JDK ke variable Path sistem operasi. Cara ini diperlukan agar kita bisa mengakses JDK dan JRE dari mana saja menggunakan command prompt / terminal.

### Setting Path di Windows

Untuk setting path, bisa dilakukan di pengaturan Environment Variables Windows, pada menu Search Windows Start ketik `Environment` lalu pilih `Edit the system environment variables`. 

![Environment Variables](/img/general/environment-windows.jpg "Environment Variables")

Selanjutnya akan muncul window system properties, lanjut pilih Environment Variables.

![Environment Variables](/img/general/environment-windows2.jpg "Environment Variables")

Kemudian pada bagian System variables edit variable yang bernama **Path** lalu klik edit untuk mengubahnya.

![Environment Variables](/img/general/environment-windows3.jpg "Environment Variables")

Klik **New** untuk menambah variable baru.

![Environment Variables](/img/general/environment-windows4.jpg "Environment Variables")

Tambahkan lokasi folder OpenJDK yang sudah diekstrak, misalnya `C:\Program Files\Java\jdk-25\bin` (sesuaikan dengan nama folder Anda), lalu klik **OK**. 

![Environment Variables](/img/java/environment-windows-path.jpg "Environment Variables")

Selanjutnya, buat juga variabel **JAVA_HOME**. Banyak *tool* Java memakai variabel ini. Pada bagian System variables, klik **New**, lalu isi:

| Isian | Nilai |
| --- | --- |
| Variable name | `JAVA_HOME` |
| Variable value | `C:\Program Files\Java\jdk-25` (tanpa `\bin`) |

Tutup lalu buka kembali Command Prompt agar perubahan terbaca.

Selanjutnya kita akan mencoba JDK dan JRE apakah sudah terinstal dengan baik dan benar di Windows. Buka command prompt dengan cara ketik `cmd` pada menu start windows dan masukkan perintah `java -version` dan `javac -version`.

Perintah `java -version` untuk melakukan pengecekan terhadap versi JRE yang ada. Jika versi Java keluar seperti gambar dibawah ini, maka JRE berhasil terinstall.

![Java Version Windows](/img/java/java-version-win.jpg "Java Version Windows")

Perintah `javac -version` untuk melakukan pengecekan terhadap versi Java Compiler yang ada. Jika versi `javac` keluar seperti gambar dibawah ini, maka JDK berhasil terinstall.

![Javac Version Windows](/img/java/javac-version-win.jpg "Javac Version Windows")

Jika berhasil, kita sudah siap membuat program Java di Windows.

### Setting Path di Linux

Untuk setting path di Linux, kita perlu menambahkan kode dibawah ini ke dalam file `.bashrc` atau `.profile` atau `.zshrc` yang ada pada directory home system anda. Misalnya lokasi direktori JDK berada di `/opt/jdk-25/`.

1. Pindah ke home directory anda:

```bash
cd $HOME
```

2. Buka file `.bashrc` atau `.profile` atau `.zshrc`.

3. Tambahkan baris dibawah ini, ganti direktori JDK dengan lokasi direktori instalasi Java anda.

```bash
export JAVA_HOME=/opt/jdk-25
export PATH=$JAVA_HOME/bin:$PATH
```

Selanjutnya kita akan mencoba JDK dan JRE apakah sudah terinstal dengan baik dan benar di Linux. Buka terminal baru (atau jalankan `source` pada file yang diubah, misalnya `source ~/.bashrc`), lalu masukkan perintah `java -version` dan `javac -version`.

Perintah `java -version` untuk melakukan pengecekan terhadap versi JRE yang ada. Jika versi Java keluar seperti gambar dibawah ini, maka JRE berhasil terinstall.

![Linux Java](/img/java/linux-java.png "Linux Java Terminal")

Perintah `javac -version` untuk melakukan pengecekan terhadap versi Java Compiler yang ada. Jika versi `javac` keluar seperti gambar dibawah ini, maka JDK berhasil terinstall.

![Linux Javac](/img/java/linux-javac.png "Linux Javac Terminal")

Jika berhasil, kita sudah siap membuat program Java di Linux.

### Setting Path di MacOS

Di macOS, *shell* bawaan pada versi modern adalah **zsh**, jadi tambahkan konfigurasi ke file `~/.zshrc`. Misalnya folder JDK sudah dipindahkan ke `/Library/Java/JavaVirtualMachines/`:

```bash
export JAVA_HOME="/Library/Java/JavaVirtualMachines/jdk-25.jdk/Contents/Home"
export PATH="$JAVA_HOME/bin:$PATH"
```

Sesuaikan nama folder dengan versi yang Anda unduh. Setelah itu buka terminal baru atau jalankan `source ~/.zshrc`.

Selanjutnya kita akan mencoba JDK dan JRE apakah sudah terinstal dengan baik dan benar di MacOS. Buka terminal console dan masukkan perintah `java -version` dan `javac -version`.

Perintah `java -version` untuk melakukan pengecekan terhadap versi JRE yang ada. Jika versi Java keluar seperti gambar dibawah ini, maka JRE berhasil terinstall.

![Mac Java](/img/java/mac-java.png "Mac Java Terminal")

Perintah `javac -version` untuk melakukan pengecekan terhadap versi Java Compiler yang ada. Jika versi `javac` keluar seperti gambar dibawah ini, maka JDK berhasil terinstall.

![Mac Javac](/img/java/mac-javac.png "Mac Javac Terminal")

Jika berhasil, kita sudah siap membuat program Java di MacOS.

## Latihan

1. Jalankan `java -version` dan `javac -version`, lalu catat versinya.
2. Tampilkan isi variabel `JAVA_HOME` di komputer Anda.

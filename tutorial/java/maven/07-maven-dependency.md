---
sidebar_position: 9
title: 'Maven Dependency'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu menambahkan dependency ke project dan memahami cara menjalankannya.
:::

Proyek  aplikasi jarang sekali berdiri sendiri, biasanya membutuhkan dukungan dari pihak lain, seperti tool atau library. Tanpa build tool seperti Apache Maven, untuk menambahkan library dari luar, kita harus melakukannya secara manual. Apache Maven mendukung dependency management, dimana kita tidak perlu me-manage secara manual proses penambahan dependency (tool atau library) ke dalam proyek aplikasi kita.

Saat kita menambahkan dependency ke project Maven, kita harus menentukan scope dependency tersebut, ada banyak scope yang ada di Maven, namun sebenarnya hanya beberapa saja yang sering kita gunakan, seperti:
* `compile`, ini adalah  scope default. Compile artinya dependency tersebut akan digunakan untuk build project, test project dan menjalankan project.
* `test`, scope untuk kebutuhan test; hanya tersedia saat compile dan menjalankan test.

Scope lain seperti `provided` dan `runtime` dibahas pada [Dependency Lanjutan](./dependency-lanjutan.md).

Contoh dalam `pom.xml`:

```xml
<dependencies>

    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter-api</artifactId>
        <scope>test</scope>
    </dependency>

</dependencies>
```

## Memasang Dependency

Untuk mencari dependency di maven bisa mengunjungi:

* https://central.sonatype.com/
* https://mvnrepository.com/

Contoh misalkan kita memasang dependency Gson, ke dalam `pom.xml`:

```xml
<dependency>
    <groupId>com.google.code.gson</groupId>
    <artifactId>gson</artifactId>
    <version>2.12.1</version>
</dependency>
```

Jika menggunakan IDE, dependency biasanya diunduh otomatis. Dari terminal, Maven mengunduh dependency **saat dibutuhkan** oleh perintah yang dijalankan, misalnya:

```bash
mvn compile
```

Tidak perlu memakai `mvn install` hanya untuk mengunduh dependency. `install` menjalankan lifecycle sampai menyalin artifact project ke local repository.

## Uji Coba

Melakukan ujicoba dependency Gson yang sudah terpasang.

* Membuat Model

```java
package com.timposulabs.belajar;

public class Person {

	private String firstName;
	private String lastName;
	
	public Person() {
	}
	
	public Person(String firstName, String lastName) {
		this.firstName = firstName;
		this.lastName = lastName;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}
	
}
```

* Class Main

```java
package com.timposulabs.belajar;

import com.google.gson.Gson;

public class App {
    public static void main(String[] args) {
        Gson gson = new Gson();
        
        Person ariel = new Person("Ariel", "Peterpan");
        String toJson = gson.toJson(ariel);
        
        System.out.println(toJson);
    }
}
```

Output:

```
{"firstName":"Ariel","lastName":"Peterpan"}
```

Jika sukses maka akan menampilkan output seperti di atas.

Simpan kedua file di folder `src/main/java/com/timposulabs/belajar/`. Isi `App.java` bawaan diganti dengan contoh di atas, dan baris `package` **tetap dipertahankan**.

## Menjalankan Aplikasi dengan Dependency

Perintah `java -cp` dengan JAR project saja **tidak cukup**, karena Gson tidak ada di dalamnya. Pilihannya:

* jalankan class `App` dari IDE;
* gunakan Exec Plugin:

```bash
mvn compile exec:java "-Dexec.mainClass=com.timposulabs.belajar.App"
```

* buat JAR yang menyertakan dependency, seperti pada [Distribution File](./09-distribution-file.md).

:::note Belum diuji
Contoh Gson, output-nya, dan perintah `exec:java` belum diuji ulang saat materi diperbarui, karena Gson dan sebagian komponen Exec Plugin tidak tersedia secara offline.
:::

## Latihan

1. Tambahkan library lain dari Maven Central, lalu pakai di `App`.
2. Mengapa JAR biasa tidak menyertakan Gson?

## Ringkasan

Deklarasikan dependency di `pom.xml`. Maven mengunduhnya saat dibutuhkan, tetapi JAR biasa tidak menyertakannya.

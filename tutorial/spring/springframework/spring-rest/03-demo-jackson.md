---
sidebar_position: 3
title: 'Demo Jackson: Membaca dan Menulis JSON'
---

Sebelum masuk ke Spring, kita berlatih dulu dengan Jackson lewat program Java biasa. Tidak ada Spring di sini.

## 🗺️ Langkah

1. Buat project Maven dan siapkan berkas JSON.
2. Tambahkan dependency Jackson.
3. Buat class `Student`.
4. Buat class `Driver` untuk membaca dan menulis JSON.
5. Tambahkan objek bersarang dan array.
6. Tangani properti yang tidak dikenal.

## 1️⃣ Project dan Berkas JSON

Kursus menyediakan project awal untuk diunduh dan diimpor ke Eclipse. Di sini cukup buat folder `jackson-demo` dengan struktur ini:

```text
jackson-demo/
├── pom.xml
├── data/
│   ├── sample-lite.json
│   └── sample-full.json
└── src/main/java/com/timposulabs/jacksondemo/
```

Dua berkas JSON-nya:

```json title="data/sample-lite.json"
{
  "id": 14,
  "firstName": "Mario",
  "lastName": "Rossi",
  "active": true
}
```

```json title="data/sample-full.json"
{
  "id": 14,
  "firstName": "Mario",
  "lastName": "Rossi",
  "active": true,
  "address": {
    "street": "100 Main St",
    "city": "Philadelphia",
    "state": "Pennsylvania",
    "zip": "19103",
    "country": "USA"
  },
  "languages": ["Java", "C#", "Python", "Javascript"]
}
```

`sample-lite` hanya berisi tipe dasar: angka, string, boolean. `sample-full` menambah **objek bersarang** (`address`) dan **array** (`languages`).

## 2️⃣ Dependency

```xml title="pom.xml"
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.timposulabs</groupId>
    <artifactId>jackson-demo</artifactId>
    <version>1.0-SNAPSHOT</version>
    <packaging>jar</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>tools.jackson.core</groupId>
            <artifactId>jackson-databind</artifactId>
            <version>3.3.0</version>
        </dependency>
    </dependencies>
</project>
```

Seperti pada [bab Maven](/spring/springframework/maven/mencari-dependency), koordinatnya bisa dicari di search.maven.org dengan kata kunci `jackson databind`.

## 3️⃣ Class Student

```java title="Student.java"
package com.timposulabs.jacksondemo;

public class Student {

    private int id;
    private String firstName;
    private String lastName;
    private boolean active;

    public Student() {
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
```

Field-nya sama dengan nama properti JSON, dan getter serta setter-nya lengkap, karena Jackson memakai method itu.

## 4️⃣ Class Driver

```java title="Driver.java"
package com.timposulabs.jacksondemo;

import java.io.File;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.SerializationFeature;
import tools.jackson.databind.json.JsonMapper;

public class Driver {

    public static void main(String[] args) {
        String berkas = args.length > 0 ? args[0] : "data/sample-lite.json";

        // 1. buat object mapper
        ObjectMapper mapper = JsonMapper.builder()
                .enable(SerializationFeature.INDENT_OUTPUT)
                .build();

        // 2. baca JSON dari berkas, lalu ubah menjadi objek Student
        Student student = mapper.readValue(new File(berkas), Student.class);

        // 3. cetak datanya
        System.out.println("First name = " + student.getFirstName());
        System.out.println("Last name = " + student.getLastName());

        // 4. tulis objek kembali sebagai JSON, dengan indentasi
        mapper.writeValue(new File("data/output.json"), student);
    }
}
```

Jalankan dari folder project:

```bash
mvn -q compile exec:java -Dexec.mainClass=com.timposulabs.jacksondemo.Driver
```

```text title="Output"
First name = Mario
Last name = Rossi
```

Dan berkas `data/output.json` terbentuk, rapi karena `INDENT_OUTPUT`:

```json title="data/output.json"
{
  "active" : true,
  "firstName" : "Mario",
  "id" : 14,
  "lastName" : "Rossi"
}
```

:::info Beda dari kursus dengan Jackson 3
* `ObjectMapper` pada Jackson 3 **tidak bisa diubah** setelah dibuat. Pada kursus ada `mapper.enable(SerializationFeature.INDENT_OUTPUT)`. Sekarang opsi itu dipasang saat membangun: `JsonMapper.builder().enable(...).build()`.
* Exception Jackson kini **unchecked**, sehingga `try`/`catch` tidak lagi wajib.
* Properti pada JSON hasil tulis **diurutkan menurut abjad**, bukan menurut urutan field. Itu sebabnya `active` muncul paling atas.
:::

## 5️⃣ Objek Bersarang dan Array

Ubah `Driver` agar membaca `data/sample-full.json`:

```bash
mvn -q compile exec:java -Dexec.mainClass=com.timposulabs.jacksondemo.Driver -Dexec.args="data/sample-full.json"
```

Pada kursus, sampai tahap ini program **gagal** dengan `UnrecognizedPropertyException`, karena `Student` belum punya properti `address`. Kita akan melihat sendiri perbedaannya di langkah 6. Yang jelas, agar datanya ikut terbaca, kita perlu menambah dua hal.

### Class Address

```java title="Address.java"
package com.timposulabs.jacksondemo;

public class Address {

    private String street;
    private String city;
    private String state;
    private String zip;
    private String country;

    public Address() {
    }

    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getZip() { return zip; }
    public void setZip(String zip) { this.zip = zip; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
}
```

### Tambahan pada Student

```java title="Student.java (tambahan)"
private Address address;
private String[] languages;

public Address getAddress() { return address; }
public void setAddress(Address address) { this.address = address; }
public String[] getLanguages() { return languages; }
public void setLanguages(String[] languages) { this.languages = languages; }
```

Objek bersarang menjadi **field bertipe class lain**, dan array JSON menjadi **array Java**.

### Mencetak Data

Tambahkan sebelum `writeValue` pada `Driver`:

```java title="Driver.java (tambahan)"
Address alamat = student.getAddress();
if (alamat != null) {
    System.out.println("Street = " + alamat.getStreet());
    System.out.println("City = " + alamat.getCity());
}
if (student.getLanguages() != null) {
    for (String bahasa : student.getLanguages()) {
        System.out.println("Language = " + bahasa);
    }
}
```

```text title="Output"
First name = Mario
Last name = Rossi
Street = 100 Main St
City = Philadelphia
Language = Java
Language = C#
Language = Python
Language = Javascript
```

## 6️⃣ Properti yang Tidak Dikenal

Bagaimana jika JSON mendapat properti baru yang belum diketahui kode kita? Tambahkan `"company": "Acme Inc"` ke `sample-full.json`:

```json title="data/sample-full.json (tambahan)"
  "languages": ["Java", "C#", "Python", "Javascript"],
  "company": "Acme Inc"
```

**Pada kursus (Jackson 2)**, program gagal:

```text
UnrecognizedPropertyException: Unrecognized field "company" ... not marked as ignorable
```

Solusinya anotasi `@JsonIgnoreProperties(ignoreUnknown = true)` pada class `Student`. Dengan itu, properti yang tidak dikenal dilewati tanpa galat. Anotasinya dari Jackson, dan `import`-nya `com.fasterxml.jackson.annotation.JsonIgnoreProperties`.

**Pada Jackson 3, hasilnya berbeda.** Saat dicoba, program **tetap berjalan** tanpa anotasi, dan `company` dilewati begitu saja. Jackson 3 mengubah bawaan `FAIL_ON_UNKNOWN_PROPERTIES` menjadi **mati**.

Untuk membuktikannya, berikut percobaan dengan fitur itu dinyalakan kembali:

```java title="Ketat.java"
ObjectMapper mapper = JsonMapper.builder()
        .enable(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES)
        .build();
```

| Class yang dibaca dari `sample-full.json` | Hasil |
| --- | --- |
| Class tanpa `address`, tanpa anotasi | `UnrecognizedPropertyException`: `Unrecognized property "address"`, 4 properti dikenal |
| Class lengkap, tanpa anotasi | `UnrecognizedPropertyException`: `Unrecognized property "company"`, 6 properti dikenal |
| `Student` dengan `@JsonIgnoreProperties(ignoreUnknown = true)` | OK. Anotasi **menang** atas pengaturan mapper |

Jadi untuk Jackson 3:

* Bawaannya sudah **longgar**: properti baru pada JSON diabaikan.
* Jika aplikasi Anda perlu **ketat** (menolak data yang tidak dikenal), nyalakan `FAIL_ON_UNKNOWN_PROPERTIES`.
* `@JsonIgnoreProperties(ignoreUnknown = true)` tetap berguna untuk mengecualikan **satu class tertentu** dari mode ketat.

Mana yang dipilih, tergantung kebutuhan: apakah aplikasi harus tetap jalan saat ada properti baru, atau justru harus tahu.

## ✅ Ringkasan

| Hal | Cara |
| --- | --- |
| Membuat mapper | `JsonMapper.builder().build()` |
| JSON ke objek | `mapper.readValue(file, Student.class)` |
| Objek ke JSON | `mapper.writeValue(file, student)` |
| Objek bersarang | Field bertipe class lain, dengan getter dan setter |
| Array | Field array atau list |
| Abaikan properti baru | Bawaan Jackson 3. Untuk satu class: `@JsonIgnoreProperties(ignoreUnknown = true)` |

Pada bab-bab berikutnya, Spring memanggil Jackson untuk kita, sehingga kode `ObjectMapper` ini tidak perlu ditulis lagi.

---
sidebar_position: 2
title: 'JSON dan Jackson'
---

## 📄 Apa itu JSON?

**JSON** (*JavaScript Object Notation*) adalah format ringan untuk menyimpan dan mempertukarkan data. Isinya hanya **teks biasa**, sehingga bisa dibaca bahasa apa pun: Java, C#, Python, dan lainnya, tidak hanya JavaScript.

## 🧱 Sintaks Dasar

Objek ditulis dengan kurung kurawal. Isinya pasangan **nama** dan **nilai**, dipisahkan titik dua:

```json
{
  "id": 14,
  "firstName": "Mario",
  "lastName": "Rossi",
  "active": true
}
```

Aturannya:

* Nama **selalu** diapit tanda kutip ganda.
* Antar pasangan dipisahkan koma.

### Jenis Nilai

| Jenis | Contoh | Catatan |
| --- | --- | --- |
| Angka | `14` | Tanpa tanda kutip |
| String | `"Mario"` | Selalu kutip ganda |
| Boolean | `true`, `false` | Tanpa tanda kutip |
| Objek bersarang | `{ ... }` | Objek di dalam objek |
| Array | `[ ... ]` | Daftar nilai |
| Null | `null` | Referensi yang tidak menunjuk apa pun |

### Objek Bersarang

Satu objek boleh berisi objek lain, sedalam yang diperlukan:

```json
{
  "id": 14,
  "firstName": "Mario",
  "address": {
    "street": "100 Main St",
    "city": "Philadelphia",
    "state": "Pennsylvania",
    "zip": "19103",
    "country": "USA"
  }
}
```

### Array

Array memakai kurung siku, dengan daftar nilai dipisahkan koma. Isinya boleh jenis apa saja:

```json
{
  "languages": ["Java", "C#", "Python", "Javascript"]
}
```

## 🔁 Data Binding

**Data binding** adalah proses mengubah data JSON menjadi **objek Java (POJO)**, atau sebaliknya.

```
JSON  ──────────────►  POJO Java      (JSON ke objek)
JSON  ◄──────────────  POJO Java      (objek ke JSON)
```

*POJO* adalah *plain old Java object*: class Java biasa. Anda juga akan menemui istilah lain untuk hal yang sama: *mapping*, *serialization*, *deserialization*, *marshalling*, *unmarshalling*.

## 🛠️ Jackson

Spring memakai proyek **Jackson** di balik layar untuk data binding. Jackson proyek terpisah, tetapi sangat erat dengan Spring. Hampir setiap pengembangan JSON atau REST di dunia Java akan bertemu Jackson.

Pada Maven, Jackson 3 ditambahkan seperti ini:

```xml title="pom.xml"
<dependency>
    <groupId>tools.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>3.3.0</version>
</dependency>
```

:::info Beda dari kursus
Kursus memakai Jackson 2: `com.fasterxml.jackson.core:jackson-databind`. Jackson 3 memakai koordinat dan package baru, **`tools.jackson`**. Anotasi seperti `@JsonIgnoreProperties` tetap berada di package `com.fasterxml.jackson.annotation`, jadi `import`-nya tidak berubah.
:::

## 🔤 Getter dan Setter

Secara bawaan, Jackson bekerja lewat **getter dan setter**, bukan mengakses field `private` secara langsung:

| Arah | Method yang dipanggil |
| --- | --- |
| JSON ke POJO | **Setter**: `setId`, `setFirstName`, `setLastName`, `setActive` |
| POJO ke JSON | **Getter**: `getId`, `getFirstName`, dan seterusnya |

Nama method dibentuk dari nama properti JSON: huruf pertama dijadikan kapital, lalu diberi awalan `set` atau `get`. Karena itu setter dan getter **harus ada** dan namanya harus cocok dengan JSON.

## 💻 Contoh Singkat

Membaca JSON dari berkas ke objek, dengan Jackson 3:

```java
ObjectMapper mapper = JsonMapper.builder().build();

Student student = mapper.readValue(new File("data/sample-lite.json"), Student.class);

System.out.println("First name = " + student.getFirstName());
System.out.println("Last name = " + student.getLastName());
```

`ObjectMapper` adalah objek yang melakukan konversinya. Hasil keluarannya, untuk JSON di atas:

```text title="Output"
First name = Mario
Last name = Rossi
```

Arah sebaliknya, objek ke berkas, memakai `writeValue`. Bab berikutnya mencobanya langkah demi langkah.

## 🌱 Spring dan Jackson

Pada aplikasi Spring REST, integrasi Jackson dilakukan **otomatis**:

* JSON yang dikirim ke REST controller otomatis diubah menjadi POJO.
* Objek Java yang dikembalikan REST controller otomatis diubah menjadi JSON.

Syaratnya hanya Jackson ada di classpath (di `pom.xml`). Anda tidak menulis kode JSON tingkat rendah sama sekali.

## ✅ Ringkasan

* JSON: objek, array, dan nilai dasar, dengan nama selalu berkutip ganda.
* Data binding: JSON ke POJO lewat **setter**, POJO ke JSON lewat **getter**.
* Jackson melakukannya, dan Spring memanggil Jackson secara otomatis.

---
sidebar_position: 11
title: 'Validasi Kustom'
---

Aturan bisnis kita: **kode voucher harus berawalan `TL-`**. Tidak ada anotasi bawaan yang menyatakan maksud itu dengan nama kita sendiri, jadi kita buat.

Dibutuhkan dua bagian: **anotasi** dan **validator**.

## 🏷️ Anotasi

```java title="validasi/AwalanKode.java"
package com.timposulabs.springmvc.validasi;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Documented
@Constraint(validatedBy = AwalanKodeValidator.class)
@Target({ElementType.FIELD, ElementType.METHOD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface AwalanKode {

    String value() default "TL-";

    String message() default "Kode harus berawalan {value}";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
```

| Bagian | Fungsi |
| --- | --- |
| `@interface` | Sintaks untuk membuat anotasi |
| `@Constraint` | Menunjuk class yang berisi logika validasi |
| `@Target` | Tempat anotasi boleh dipasang |
| `@Retention(RUNTIME)` | Anotasi tetap bisa dibaca saat aplikasi berjalan |
| `value`, `message` | Pengaturan yang bisa diubah pemakai |
| `groups`, `payload` | Wajib ada pada anotasi constraint |

`{value}` di pesan diganti dengan nilai `value`.

## 🧠 Validator

```java title="validasi/AwalanKodeValidator.java"
package com.timposulabs.springmvc.validasi;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class AwalanKodeValidator implements ConstraintValidator<AwalanKode, String> {

    private String awalan;

    @Override
    public void initialize(AwalanKode anotasi) {
        this.awalan = anotasi.value();
    }

    @Override
    public boolean isValid(String nilai, ConstraintValidatorContext context) {
        if (nilai == null) {
            return true;
        }
        return nilai.startsWith(awalan);
    }
}
```

:::warning Jangan lupa null
Input yang tidak diisi bisa sampai ke validator sebagai `null`. Tanpa pemeriksaan, `nilai.startsWith(...)` melempar `NullPointerException` dan halaman gagal.

Mengembalikan `true` untuk `null` mengikuti kebiasaan anotasi bawaan. Jika field **wajib**, tambahkan `@NotBlank`.
:::

## ✅ Pakai

Tambahkan pada `Peserta`, beserta getter dan setter-nya, serta import `com.timposulabs.springmvc.validasi.AwalanKode`:

```java
@AwalanKode
private String kodeVoucher;

public String getKodeVoucher() {
    return kodeVoucher;
}

public void setKodeVoucher(String kodeVoucher) {
    this.kodeVoucher = kodeVoucher;
}
```

Tambahkan `"kodeVoucher"` ke `setAllowedFields`. Lalu di form:

```html
Kode voucher: <form:input path="kodeVoucher"/> <form:errors path="kodeVoucher" cssStyle="color:red"/>
<br>
```

| Input | Hasil |
| --- | --- |
| Kosong | Lolos |
| `ABC123` | `Kode harus berawalan TL-` |
| `TL-123` | Lolos |
| `tl-123` | Ditolak, karena `startsWith` membedakan huruf besar dan kecil |

## 🔧 Mengubah Pengaturan

```java
@AwalanKode(value = "PROMO-", message = "Voucher harus diawali PROMO-")
private String kodeVoucher;
```

Anotasi yang sama bisa dipakai ulang dengan aturan berbeda.

:::note
Validator ini memeriksa **format**. Memastikan voucher benar-benar ada dan masih berlaku adalah urusan lain, biasanya di lapisan service.
:::

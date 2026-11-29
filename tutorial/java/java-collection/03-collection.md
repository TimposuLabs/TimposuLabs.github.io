---
sidebar_position: 4
title: 'Java Interface Collection'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai operasi dasar pada interface `Collection`.
:::

`Collection` merupakan induk dari interface `List`, `Set`, dan `Queue`, serta merupakan turunan dari interface `Iterable`. Interface `Map` **bukan** turunan `Collection`.

`Iterable` hanya menjamin bahwa elemennya dapat diiterasi. `Collection` menambahkan operasi seperti `size`, `contains`, `add`, dan `remove`. Operasi yang mengubah data bersifat **opsional**: collection yang tidak dapat diubah, misalnya hasil `List.of`, akan melempar `UnsupportedOperationException`.

Contoh:

```java
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

public class DemoCollection {
    public static void main(String[] args) {
        Collection<String> names = new ArrayList<String>();
        names.add("Ucup");
        names.add("Recky");
        names.add("Restu");
        names.add("Ade");
        names.addAll(List.of("Vivin", "Nurul", "Rani"));

        for (var name : names) {
            System.out.println(name);
        }
        
        // Remove
        System.out.println("\nREMOVE");
        names.remove("Rani");
        names.remove("Recky");
        names.removeAll(List.of("Ucup", "Restu"));
        
        for (var name : names) {
        	System.out.println(name);
        }
        
        // Mengecek data collection menggunakan contains()
        System.out.println("\nCek data");
        System.out.println(names.contains("Vivin"));
        System.out.println(names.containsAll(List.of("Nurul", "Ade")));
        System.out.println(names.containsAll(List.of("Nurul", "Recky"))); // false -> data yang dimasukkan harus lengkap
    }
}
```

Output:

```
Ucup
Recky
Restu
Ade
Vivin
Nurul
Rani

REMOVE
Ade
Vivin
Nurul

Cek data
true
true
false
```

## Latihan

1. Gunakan `addAll`, `retainAll`, dan `removeAll` pada dua collection berisi angka.
2. Panggil `add` pada hasil `List.of`, lalu baca exception-nya.

## Ringkasan

`Collection` menyediakan operasi umum untuk `List`, `Set`, dan `Queue`. Tidak semua implementasi mendukung operasi yang mengubah data.

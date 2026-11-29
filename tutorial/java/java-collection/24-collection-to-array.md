---
sidebar_position: 27
title: 'Collection to Array'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengubah collection menjadi array dan sebaliknya.
:::

Interface Collection memiliki method `toArray()` untuk melakukan konversi collection ke Array. Ini sangat cocok jika kita ingin mengubah collection ke Array, misal saja karena mau memanggil method yang memang parameternya tipenya array, bukan collection.

Contoh: 

```java
import java.util.Arrays;
import java.util.List;

public class DemoCollectionToArray {

	public static void main(String[] args) {
		List<String> names = List.of("Rani", "Endang", "Upik", "Ida");
		List<Integer> values = List.of(34, 67, 44, 55, 22);
		
		Object[] namesToArray = names.toArray(); // convert names to Array
		String[] stringNamesToArray = names.toArray(new String[]{}); // convert names to Array sekaligus konversi ke String
		
		System.out.println(Arrays.toString(namesToArray));
		System.out.println(Arrays.toString(stringNamesToArray));
		
		Object[] valuesToArray = values.toArray(); // convert values to Array
		Integer[] integerValuesToArray = values.toArray(new Integer[]{}); // convert values to Array sekaligus konversi ke Integer
		
		System.out.println(Arrays.toString(valuesToArray));
		System.out.println(Arrays.toString(integerValuesToArray));
	}	
}
```

Output:

```
[Rani, Endang, Upik, Ida]
[Rani, Endang, Upik, Ida]
[34, 67, 44, 55, 22]
[34, 67, 44, 55, 22]
```

## `toArray` dengan Constructor Reference

Sejak Java 11, tipe array dapat diberikan sebagai `String[]::new`.

## Array Menjadi Collection

| Cara | Sifat |
| --- | --- |
| `Arrays.asList(array)` | Ukuran tetap; terhubung dengan array aslinya |
| `List.of(array)` | Salinan yang tidak dapat diubah; menolak `null` |
| `new ArrayList<>(Arrays.asList(array))` | Salinan yang dapat diubah |

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        String[] array = List.of("Rani", "Endang").toArray(String[]::new);

        List<String> terhubung = Arrays.asList(array);
        List<String> tetap = List.of(array);
        List<String> bebas = new ArrayList<>(Arrays.asList(array));

        array[0] = "Upik";
        bebas.add("Ida");

        System.out.println(terhubung);
        System.out.println(tetap);
        System.out.println(bebas);

        try {
            terhubung.add("Mike");
        } catch (UnsupportedOperationException e) {
            System.out.println("Ukuran Arrays.asList tidak dapat diubah");
        }
    }
}
```

📌 Output:

```text
[Upik, Endang]
[Rani, Endang]
[Rani, Endang, Ida]
Ukuran Arrays.asList tidak dapat diubah
```

Untuk array primitif seperti `int[]`, `Arrays.asList` menghasilkan list berisi **satu array**. Gunakan `Arrays.stream(array).boxed().toList()`.

## Latihan

1. Ubah `Set<Integer>` menjadi `Integer[]`.
2. Ubah `int[]` menjadi `List<Integer>`.

## Ringkasan

Gunakan `toArray` untuk membuat array, dan pilih cara konversi sebaliknya sesuai kebutuhan perubahan data.

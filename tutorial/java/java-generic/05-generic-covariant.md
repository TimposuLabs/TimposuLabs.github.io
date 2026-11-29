---
sidebar_position: 7
title: 'Java Generic Covariant'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu memakai `? extends` untuk membaca data dari berbagai subtipe.
:::

Walaupun sebelumnya kita sudah mengetahui bahwa secara default sifat dari type generic adalah _invariant_ tetapi pada kondisi tertentu kita tidak harus membuat type generic selalu _invariant_ , contohnya dengan menggunakan _covariant_ . _Covariant_ artinya hubungan subtipe **searah**: karena `Integer` adalah subtipe `Number`, maka `MyClass<Integer>` dapat dipakai di tempat yang meminta `MyClass<? extends Number>`. 

Agar parameter menerima tipe secara _covariant_, gunakan `<? extends BatasAtas>`. Contoh, `MyClass<? extends Number>` dapat menerima `MyClass<Number>`, `MyClass<Integer>`, atau `MyClass<Double>`.

Aturan membaca dan menulisnya:

* **Membaca aman.** Nilai yang dibaca pasti dapat dianggap sebagai `Number`.
* **Menulis nilai tidak bisa.** Compiler tidak tahu tipe aslinya, apakah `Integer`, `Double`, atau subtipe lain.
* **Pengecualian:** `null` masih dapat dimasukkan. Karena itu, `? extends` **bukan** jaminan bahwa object-nya tidak dapat berubah (*immutable*). Pemilik referensi bertipe asli juga tetap dapat mengubah isinya.

Contoh berikut menggunakan batas `Object`:

```java
void doCovariant(MyClass<? extends Object> data) {
	
}
```

Contoh:

```java
public class DemoCovariant {

	static class MyClass<T> {

		private T value;

		public MyClass(T value) {
			this.value = value;
		}

		public T getValue() {
			return value;
		}

		public void setValue(T value) {
			this.value = value;
		}
	}
	
	static void doCovariant(MyClass<? extends Object> data) {
		System.out.println(data.getValue());
//		data.setValue(1); // ERROR: compiler tidak tahu tipe asli di dalam data
	}
	
	public static void main(String[] args) {
		MyClass<String> dataStr = new MyClass<String>("Halo Bro!!!");
		doCovariant(dataStr);
	}

}
```

Output:

```
Halo Bro!!!
```

Dengan batas `Object`, perilaku membacanya praktis sama dengan [wildcard](./07-generic-wildcard.md) `<?>`. Manfaat `? extends` lebih terlihat saat batasnya lebih spesifik, seperti `Number`.

## Contoh dengan `? extends Number`

```java
public class Main {
    static class MyClass<T> {
        private T value;

        MyClass(T value) {
            this.value = value;
        }

        T getValue() {
            return value;
        }

        void setValue(T value) {
            this.value = value;
        }
    }

    static double gandakan(MyClass<? extends Number> data) {
        Number angka = data.getValue(); // aman dibaca sebagai Number
        // data.setValue(10);           // ERROR: tipe aslinya tidak diketahui
        return angka.doubleValue() * 2;
    }

    public static void main(String[] args) {
        System.out.println(gandakan(new MyClass<>(21)));
        System.out.println(gandakan(new MyClass<>(1.5)));

        MyClass<Integer> asli = new MyClass<>(5);
        MyClass<? extends Number> pandangan = asli;
        pandangan.setValue(null);       // null masih diperbolehkan
        System.out.println(asli.getValue());
    }
}
```

📌 Output:

```text
42.0
3.0
null
```

## Latihan

1. Buat method `jumlahkan(List<? extends Number> data)` yang menghasilkan `double`.
2. Coba panggil `data.add(1)` di dalam method tersebut, lalu baca pesan compiler-nya.

## Ringkasan

Gunakan `? extends` saat parameter terutama dipakai untuk **membaca** nilai sebagai batas atasnya.

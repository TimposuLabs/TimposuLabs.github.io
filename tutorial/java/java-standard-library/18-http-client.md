---
sidebar_position: 19
title: 'HTTP Client'
---

:::info Tujuan Belajar
Setelah materi ini, Anda diharapkan mampu mengirim request HTTP `GET` dan `POST` dengan `java.net.http`.
:::

## 📌 Pengertian

Sejak **Java 11**, JDK menyediakan HTTP Client di package `java.net.http`.

| Class | Peran |
| --- | --- |
| `HttpClient` | Mengirim request; dapat dipakai berulang |
| `HttpRequest` | Alamat, method, header, dan body |
| `HttpResponse<T>` | Status, header, dan body hasil |

## 🧪 Server Latihan Lokal

Agar dapat dicoba **tanpa internet** dan hasilnya tetap, contoh berikut menjalankan server kecil di komputer sendiri menggunakan `com.sun.net.httpserver.HttpServer`, yaitu API tambahan bawaan JDK pada module `jdk.httpserver`. Fokus kita ada pada kode client di dalam `main`.

## 📥 Request `GET`

```java
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class Main {
    public static void main(String[] args) throws IOException, InterruptedException {
        HttpServer server = mulaiServer();
        URI alamat = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/halo");

        try (HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build()) {

            HttpRequest request = HttpRequest.newBuilder(alamat)
                    .timeout(Duration.ofSeconds(10))
                    .header("Accept", "text/plain")
                    .GET()
                    .build();

            HttpResponse<String> response =
                    client.send(request, HttpResponse.BodyHandlers.ofString());

            System.out.println(response.statusCode());
            System.out.println(response.headers().firstValue("Content-Type").orElse("-"));
            System.out.println(response.body());
        } finally {
            server.stop(0);
        }
    }

    static HttpServer mulaiServer() throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/halo", exchange -> {
            byte[] body = "Halo dari server".getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
            exchange.sendResponseHeaders(200, body.length);
            exchange.getResponseBody().write(body);
            exchange.close();
        });
        server.start();
        return server;
    }
}
```

📌 Output:

```text
200
text/plain; charset=utf-8
Halo dari server
```

`HttpClient` dapat dipakai dalam *try-with-resources* mulai **Java 21**.

## 📤 Request `POST`

```java
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

public class Main {
    public static void main(String[] args) throws IOException, InterruptedException {
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/buku", exchange -> {
            String diterima = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            byte[] body = ("Disimpan: " + diterima).getBytes(StandardCharsets.UTF_8);
            exchange.sendResponseHeaders(201, body.length);
            exchange.getResponseBody().write(body);
            exchange.close();
        });
        server.start();

        String dasar = "http://127.0.0.1:" + server.getAddress().getPort();

        try (HttpClient client = HttpClient.newHttpClient()) {
            HttpRequest request = HttpRequest.newBuilder(URI.create(dasar + "/buku"))
                    .timeout(Duration.ofSeconds(10))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString("{\"judul\":\"Java\"}"))
                    .build();

            var response = client.send(request, HttpResponse.BodyHandlers.ofString());
            System.out.println(response.statusCode());
            System.out.println(response.body());

            var salah = HttpRequest.newBuilder(URI.create(dasar + "/tidak-ada")).build();
            var hasil = client.send(salah, HttpResponse.BodyHandlers.ofString());
            System.out.println(hasil.statusCode());
        } finally {
            server.stop(0);
        }
    }
}
```

📌 Output:

```text
201
Disimpan: {"judul":"Java"}
404
```

Perhatikan: status `404` **tidak melempar exception**. Kita sendiri yang harus memeriksa `statusCode()`. Exception muncul untuk masalah seperti gagal terhubung atau *timeout*.

## ⚡ Request Asynchronous

`sendAsync` langsung mengembalikan `CompletableFuture`.

```java
client.sendAsync(request, HttpResponse.BodyHandlers.ofString())
        .thenApply(HttpResponse::body)
        .thenAccept(System.out::println)
        .join(); // menunggu sampai selesai
```

## ⚠️ Kesalahan Umum

* Tidak memasang *timeout*.
* Menganggap setiap response yang diterima pasti berhasil.
* Membuat `HttpClient` baru untuk setiap request.
* Menaruh API key langsung di kode atau di query string URL. Baca rahasia dari konfigurasi yang aman, dan gunakan HTTPS untuk server di jaringan.
* Mengabaikan `InterruptedException`. Jika exception ini ditangkap dan tidak diteruskan, pulihkan status interupsinya dengan `Thread.currentThread().interrupt()`.

## Latihan

1. Buat method yang melempar exception jika status bukan 2xx.
2. Tambahkan context `/waktu` pada server latihan, lalu panggil dari client.

## 🎯 Ringkasan

Gunakan ulang `HttpClient`, susun request dengan `HttpRequest`, pasang timeout, dan selalu periksa status response.

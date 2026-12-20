# JavaScript Introduction

`JavaScript` adalah bahasa pemrograman yang digunakan untuk membuat halaman web menjadi interaktif. JavaScript dapat digunakan untuk menambahkan efek dinamis, memvalidasi formulir, membuat animasi, dan berinteraksi dengan pengguna melalui event seperti klik atau input. JavaScript berjalan di sisi klien (browser) dan juga dapat dijalankan di sisi server menggunakan platform seperti `Node.js`.

`Node.js` adalah lingkungan runtime JavaScript yang memungkinkan pengembang untuk menjalankan kode JavaScript di server. Dengan Node.js, pengembang dapat membuat aplikasi web, API, dan berbagai jenis aplikasi server-side lainnya menggunakan JavaScript.

## Data Types in JavaScript
JavaScript memiliki beberapa tipe data yang digunakan untuk menyimpan nilai. Berikut adalah beberapa tipe data utama dalam JavaScript:
- Primitives:
  - `Number`: Digunakan untuk menyimpan angka, baik bilangan bulat maupun desimal.
  - `String`: Digunakan untuk menyimpan teks atau karakter.
  - `Boolean`: Digunakan untuk menyimpan nilai benar (`true`) atau salah (`false`).
  - `Undefined`: Tipe data ini menunjukkan bahwa sebuah variabel belum memiliki nilai yang ditetapkan.
  - `Null`: Tipe data ini digunakan untuk menunjukkan bahwa sebuah variabel tidak memiliki nilai.

- Structured:
  - `Object`: Digunakan untuk menyimpan koleksi data dan fungsi. Objek dapat memiliki properti dan metode. `(Analoginya seperti kamus yang menyimpan pasangan kunci-nilai.)`
  - `Array`: Digunakan untuk menyimpan daftar nilai dalam urutan tertentu. Array adalah jenis objek khusus yang memiliki indeks numerik. `(Analoginya seperti daftar belanjaan yang memiliki item-item yang diurutkan.)`

## Console.log
Dalam javascript, `console.log()` adalah metode yang digunakan untuk menampilkan output ke terminal. Ini sangat berguna untuk debugging dan memeriksa nilai variabel atau hasil dari operasi tertentu.

## Comments in JavaScript
Komentar dalam JavaScript bisa ditulis dalam dua cara:
- Komentar satu baris: Menggunakan `//` di awal baris.
- Komentar multi-baris: Menggunakan `/*` untuk memulai komentar dan `*/` untuk mengakhiri komentar.

**Shortcut untuk membuat komentar bisa dengan cara blok codingannya lalu `ctrl + /`**

## Variables in JavaScript
Dalam JavaScript, variabel digunakan sebagai penampung untuk menyimpan data yang dapat digunakan dan dimanipulasi dalam program. Tidak boleh ada dua variabel dengan nama yang sama dalam cakupan yang sama.Ada tiga cara utama untuk mendeklarasikan variabel:

| Fitur                  | var                         | let                         | const                       |
|------------------------|-----------------------------|-----------------------------|-----------------------------|
| Cakupan (Scope)        | Function / Global           | Block-scoped                | Block-scoped                |
| Redeclaration          | Bisa                        | Tidak                       | Tidak                       |
| Reassignment           | Bisa                        | Bisa                        | Tidak                       |
| Hoisting               | Undefined                   | Error                       | Error                       |

**Summary**
- karena `var` terlalu bebas, sudah jarang digunakan
- gunakan `let` untuk declare variabel jika ada rencana untuk `mereassign` variablenya
- gunakan `const` untuk declare variabel yang konstant (tidak akan berubah valuenya)

## Mathematical Operator
Dalam JavaScript, operasi matematika sama seperti matematika pada umumnya : 
- `+` merupakan operator pertambahan
- `-` merupakan operator pengurangan
- `*` merupakan operator perkalian
- `/` merupakan operator pembagian
- `%` merupakan operator modular/mod(sisa bagi)


## Comparison Operator
Dalam JavaScript, ada namanya operator pembanding : 
- `===` membandingkan value & tipe data
- `==` hanya membandingkan value
- `!=` tidak sama secara valuenya
- `!==` tidak sama secara value & tipe data
- `>` lebih besar
- `<` lebih kecil
- `>=` lebih besar sama dengan
- `<=` lebih kecil sama dengan

## Logical Operator
Dalam JavaScript, ada operator khusus untuk logika : 
- `&&` Keduanya harus ada / benar
- `||` Cukup salah satu ada / benar

### && (AND)
| Condition 1            | Condition 2                 | Result                      | 
|------------------------|-----------------------------|-----------------------------|
| True                   | True                        | True                        | 
| True                   | False                       | False                       | 
| False                  | True                        | False                       | 
| False                  | False                       | False                       | 

### || (OR)
| Condition 1            | Condition 2                 | Result                      | 
|------------------------|-----------------------------|-----------------------------|
| True                   | True                        | True                        | 
| True                   | False                       | True                        | 
| False                  | True                        | True                        | 
| False                  | False                       | False                       | 

## Conditional
Dalam JavaScript, conditional digunakan untuk membuat keputusan berdasarkan kondisi tertentu. Kondisional paling umum digunakan adalah `if`, `else if`, dan `else`. Berikut adalah contoh penggunaannya:

```js
let nilai = 85;
if (nilai >= 90) {
    console.log("Nilai A");
} else if (nilai >= 80) {
    console.log("Nilai B");
} else if (nilai >= 70) {
    console.log("Nilai C");
} else {
    console.log("Nilai D");
}
```

## Truthy Falsy
Dalam JavaScript, `Truthy Falsy` adalah sebuah value yang menjadi boolean jika berada pada conditional statement

**Truthy :**

- if (true)
- if ({})
- if ([])
- if (42)
- if ("0")
- if ("test")
- if (new Date())
- if (-42)
- if (12n)
- if (3.14)
- if (-3.14)
- if (Infinity)
- if (-Infinity)

**Falsy :**
- if (false)
- if (0)
- if (-0)
- if (0n)
- if ("")
- if (null)
- if (undefined)
- if (NaN)


## Template Literal
Dalam JavaScript, `Template Literal` adalah cara untuk membuat string yang lebih fleksibel dan mudah dibaca. Template literal menggunakan backticks (`` ` ``) sebagai pembatas string, dan memungkinkan penggunaan ekspresi di dalam string dengan sintaks `${expression}`.

## Concatenation
Dalam JavaScript, `Concatenation` adalah proses menggabungkan dua atau lebih string menjadi satu string. Operator yang digunakan untuk melakukan concatenation adalah tanda tambah (`+`).

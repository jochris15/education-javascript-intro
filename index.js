//! JAVASCRIPT

//! DATATYPE
var number1 = 1 // number
var string1 = "test" // string
var boolean1 = true // boolean
var undefined1 // undefined
var null1 = null // null

// console.log(undefined1); // tidak bernilai

//! VARIABLES
// {} menandakan sebuah blok kode


//! Scope
{
    var bocor = "Saya tembus keluar blok!"
    let amanLet = "Saya terkunci di dalam"
    const amanConst = "Saya juga terkunci"
}

// console.log(bocor)
// console.log(amanLet) // error

//! Redeclaration
// VAR: Bebas deklarasi ulang & ubah nilai
var kota = "Jakarta";
var kota = "Bandung";
kota = "Surabaya";    // Aman

// LET: Tidak bisa deklarasi ulang, tapi nilai bisa diubah
let umur = 20;
// let umur = 25;     // SyntaxError: Identifier 'umur' has already been declared
umur = 25;            // Aman

// CONST: Tidak bisa keduanya (nilai tetap)
const negara = "Indonesia";
// const negara = "Jepang"; // SyntaxError
// negara = "Jepang";       // TypeError: Assignment to constant variable

//! Hoisting (Dipanggil Sebelum dideklarasikan)
// console.log(ujiVar); // Output: undefined (tidak error, tapi membingungkan)
var ujiVar = 10;

// console.log(ujiLet); // ReferenceError: Cannot access 'ujiLet' before initialization
let ujiLet = 20;


//! MATHEMATICAL OPERATOR
let myNumber = 3

// reassignment & penjumlahan
myNumber = myNumber + 2
myNumber++ //shortcut khusus untuk penambahan 1 , sama seperti myNumber = myNumber + 1
// console.log(myNumber, "hasil penjumlahan");

// reassignment & pengurangan
myNumber = myNumber - 3
myNumber-- //shortcut khusus untuk pengurangan 1 , sama seperti myNumber = myNumber - 1
// console.log(myNumber, "hasil pengurangan");

// reassignment & perkalian
myNumber = myNumber * 2
// console.log(myNumber, "hasil perkalian");

// reassignment & pembagian
myNumber = myNumber / 2
// console.log(myNumber, "hasil pembagian");

// reassignment & modulus
// modulus hasil sisa bagi
myNumber = myNumber % 2
// console.log(myNumber, "hasil modulus");


//! COMPARISON OPERATOR
const a = 5;
const b = "5";
const c = 10;

// console.log("EQUALITY (== vs ===)");
// console.log("5 == '5'   :", a == b);    // true  (hanya liat value)
// console.log("5 === '5'  :", a === b);   // false (liat value + tipe data)
// console.log("5 != '5'   :", a != b);    // false (apakah tidak sama? sama jadi jawabananya salah)
// console.log("5 !== '5'  :", a !== b);   // true (apakah tidak sama? tidak sama secara value & tipe data)

// console.log("RELATIONAL (<, <=, >, >=) ===");
// console.log("5 < 10     :", a < c);     // true
// console.log("5 <= 5     :", a <= 5);    // true
// console.log("10 > 5     :", c > a);     // true
// console.log("5 >= 10    :", a >= c);    // false

//! LOGICAL OPERATOR
const age = 20;
const punyaKTP = true;

// console.log(age >= 17 && punyaKTP); // true  (keduanya harus true)
// console.log(age >= 17 || punyaKTP); // true  (salah satu true)

//! CONDITIONAL
let nilai = 85;
// if (nilai >= 90) {
//     console.log("Nilai A");
// } else if (nilai >= 80) {
//     console.log("Nilai B");
// } else if (nilai >= 70) {
//     console.log("Nilai C");
// } else {
//     console.log("Nilai D");
// }


//! Template Literal
let name = "John";
let greeting = `Hello, my name is ${name}`;
// console.log(greeting); // Output: Hello, my name is John

//! Concatenation
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log(fullName); // Output: John Doe
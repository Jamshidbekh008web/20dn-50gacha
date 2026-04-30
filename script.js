// // 22. && operatori
// function and(a, b) {
//   return a && b;
// }
// // and(true, false)  => false
// // and(true, true)   => true

// // 23. Qiymat va tur jihatidan tengmi (==)
// function tengMi(x, y) {
//   return x == y && typeof x === typeof y;
// }
// // tengMi(4  => false
// // tengMi(2, 2)    => true
// // tengMi(2, "2")  => false

// // 24. Futbol ochkosi
// function futbolOchko(yutishlar, duranglar, maglubiyatlar) {
//   return yutishlar * 3 + duranglar * 1 + maglubiyatlar * 0;
// }
// // futbolOchko(3, 4, 2) => 13
// // futbolOchko(5, 0, 2) => 15

// // 25. Sekundlar
// function sekundlar(soat, minut) {
//   return soat * 3600 + minut * 60;
// }
// // sekundlar(1, 3) => 3780
// // sekundlar(2, 0) => 7200

// // 26. Tub son tekshiruvchi (4=>false, 9=>false, 7=>true)
// function fun26(n) {
//   if (n < 2) return false;
//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) return false;
//   }
//   return true;
// }
// // fun26(4) => false
// // fun26(9) => false
// // fun26(7) => true

// // 27. Qat'iy tenglik (=== )
// function tengMi27(x, y) {
//   return x === y;
// }
// // tengMi27(1, true) => false
// // tengMi27(1, 1)    => true

// // 28. Boolean => String
// function booleanToString(bool) {
//   return String(bool);
// }
// // booleanToString(true)  => "true"
// // booleanToString(false) => "false"

// // 29. Arrow funksiya
// const arrowFunc = (val) => val;
// // arrowFunc(3)    => 3
// // arrowFunc("3")  => "3"

// // 30. Frame soni
// function frameSoni(minut, frame) {
//   return minut * 60 * frame;
// }
// // frameSoni(1, 1)    => 60
// // frameSoni(10, 25)  => 15000

// // 31. String hisob-kitob
// function calc(str) {
//   return eval(str);
// }
// // calc("23+4")       => 27
// // calc("13+2-5*2")   => 5

// // 32. 10 ga teng yoki yig'indi 10
// function teng10(a, b) {
//   return a === 10  b === 10  a + b === 10;
// }
// // teng10(9, 10) => true
// // teng10(1, 9)  => true
// // teng10(9, 9)  => false

// // 33. Litr-masofa
// function litrMasofa(km) {
//   const kerakli = km * 10;
//   return kerakli < 100 ? 100 : kerakli;
// }
// // litrMasofa(15)   => 150
// // litrMasofa(3)    => 100

// // 34. Ikki sondan kattasini qaytarish
// function fun34(a, b) {
//   return a > b ? a : b;
// }
// // fun34(3, 7)      => 7
// // fun34(1000, 400) => 1000

// // 35. Ikki argumentdan massiv
// function arr(x, y) {
//   return [x, y];
// }
// // arr(1, 2)  => [1, 2]

// // 36. Ikki stringning uzunligi teng?
// function tengStrings(str1, str2) {
//   return str1.length === str2.length;
// }
// // tengStrings("AB", "CD")      => true
// // tengStrings("ABC", "DE")     => false

// // 37. Bo'sh string?
// function boshStr(str) {
//   return str === "";
// }
// // boshStr("")  => true
// // boshStr(" ") => false

// // 38. 5 ga bo'linadi?
// function bolinsin5(son) {
//   return son % 5 === 0;
// }
// // bolinsin5(5)   => true
// // bolinsin5(37)  => false

// // 39. 100 ga bo'linadi?
// function bolinsin100(son) {
//   return son % 100 === 0;
// }
// // bolinsin100(100)  => true
// // bolinsin100(1)    => false

// // 40. Rekursiv uzunlik (length ishlatmasdan)
// function uzunlik(str) {
//   if (str === "") return 0;
//   return 1 + uzunlik(str.slice(1));
// }
// // uzunlik("apple") => 5
// // uzunlik("")      => 0

// // 41. x, y ga bo'linadi?
// function bolinsin(x, y) {
//   return x % y === 0;
// }
// // bolinsin(98, 7)  => true
// // bolinsin(85, 4)  => false

// // 42. String => Number
// function raqam(str) {
//   return Number(str);
// }
// // raqam("6")    => 6
// // raqam("1000") => 1000

// // 43. To'rtburchak yuzi
// function tortYuzi(a, b) {
//   if (a <= 0 || b <= 0) return -1;
//   return a * b;
// }
// // tortYuzi(3, 4)   => 12
// // tortYuzi(-1, 5)  => -1
// // tortYuzi(0, 2)   => -1

// // 44. Ism familiya formatlash
// function ismFam(ism, familiya) {
//   return familiya + ", " + ism;
// }
// // ismFam("John", "Doe") => "Doe, John"
// // 45. Bug tekshiruvchi
// function bug(bool) {
//   return bool ? "sad days" : "it's a good day";
// }
// // bug(true)  => "sad days"
// // bug(false) => "it's a good day"

// // 46. Massiv boshidan tushirish
// function tushirMassiv(arr, tushirishSoni) {
//   return arr.slice(tushirishSoni);
// }
// // tushirMassiv([1,2,3], 1) => [2, 3]
// // tushirMassiv([1,2,3], 5) => []

// // 47. Ovozlar natijasi
// function ovozlar(ovozObj) {
//   return ovozObj.upvotes - ovozObj.downvotes;
// }
// // ovozlar({ upvotes: 13, downvotes: 0 })  => 13
// // ovozlar({ upvotes: 2, downvotes: 33 })  => -31

// // 48. Negativga o'girish
// function negativ(son) {
//   return son <= 0 ? son : -son;
// }
// // negativ(4)  => -4
// // negativ(-4) => -4
// // negativ(0)  => 0

// // 49. Massivni teskari aylantirish
// function almash(arr) {
//   return arr.reverse();
// }
// // almash([1,2,3,4]) => [4,3,2,1]

// // 50. Kinoga kirish
// function kinogaKirish(yosh, otaOna) {
//   return yosh >= 15 || otaOna === true;
// }
// // kinogaKirish(14, true)  => true
// // kinogaKirish(14, false) => false
// // kinogaKirish(16, false) => true

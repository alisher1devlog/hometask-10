/*1. Masala
Function yarating u string qiymatni qabul qilsin ya'ni pastdagi inputni va natijani result kabi qaytarsin
Har bir so'zni alohida qaraytaring.
Agar so'z uzunligi 3 yoki undan ko'p bo'lsa, so'zni birinchi harfi, keyin so'zning uzunligi minus ikki 
(chunki birinchi harf va oxirgi harfdan tashqari barcha harflar hisobga olinadi), va nihoyat so'zning oxirgi
harfi bilan almashtirish kerak.
Agar so'z uzunligi 2 yoki undan kam bo'lsa, so'z o'zgarishsiz qoladi.
Example
Every = E3y bu degani So'zni Birinchi harifi va ohirgisidan bitta oldingi harfgacha uzunligi va ohirgi harf
"Nodejs" => N4j
"Toshkent" => T6t
const input = "Every developer likes to mix kubernetes and javascript";
const result = "E3y d7r l3s to mix k8s and j8t"; */

const input = "Every developer likes to mix kubernetes and javascript";

function abbreviateWords(str) {
  return str
    .split(" ")
    .map(word => {
      if (word.length <= 2) return word;
      return word[0] + (word.length - 2) + word[word.length - 1];
    })
    .join(" ");
}


console.log(abbreviateWords(input));

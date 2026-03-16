let books = [
  "Sefiller Marsrutda",
  "Bir Gunde Programist Oldum",
  "Koroglu Ve Kredit Borcu" ,
  "Toyda Wifi Axtaran Oglan",
  "Mehti imposter idi"
];

let secim = prompt(
  "Əməliyyat seç:\n1 - Kitab əlavə et\n2 - Kitab sil\n3 - Kitabi axtar\n4 - Siyahini göstər"
);

if (secim === "1") {
  let yeniKitab = prompt("Əlavə olunacaq kitabin adini yaz:");
  books.push(yeniKitab);
  console.log("Kitab əlavə olundu:", books);

} else if (secim === "2") {
  let silinecek = prompt("Silinəcək kitabin adini yaz:");
  let index = books.indexOf(silinecek);

  if (index !== -1) {
    books.splice(index, 1);
    console.log("Kitab silindi:", books);
  } else {
    console.log("Belə kitab tapilmadi");
  }

} else if (secim === "3") {
  let axtarilan = prompt("Axtarilan kitabin adini yaz:");

  if (books.includes(axtarilan)) {
    console.log("Bu kitab VAR");
  } else {
    console.log("Bu kitab YOX");
  }

} else if (secim === "4") {
  let netice = books.join(", ");
  console.log("Kitab siyahisi:", netice);

} else {
  console.log("Yanliş seçim etdin");
}
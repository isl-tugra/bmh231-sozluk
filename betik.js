// JSON'dan gelen bütün kavramlar burada durur
let kavramlar = [];

const durum = document.getElementById("durum");
const kartlar = document.getElementById("kartlar");
const arama = document.getElementById("arama");



// İçinde yazı olan bir HTML elemanı oluşturur
function elemanOlustur(etiket, sinif, yazi) {
  const eleman = document.createElement(etiket);
  eleman.className = sinif;
  eleman.textContent = yazi;
  return eleman;
}

// Bir kavramdan bir kart oluşturur
function kartOlustur(kavram) {
  const kart = document.createElement("article");
  kart.className = "kart";

  kart.append(
    elemanOlustur("h2", "terim", kavram.terim),
    elemanOlustur("p", "ingilizce", kavram.ingilizce),
    elemanOlustur("p", "hafta", "Hafta " + kavram.hafta),
    elemanOlustur("p", "tanim", kavram.tanim),
    elemanOlustur("p", "ornek", kavram.ornek)
  );

  return kart;
}

// Eski kartları siler, verilen listedeki kavramları çizer
function kartlariCiz(liste) {
  kartlar.textContent = "";

  for (const kavram of liste) {
    kartlar.append(kartOlustur(kavram));
  }
  if (liste.length === 0) {
  durum.textContent = "Aramanıza uygun kavram yok.";
} else {
  durum.textContent = liste.length + " kavram gösteriliyor";
}
}

// kavramlar.json dosyasını çeker
async function kavramlariYukle() {
  durum.textContent = "Kavramlar yükleniyor...";

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);

    kavramlar = await yanit.json();
    durum.textContent = "";
    kartlariCiz(kavramlar);
  } catch (hata) {
    console.error(hata);
    durum.textContent = "Kavramlar yüklenemedi. Sayfayı yenileyip tekrar deneyin.";
  }
}
arama.addEventListener("input",()=>{
  const aranan = arama.value.toLocaleLowerCase("tr");
kartlariCiz(kavramlar.filter(k =>
  k.terim.toLocaleLowerCase("tr").includes(aranan) ||
  k.tanim.toLocaleLowerCase("tr").includes(aranan)
));
})


kavramlariYukle();

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("araclar")) {
    JSON.parse(localStorage.getItem("araclar")).forEach(arac => satirEkle(arac));
  }
});

function aracEkle() {
  const arac = {
    plaka: document.getElementById("plaka").value,
    model: document.getElementById("model").value,
    yil: document.getElementById("yil").value,
    vites: document.getElementById("vites").value,
    km: document.getElementById("km").value,
    sigorta: document.getElementById("sigorta").value,
    muayene: document.getElementById("muayene").value,
    bakim: document.getElementById("bakim").value,
    hasar: document.getElementById("hasar").value,
    pasif: false
  };

  if (!arac.plaka || !arac.model) return alert("Plaka ve model boş bırakılamaz!");

  satirEkle(arac);

  const kayitli = JSON.parse(localStorage.getItem("araclar") || "[]");
  kayitli.push(arac);
  localStorage.setItem("araclar", JSON.stringify(kayitli));

  document.querySelectorAll(".form input, .form textarea, .form select").forEach(e => e.value = "");
}

function satirEkle(arac) {
  const tbody = document.querySelector("#liste tbody");
  const tr = document.createElement("tr");
  if (arac.pasif) tr.style.opacity = "0.4";

  tr.innerHTML = `
    <td>${arac.plaka}</td>
    <td>${arac.model}</td>
    <td>${arac.yil}</td>
    <td>${arac.vites}</td>
    <td><input value="${arac.km}" onchange="guncelleKM(this, '${arac.plaka}')"></td>
    <td><input type="date" value="${arac.sigorta}" onchange="guncelleTarih(this, '${arac.plaka}', 'sigorta')"></td>
    <td><input type="date" value="${arac.muayene}" onchange="guncelleTarih(this, '${arac.plaka}', 'muayene')"></td>
    <td><input value="${arac.bakim}" onchange="guncelleBakim(this, '${arac.plaka}')"></td>
    <td><textarea onchange="guncelleHasar(this, '${arac.plaka}')">${arac.hasar}</textarea></td>
    <td><button onclick="pasifYap('${arac.plaka}')">${arac.pasif ? 'Aktif Yap' : 'Pasif Yap'}</button></td>
    <td><button onclick="sil('${arac.plaka}')">Sil</button></td>
  `;
  tbody.appendChild(tr);
}

function guncelleListe(plaka, key, val) {
  const araclar = JSON.parse(localStorage.getItem("araclar") || "[]");
  const index = araclar.findIndex(x => x.plaka === plaka);
  if (index > -1) {
    araclar[index][key] = val;
    localStorage.setItem("araclar", JSON.stringify(araclar));
  }
}
function guncelleKM(el, plaka) { guncelleListe(plaka, "km", el.value); }
function guncelleTarih(el, plaka, tip) { guncelleListe(plaka, tip, el.value); }
function guncelleBakim(el, plaka) { guncelleListe(plaka, "bakim", el.value); }
function guncelleHasar(el, plaka) { guncelleListe(plaka, "hasar", el.value); }

function sil(plaka) {
  if (!confirm("Silmek istediğine emin misin?")) return;
  let araclar = JSON.parse(localStorage.getItem("araclar") || "[]");
  araclar = araclar.filter(x => x.plaka !== plaka);
  localStorage.setItem("araclar", JSON.stringify(araclar));
  location.reload();
}

function pasifYap(plaka) {
  let araclar = JSON.parse(localStorage.getItem("araclar") || "[]");
  const index = araclar.findIndex(x => x.plaka === plaka);
  if (index > -1) {
    araclar[index].pasif = !araclar[index].pasif; // true/false toggle
    localStorage.setItem("araclar", JSON.stringify(araclar));
    location.reload();
  }
}

function aracAra() {
  const q = document.getElementById("arama").value.toLowerCase();
  const rows = document.querySelectorAll("#liste tbody tr");
  rows.forEach(row => {
    row.style.display = row.children[0].textContent.toLowerCase().includes(q) ? "" : "none";
  });
}
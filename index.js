
function bejelentkezes_T() {
  let nev = prompt("Írja be a nevét! (Tanuló)");
  let jelszo = prompt("Adja meg a jelszavát! (jelszó)")
  if(nev === "Tanuló" && jelszo === "jelszó"){
    window.location.href = "tanulok.html";
  } else{
    alert("HIBÁS JELSZÓ PÁROS!!!")
  }

}

function bejelentkezes_Ta() {
  let nev = prompt("Írja be a nevét! (Tanár)");
  let jelszo = prompt("Adja meg a jelszavát! (jelszó)")
  if(nev === "Tanár" && jelszo === "jelszó"){
    window.location.href = "tanar.html";
  } else{
    alert("HIBÁS JELSZÓ PÁROS!!!")
  }

}

function Beiras(){
    window.location.href = "jegybeiras.html";
}


let nextId = parseInt(localStorage.getItem("nextId")) || 1;
function jegy() {
    const tantargy = document.querySelector("input[type=text]").value.trim();
    const ertekeles = document.querySelector("input[type=number]").value;
    if (!tantargy) {
        alert("Kérlek, add meg a tantárgy nevét!");
        return;
    }
    let jegyek = JSON.parse(localStorage.getItem("jegyek")) || [];
    const ujJegy = {
        id: nextId,
        tantargy: tantargy,
        ertekeles: ertekeles
    };
    jegyek.push(ujJegy);
    localStorage.setItem("jegyek", JSON.stringify(jegyek));
    nextId++;
    localStorage.setItem("nextId", nextId);
    alert(`Jegy mentve! ID: ${ujJegy.id}, Tantárgy: ${ujJegy.tantargy}, Értékelés: ${ujJegy.ertekeles}`);
    document.querySelector("input[type=text]").value = "";
    document.querySelector("input[type=number]").value = 5;
}
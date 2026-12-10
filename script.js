
// ===== Meni za telefon =====
const meni = document.querySelector("#meni");
const hamburger = document.querySelector("#hamburger");
hamburger.addEventListener("click", () => {
meni.classList.toggle("otvoren");
});
// ===== Procena cene =====
function procenaCene(brojGostiju, paket) {
if (brojGostiju < 20) {
return "Minimalan broj gostiju je 20";
}	
let cenaPoOsobi = 0;
if (paket === "proslava") {
cenaPoOsobi = 1500;
} else if (paket === "poslovni") {
cenaPoOsobi = 1200;
} else if (paket === "slatki") {
cenaPoOsobi = 600;
} else if (paket === "rodjendan") {
cenaPoOsobi = 1000;
} else {
return "Nepoznat paket";
}
let ukupno = brojGostiju * cenaPoOsobi;
if (brojGostiju > 100) {
ukupno = ukupno * 0.9; // popust 10%
}
return ukupno;

}
console.log(procenaCene(10, "proslava")); // 75000
console.log(procenaCene(15, "poslovni")); // 162000
console.log(procenaCene(20, "rodjendan")); // poruka
// ===== Kalkulator na stranici =====
const dugmeIzracunaj = document.querySelector("#izracunaj");
const rezultat = document.querySelector("#rezultat");
dugmeIzracunaj.addEventListener("click", () => {
const gosti = Number(document.querySelector("#broj-gostiju").value);
const paket = document.querySelector("#paket").value;
const cena = procenaCene(gosti, paket);
if (typeof cena === "number") {
rezultat.textContent = `Okvirna cena: ${cena.toLocaleString("sr-RS")} din`;
} else {
rezultat.textContent = cena;
}

});

 // ===== Forma za upit preko Formspree =====

const forma = document.querySelector("#forma");
const statusForme = document.querySelector("#poruka-forme");

const dugmeForme = document.querySelector("#dugme-forme");


forma.addEventListener("submit", async (e) => {

    e.preventDefault();

    statusForme.textContent = "Slanje upita...";

    dugmeForme.disabled = true;


    try {

        const odgovor = await fetch(forma.action, {

            method: "POST",

            body: new FormData(forma),

            headers: {
                Accept: "application/json"
            }

        });


        if (odgovor.ok) {

            statusForme.textContent =
                "Hvala! Vaš upit je uspešno poslat.";

            forma.reset();

        } else {

            statusForme.textContent =
                "Upit nije poslat. Pokušajte ponovo.";

        }


    } catch (greska) {

        statusForme.textContent =
            "Greška pri slanju. Proverite internet vezu.";

        console.error(greska);

    } finally {

        dugmeForme.disabled = false;

    }

});

// ===== Zatvori meni kad se klikne na link =====
meni.querySelectorAll("a").forEach((link) => {
link.addEventListener("click", () => {
meni.classList.remove("otvoren");
});
});

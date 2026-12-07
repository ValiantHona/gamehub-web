// 1. Přepnutí mezi tmavým a světlým vzhledem
function zmenitVzhled() {
    document.body.classList.toggle("svetly");
}

// 2. Jednoduché vyhledávání textu na stránce
function hledatText() {
    var hledanyText = document.getElementById("hledani").value.toLowerCase();
    var odstavce = document.getElementsByClassName("hledatelny");

    for (var i = 0; i < odstavce.length; i++) {
        var text = odstavce[i].textContent.toLowerCase();

        if (text.includes(hledanyText)) {
            odstavce[i].style.display = "block";
        } else {
            odstavce[i].style.display = "none";
        }
    }
}

// 3. Kontrola odpovědi v herním kvízu
function zkontrolovatOdpoved() {
    var odpoved = document.querySelector('input[name="odpoved"]:checked');
    var vysledek = document.getElementById("vysledek");

    if (odpoved == null) {
        vysledek.textContent = "Nejdříve vyber odpověď.";
    } else if (odpoved.value == "spravne") {
        vysledek.textContent = "Správně! FPS znamená Frames Per Second.";
    } else {
        vysledek.textContent = "Špatně. Správná odpověď je Frames Per Second.";
    }
}

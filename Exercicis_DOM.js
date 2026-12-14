const enllacos = document.getElementsByTagName("a"); // o document.querySelectorAll("a")
const paragrafs = document.getElementsByTagName("p");

// a. Número d'enllaços que hi ha a la pàgina
const numEnllacos = enllacos.length;

// b. Adreça (URL) del penúltim enllaç
const penultimEnllac =
  enllacos.length >= 2 ? enllacos[enllacos.length - 2].href : "No hi ha prou enllaços";

// c. Número d'enllaços que apunten a http://www.uab.cat
let numEnllacosUAB = 0;
for (const enllac of enllacos) {
  if (enllac.getAttribute("href") === "http://www.uab.cat" || enllac.href === "http://www.uab.cat/") {
    numEnllacosUAB++;
  }
}

// d. Número d'enllaços al tercer paràgraf (índex 2)
const numEnllacosTercerParagraf =
  paragrafs.length >= 3 ? paragrafs[2].getElementsByTagName("a").length : 0;

alert(
  `a) Total d'enllaços: ${numEnllacos}\n` +
  `b) Penúltim enllaç: ${penultimEnllac}\n` +
  `c) Enllaços a http://www.uab.cat: ${numEnllacosUAB}\n` +
  `d) Enllaços al 3r paràgraf: ${numEnllacosTercerParagraf}`
);


const paragrafsA = document.getElementsByTagName("p");
const nouParagrafA = document.createElement("p");
nouParagrafA.textContent = "Hola món!";

if (paragrafsA.length > 0) {
  const ultimParagraf = paragrafsA[paragrafsA.length - 1];
  ultimParagraf.insertAdjacentElement("afterend", nouParagrafA);
} else {
  document.body.appendChild(nouParagrafA);
}


const llista = document.querySelector("ul"); // Canvia el selector si tens diverses llistes (p. ex. "#laMevaLlista")

if (llista) {
  // Treure els puntets per defecte de tota la llista
  llista.style.listStyleType = "none";

  const nouElement = document.createElement("li");
  nouElement.textContent = "Salve Mundi!";

  const elements = llista.getElementsByTagName("li");

  if (elements.length >= 1) {
    // Penúltima posició: abans de l'últim element existent
    const ultimElement = elements[elements.length - 1];
    llista.insertBefore(nouElement, ultimElement);
  } else {
    llista.appendChild(nouElement);
  }
}

const paragrafs4 = document.getElementsByTagName("p");
const paragraf2 = paragrafs4[1]; // Segon paràgraf (índex 1)

// Localitza el botó pel text inicial "Amagar paràgraf" (o usa document.getElementById("...") si té id)
const boto = Array.from(document.querySelectorAll("button")).find(
  (btn) => btn.textContent.trim() === "Amagar paràgraf"
);

if (paragraf2 && boto) {
  boto.addEventListener("click", () => {
    const estaAmagat = paragraf2.style.display === "none";

    if (estaAmagat) {
      paragraf2.style.display = ""; // Torna a l'estat per defecte
      boto.textContent = "Amagar paràgraf";
    } else {
      paragraf2.style.display = "none";
      boto.textContent = "Mostrar paràgraf";
    }
  });
}
// ==========================================
// 1. DEFINICIÓ DE LES CLASSES
// ==========================================

class Empresa {
  constructor(nom, adreca) {
    this.nom = nom;
    this.adreca = adreca;
    this.deute = 0; // Quan creem l'empresa té deute 0
  }

  incrementaDeute(n) {
    this.deute += n;
  }

  totPagat() {
    this.deute = 0;
  }
}

class Paquet {
  constructor(origen, destinacio, cost) {
    this.origen = origen;         // Objecte de tipus Empresa
    this.destinacio = destinacio; // Objecte de tipus Empresa
    this.cost = cost;
    this.lliurat = false;
  }

  lliuramentFet() {
    this.origen.incrementaDeute(this.cost);
    this.lliurat = true;
  }
}

// ==========================================
// 2. FUNCIONS DE LLISTAT (Exemple + Exercicis)
// ==========================================

// Llista totes les empreses
function llistarEmpreses(llistaEmpreses) {
  document.write("<h3>Llistat de totes les empreses:</h3>");
  for (let i = 0; i < llistaEmpreses.length; i++) {
    let e = llistaEmpreses[i];
    document.write(`Nom: ${e.nom} | Adreça: ${e.adreca} | Deute: ${e.deute}€ <br>`);
  }
}

// Llista tots els paquets
function llistarPaquets(llistaPaquets) {
  document.write("<h3>Llistat de tots els paquets:</h3>");
  for (let i = 0; i < llistaPaquets.length; i++) {
    let p = llistaPaquets[i];
    let estat = p.lliurat ? "Lliurat" : "Pendent";
    document.write(`Origen: ${p.origen.nom} -> Destinació: ${p.destinacio.nom} | Cost: ${p.cost}€ | Estat: ${estat} <br>`);
  }
}

// EXERCICI 1: Llistat de les empreses que tenen deutes pendents
function llistarEmpresesAmbDeute(llistaEmpreses) {
  document.write("<h3>Exercici 1 - Empreses amb deutes pendents:</h3>");
  for (let i = 0; i < llistaEmpreses.length; i++) {
    let e = llistaEmpreses[i];
    if (e.deute > 0) {
      document.write(`Empresa: ${e.nom} | Deute pendent: ${e.deute}€ <br>`);
    }
  }
}

// EXERCICI 2: Llistat dels paquets pendents de ser lliurats
function llistarPaquetsPendents(llistaPaquets) {
  document.write("<h3>Exercici 2 - Paquets pendents de lliurar:</h3>");
  for (let i = 0; i < llistaPaquets.length; i++) {
    let p = llistaPaquets[i];
    if (!p.lliurat) {
      document.write(`Origen: ${p.origen.nom} | Destinació: ${p.destinacio.nom} | Cost: ${p.cost}€ <br>`);
    }
  }
}

// ==========================================
// 3. DEFINICIÓ DE LES DADES DE PROVA
// ==========================================

const empreses = [
  new Empresa("TechBCN", "Carrer Major, 10"),
  new Empresa("Logística Vallès", "Avinguda Universitat, 25"),
  new Empresa("Disseny Sabadell", "Plaça Catalunya, 5")
];

const paquets = [
  new Paquet(empreses[0], empreses[1], 15),
  new Paquet(empreses[1], empreses[2], 25),
  new Paquet(empreses[0], empreses[2], 40),
  new Paquet(empreses[2], empreses[0], 10)
];

// ==========================================
// 4. PROGRAMA PRINCIPAL
// ==========================================

// 1. Llistat inicial
llistarEmpreses(empreses);
llistarPaquets(paquets);

// 2. Lliurem dos paquets (el primer i el segon)
paquets[0].lliuramentFet();
paquets[1].lliuramentFet();

document.write("<hr><p><em>--- Després de lliurar 2 paquets ---</em></p>");

// 3. Llistem de nou les empreses per veure els deutes actualitzats
llistarEmpreses(empreses);

// 4. Crida als dos exercicis resolts
llistarEmpresesAmbDeute(empreses);
llistarPaquetsPendents(paquets);
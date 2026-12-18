// ---------- DATA ----------
// Samme data som i min database (tabellerne Bruger, Træningspas, PasØvelse, Øvelse).
// I et færdigt system ville de komme fra databasen.

var brugere = ["Mads", "Sara", "Emil", "Laura"];

var ovelser = ["Bænkpres", "Squat", "Dødløft", "Pull-ups", "Skulderpres", "Biceps curl"];
var valgteOvelser = [];

var pasListe = [
  { bruger: "Mads", dato: "2026-11-30", varighed: 60, noter: "Pushdag",
    ovelser: [
      { navn: "Bænkpres", saet: 4, reps: 8, vaegt: 60 },
      { navn: "Skulderpres", saet: 3, reps: 10, vaegt: 20 }
    ] },
  { bruger: "Sara", dato: "2026-12-01", varighed: 50, noter: "Fuld krop",
    ovelser: [
      { navn: "Pull-ups", saet: 3, reps: 8, vaegt: 0 },
      { navn: "Biceps curl", saet: 3, reps: 12, vaegt: 12 },
      { navn: "Squat", saet: 3, reps: 10, vaegt: 40 }
    ] },
  { bruger: "Mads", dato: "2026-12-02", varighed: 75, noter: "Bendag",
    ovelser: [
      { navn: "Squat", saet: 5, reps: 5, vaegt: 90 },
      { navn: "Dødløft", saet: 3, reps: 5, vaegt: 100 }
    ] },
  { bruger: "Emil", dato: "2026-12-03", varighed: 65, noter: "Ryg og skuldre",
    ovelser: [
      { navn: "Dødløft", saet: 4, reps: 6, vaegt: 110 },
      { navn: "Skulderpres", saet: 3, reps: 10, vaegt: 22 }
    ] },
  { bruger: "Laura", dato: "2026-12-05", varighed: 55, noter: "Overkrop",
    ovelser: [
      { navn: "Bænkpres", saet: 3, reps: 10, vaegt: 40 },
      { navn: "Biceps curl", saet: 3, reps: 12, vaegt: 8 }
    ] }
];

// ---------- HENT ELEMENTER FRA HTML ----------
var brugerValg = document.getElementById("brugerValg");
var nyBruger = document.getElementById("nyBruger");
var listeDiv = document.getElementById("pasListe");
var antalTekst = document.getElementById("antalTekst");
var fejlTekst = document.getElementById("fejlTekst");
var nyOvelse = document.getElementById("nyOvelse");
var valgteListe = document.getElementById("valgteOvelser");

// ---------- FUNKTION 1: fyld dropdown-menuerne med brugere ----------
function fyldBrugere() {
  for (var i = 0; i < brugere.length; i++) {
    var filterValg = document.createElement("option");
    filterValg.value = brugere[i];
    filterValg.textContent = brugere[i];
    brugerValg.appendChild(filterValg);

    var formularValg = document.createElement("option");
    formularValg.value = brugere[i];
    formularValg.textContent = brugere[i];
    nyBruger.appendChild(formularValg);
  }
}

function fyldOvelser() {
  for (var i = 0; i < ovelser.length; i++) {
    var valg = document.createElement("option");
    valg.value = ovelser[i];
    valg.textContent = ovelser[i];
    nyOvelse.appendChild(valg);
  }
}

function tilfoejTabelcelle(række, tekst, overskrift) {
  var celle = document.createElement(overskrift ? "th" : "td");
  celle.textContent = tekst;
  række.appendChild(celle);
}

function visValgteOvelser() {
  valgteListe.replaceChildren();

  for (var i = 0; i < valgteOvelser.length; i++) {
    var ovelse = valgteOvelser[i];
    var punkt = document.createElement("li");
    var detaljer = document.createElement("span");
    detaljer.textContent = ovelse.navn + ": " + ovelse.saet + " x " + ovelse.reps + " á " + ovelse.vaegt + " kg";
    punkt.appendChild(detaljer);

    var fjernKnap = document.createElement("button");
    fjernKnap.type = "button";
    fjernKnap.className = "fjernOvelse";
    fjernKnap.textContent = "Fjern";
    fjernKnap.setAttribute("aria-label", "Fjern " + ovelse.navn);
    fjernKnap.addEventListener("click", function(indeks) {
      return function() {
        fjernOvelse(indeks);
      };
    }(i));
    punkt.appendChild(fjernKnap);
    valgteListe.appendChild(punkt);
  }
}

function tilfoejOvelse() {
  var saetInput = document.getElementById("nySaet");
  var repsInput = document.getElementById("nyReps");
  var vaegtInput = document.getElementById("nyVaegt");
  var saet = Number(saetInput.value);
  var reps = Number(repsInput.value);
  var vaegt = Number(vaegtInput.value);

  if (!Number.isInteger(saet) || saet < 1 ||
      !Number.isInteger(reps) || reps < 1 ||
      vaegtInput.value === "" || !Number.isFinite(vaegt) || vaegt < 0) {
    fejlTekst.textContent = "Sæt og reps skal være hele tal over 0, og vægt kan ikke være negativ.";
    return;
  }

  fejlTekst.textContent = "";
  valgteOvelser.push({
    navn: nyOvelse.value,
    saet: saet,
    reps: reps,
    vaegt: vaegt
  });
  visValgteOvelser();
}

function fjernOvelse(indeks) {
  valgteOvelser.splice(indeks, 1);
  visValgteOvelser();
}

// ---------- FUNKTION 2: vis træningspas ----------
function visPas() {
  var valgt = brugerValg.value;
  var antal = 0;
  listeDiv.replaceChildren();

  for (var i = 0; i < pasListe.length; i++) {
    var pas = pasListe[i];

    if (valgt === "alle" || pas.bruger === valgt) {
      var artikel = document.createElement("article");
      artikel.className = "pas";

      var titel = document.createElement("h3");
      titel.textContent = pas.noter;
      artikel.appendChild(titel);

      var info = document.createElement("p");
      info.className = "info";
      info.textContent = pas.bruger + " · " + pas.dato + " · " + pas.varighed + " min";
      artikel.appendChild(info);

      if (pas.ovelser.length > 0) {
        var tabel = document.createElement("table");
        var overskriftsraekke = document.createElement("tr");
        tilfoejTabelcelle(overskriftsraekke, "Øvelse", true);
        tilfoejTabelcelle(overskriftsraekke, "Sæt", true);
        tilfoejTabelcelle(overskriftsraekke, "Reps", true);
        tilfoejTabelcelle(overskriftsraekke, "Vægt", true);
        tabel.appendChild(overskriftsraekke);

        for (var j = 0; j < pas.ovelser.length; j++) {
          var ovelse = pas.ovelser[j];
          var raekke = document.createElement("tr");
          tilfoejTabelcelle(raekke, ovelse.navn, false);
          tilfoejTabelcelle(raekke, ovelse.saet, false);
          tilfoejTabelcelle(raekke, ovelse.reps, false);
          tilfoejTabelcelle(raekke, ovelse.vaegt + " kg", false);
          tabel.appendChild(raekke);
        }

        artikel.appendChild(tabel);
      }

      listeDiv.appendChild(artikel);
      antal = antal + 1;
    }
  }

  if (antal === 0) {
    var tomBesked = document.createElement("p");
    tomBesked.className = "tom";
    tomBesked.textContent = "Ingen træningspas for denne bruger endnu. Tilføj et i formularen.";
    listeDiv.appendChild(tomBesked);
  }

  antalTekst.textContent = "Viser " + antal + " træningspas";
}

// ---------- FUNKTION 3: gem nyt træningspas ----------
function gemPas() {
  var dato = document.getElementById("nyDato").value;
  var varighed = Number(document.getElementById("nyVarighed").value);
  var noter = document.getElementById("nyNoter").value;

  if (dato === "" || !Number.isFinite(varighed) || varighed <= 0) {
    fejlTekst.textContent = "Vælg en dato og en varighed over 0.";
    return;
  }
  if (noter === "") {
    noter = "Træningspas";
  }

  fejlTekst.textContent = "";
  pasListe.push({
    bruger: nyBruger.value,
    dato: dato,
    varighed: varighed,
    noter: noter,
    ovelser: valgteOvelser.slice()
  });

  valgteOvelser = [];
  visValgteOvelser();
  brugerValg.value = nyBruger.value;
  visPas();
}

// ---------- START ----------
document.getElementById("gemKnap").addEventListener("click", gemPas);
document.getElementById("tilfoejOvelseKnap").addEventListener("click", tilfoejOvelse);
brugerValg.addEventListener("change", visPas);

fyldBrugere();
fyldOvelser();
visValgteOvelser();
visPas();

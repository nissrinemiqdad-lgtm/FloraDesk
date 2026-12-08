import { chargerPlantes } from "./API.js";

let PLANTES = []
const erreurPlantes = document.querySelector("#erreur-plantes");
const chargementPlantes = document.querySelector("#chargement-plantes");

try {
    PLANTES = await chargerPlantes();
} catch (error) {
    console.error("Impossible de charger les plantes :", error);
    erreurPlantes.classList.remove("d-none");
} finally {
    chargementPlantes.classList.add("d-none");
}

let listePlantes = document.querySelector("#liste-plantes")
listePlantes.className = "d-flex flex-wrap gap-3 mt-3";

const Recherche = document.querySelector("#nom");
const Categorie = document.querySelector("#categorie");
const tri = document.querySelector("#Tri");

// L'affichage :

function AffichagePlantes() {
    listePlantes.innerHTML = "";
    let plantesAffichees = [...PLANTES];

    plantesAffichees = filtrerPlantes(plantesAffichees);
    plantesAffichees.forEach(plante => {
        const card = document.createElement('div')
        card.className = "card p-3 order-0 shadow-sm rounded-4 overflow-hidden flex-grow-1";
        card.style.width = "250px";

        const contenu = document.createElement("div");
        contenu.className = "card-body";

        const image = document.createElement("img")
        image.src = plante.image;
        image.className = "card-img-top";
        image.style.height = "180px";
        image.style.objectFit = "cover";

        const nom = document.createElement('h5')
        nom.textContent = plante.name
        nom.className = "card-title fw-bold text-success";

        const nomSientifique = document.createElement('p')
        nomSientifique.textContent = plante.scientificName;
        nomSientifique.className = "text-muted fst-italic small";

        const categorie = document.createElement("span")
        categorie.textContent = plante.category
        categorie.className = "badge text-bg-success mb-2 d-block";

        const quantité = document.createElement('span')
        quantité.textContent = "quantité : " + plante.quantity
        quantité.className = "d-block text-secondary";
        if (plante.quantity <= 5) {
            // console.log(plante.name, plante.quantity);

            const badge = document.createElement("span");
            badge.textContent = "Stock critique";
            badge.className = "badge bg-danger";

            contenu.appendChild(badge);
        }
        const exposition = document.createElement('span')
        exposition.textContent = "exposition : " + plante.exposition
        exposition.className = "d-block text-secondary";

        const prix = document.createElement('span')
        prix.textContent = "price : " + plante.price + " DH"
        prix.className = "fw-bold text-success fs-5 mt-2 d-block fw-bold";

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.className = "btn btn-danger mt-3 float-start";
        btnSupprimer.addEventListener("click", function () {
            Swal.fire({
                title: "Êtes-vous sûre ?",
                text: "Cette plante sera supprimée définitivement.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Oui, supprimer",
                cancelButtonText: "Annuler"
            }).then((result) => {
                if (result.isConfirmed) {
                    Supprimer(plante.id);
                }
            });
        });

        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";
        btnModifier.className = "btn btn-warning mt-3 float-end";
        btnModifier.addEventListener('click', () => modification(plante));

        contenu.append(nom, nomSientifique, categorie, quantité, exposition, prix, btnSupprimer, btnModifier);
        card.append(image, contenu);
        listePlantes.appendChild(card)
    });
}
AffichagePlantes();

// Tableau de bord :

const totalPlantes = document.querySelector("#total-plantes")
const quantitéTotal = document.querySelector("#total-quantité")
const valeurStock = document.querySelector("#valeur-stock")

// Le calcule des plantes :

function CalculetotalPlantes(plantes) {
    let totalPlante = plantes.filter(plante => plante.quantity > 0)
    return totalPlante.length
}

// Calcule de quantité :

function calculeTotaleQuantité(plantes) {
    return plantes.reduce((totale, Plante) => totale + Plante.quantity, 0)
}

// Le calcule de stock :

function calculeValeurStock(plantes) {
    return plantes.reduce((totale, plante) => totale + (plante.quantity * plante.price), 0)
}

// Affichage dans tableau de bord  :

function tableauDeBord_statistique() {
    totalPlantes.textContent = CalculetotalPlantes(PLANTES);
    quantitéTotal.textContent = calculeTotaleQuantité(PLANTES);
    valeurStock.textContent = calculeValeurStock(PLANTES) + " DH"
}
tableauDeBord_statistique()


// les deux button (ajouer et enregistrer) :

const modalPlante = document.querySelector("#modal-plante");

const ajouterButton = document.querySelector('#btn-ajouter')
ajouterButton.addEventListener('click', ouvrirModal)

// L'ouverture du Modal :

function ouvrirModal() {
    const modal = new bootstrap.Modal(modalPlante);
    modal.show();
}

// La fermature du Modal :

function FermerModal() {
    const modal = bootstrap.Modal.getInstance(modalPlante);
    modal.hide();
}

// selection des élements de MODAL :

const nomPlante = document.querySelector("#nom-plante");
const categoriePlante = document.querySelector("#categorie-plante");
const expositionPlante = document.querySelector("#exposition-plante");
const quantitePlante = document.querySelector("#quantite-plante");
const prixPlante = document.querySelector("#prix-plante");
const imagePlante = document.querySelector("#image-plante");

const erreurNom = document.querySelector("#erreur-nom");
const erreurCategorie = document.querySelector("#erreur-categorie");
const erreurExposition = document.querySelector("#erreur-exposition");
const erreurQuantite = document.querySelector("#erreur-quantite");
const erreurPrix = document.querySelector("#erreur-prix");
const erreurImage = document.querySelector("#erreur-image");

// L'ajoute d'une card :

const formPlante = document.querySelector("#form-plante");


formPlante.addEventListener("submit", function (event) {
    event.preventDefault();
    let formulaireValide = true;

    const nom = nomPlante.value.trim()
    const categorie = categoriePlante.value;
    const exposition = expositionPlante.value;
    const quantite = Number(quantitePlante.value);
    const prix = Number(prixPlante.value);
    const image = imagePlante.value.trim()

    erreurNom.textContent = "";
    erreurCategorie.textContent = "";
    erreurExposition.textContent = "";
    erreurQuantite.textContent = "";
    erreurPrix.textContent = "";
    erreurImage.textContent = "";

    const regexNom = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (!regexNom.test(nom)) {
        erreurNom.textContent = "Veuillez saisir un nom valide.";
        formulaireValide = false;
    }

    if (categorie === "") {
        erreurCategorie.textContent = "Veuillez choisir une catégorie.";
        formulaireValide = false;
    }

    if (exposition === "") {
        erreurExposition.textContent = "Veuillez choisir une exposition.";
        formulaireValide = false;
    }

    const regexQuantite = /^\d+$/;

    if (!regexQuantite.test(quantite.toString())) {
        erreurQuantite.textContent = "La quantité doit être un nombre entier positif ou égal à zéro.";
        formulaireValide = false;
    }

    const regexPrix = /^\d+(\.\d+)?$/;

    if (!regexPrix.test(prix.toString()) || prix <= 0) {
        erreurPrix.textContent = "Le prix doit être un nombre strictement positif.";
        formulaireValide = false;
    }

    if (image !== "" && !/^https?:\/\/.+/.test(image)) {
        erreurImage.textContent = "Veuillez saisir une URL d'image valide.";
        formulaireValide = false;
    }
    if (!formulaireValide) {
        return;
    }

    if(planteAModifier !==  null){
        const index = PLANTES.findIndex(p => p.id === planteAModifier.id);
        PLANTES[index] = {
            ...planteAModifier,
            category: categorie,
            quantity: quantite,
            price: prix
        };
    }
    else{
        const nouvellePlante = {
            id: crypto.randomUUID(),
            name: nom,
            category: categorie,
            exposition: exposition,
            quantity: quantite,
            price: prix,
            image: image
        };

        PLANTES.push(nouvellePlante);
    }
    planteAModifier = null;

    AffichagePlantes();
    formPlante.reset();
    FermerModal()
    tableauDeBord_statistique()
});

// La suppression :

function Supprimer(id) {
    PLANTES = PLANTES.filter(plante => plante.id !== id);
    AffichagePlantes();
    tableauDeBord_statistique()
}

// Recherche et Filtrage : 

function filtrerPlantes(plantes) {
    const recherche = Recherche.value.toLowerCase().trim();
    const choixTri = tri.value;

    plantes = plantes.filter(plante =>
        (plante.name.toLowerCase().includes(recherche) ||
            plante.scientificName.toLowerCase().includes(recherche)) &&
        (Categorie.value === "" || plante.category === Categorie.value)
    );
    if (choixTri === "nom-croissant") {
        plantes.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (choixTri === "nom-décroissant") {
        plantes.sort((a, b) => b.name.localeCompare(a.name));
    }
    if (choixTri === "stock-croissant") {
        plantes.sort((a, b) => a.quantity - b.quantity);
    } else if (choixTri === "stock-décroissant") {
        plantes.sort((a, b) => b.quantity - a.quantity);
    }
    else if (choixTri === "prix-croissant") {
        plantes.sort((a, b) => a.price - b.price);
    } else if (choixTri === "prix-décroissant") {
        plantes.sort((a, b) => b.price - a.price);
    }
    return plantes;
}

Recherche.addEventListener("input", AffichagePlantes);
Categorie.addEventListener("change", AffichagePlantes);
tri.addEventListener("change", AffichagePlantes);

let planteAModifier = null;

function modification(plante) {
    nomPlante.value = plante.name;
    categoriePlante.value = plante.category;
    expositionPlante.value = plante.exposition;
    quantitePlante.value = plante.quantity;
    prixPlante.value = plante.price;
    imagePlante.value = plante.image;

    planteAModifier = plante;
    ouvrirModal()
}







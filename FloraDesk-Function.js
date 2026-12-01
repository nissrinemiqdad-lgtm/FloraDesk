import { chargerPlantes } from "./API.js";


let Plantes = await chargerPlantes();

const ListePlantes = document.querySelector("#liste-plantes")
ListePlantes.className = "d-flex flex-wrap gap-3 mt-3";

// L'affichage :

function AffichagePlantes(plantes) {
    plantes.forEach(plante => {
        const Card = document.createElement('div')
        Card.className = "card p-3 order-0 shadow-sm rounded-4 overflow-hidden flex-grow-1";
        Card.style.width = "250px";

        const contenu = document.createElement("div");
        contenu.className = "card-body";

        const image = document.createElement("img")
        image.src = plante.image;
        image.className = "card-img-top";
        image.style.height = "180px";
        image.style.objectFit = "cover";

        const Nom = document.createElement('h5')
        Nom.textContent = plante.name
        Nom.className = "card-title fw-bold text-success";

        const NomSientifique = document.createElement('p')
        NomSientifique.textContent = plante.scientificName;
        NomSientifique.className = "text-muted fst-italic small";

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
        btnSupprimer.className = "btn btn-danger mt-3";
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


        contenu.append(Nom, NomSientifique, categorie, quantité, exposition, prix, btnSupprimer);
        Card.append(image, contenu);
        ListePlantes.appendChild(Card)
    });
}
AffichagePlantes(Plantes);

// Tableau de bord :

const totalPlantes = document.querySelector("#total-plantes")
const quantitéTotal = document.querySelector("#total-quantité")
const ValeurStock = document.querySelector("#valeur-stock")

// Le calcule des plantes :

function CalculetotalPlantes(plantes) {
    return plantes.length;
}

// Calcule de quantité :

function calculeTotaleQuantité(plantes) {
    return plantes.reduce((totale, Plante) => totale + Plante.quantity, 0)
}

// Le calcule de stock :

function calculeValeurStock(plantes) {
    return plantes.reduce((totale, plante) => totale + (plante.quantity * plante.price), 0)
}

// Affichage dans les cases :

totalPlantes.textContent = CalculetotalPlantes(Plantes);
quantitéTotal.textContent = calculeTotaleQuantité(Plantes);
ValeurStock.textContent = calculeValeurStock(Plantes) + " DH"

// les deux button (ajouer et enregistrer) :

const ModalPlante = document.querySelector("#modal-plante");

const ajouterButton = document.querySelector('#btn-ajouter')
ajouterButton.addEventListener('click', ouvrirModal)

const enregister = document.querySelector('#enregister')
enregister.addEventListener('click', FermerModal)

// L'ouverture du Modal :

function ouvrirModal() {
    const modal = new bootstrap.Modal(ModalPlante);
    modal.show();
}

// La fermature du Modal :

function FermerModal() {
    const modal = bootstrap.Modal.getInstance(ModalPlante);
    modal.hide();
}

// L'ajoute d'une card :

const FormPlante = document.querySelector("#form-plante");

FormPlante.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.querySelector("#nom-plante").value;
    const categorie = document.querySelector("#categorie-plante").value;
    const exposition = document.querySelector("#exposition-plante").value;
    const quantite = Number(document.querySelector("#quantite-plante").value);
    const prix = Number(document.querySelector("#prix-plante").value);
    const image = document.querySelector("#image-plante").value;
    console.log(nom, categorie, exposition, quantite, prix, image);

    const regexNom = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    if (!regexNom.test(nom)) {

        Swal.fire({
            icon: "error",
            title: "Nom invalide",
            text: "Veuillez saisir un nom valide."
        });
        return;
    }

    if (categorie === "") {
        Swal.fire({
            icon: "error",
            title: "Catégorie manquante",
            text: "Veuillez choisir une catégorie."
        });
        return;
    }

    if (exposition === "") {
        Swal.fire({
            icon: "error",
            title: "Exposition manquante",
            text: "Veuillez choisir une exposition."
        });
        return;
    }

    const regexQuantite = /^\d+$/;

    if (!regexQuantite.test(quantite.toString())) {
        Swal.fire({
            icon: "error",
            title: "Quantité invalide",
            text: "La quantité doit être un nombre entier positif ou égal à zéro."
        });
        return;
    }

    const regexPrix = /^\d+(\.\d+)?$/;

    if (!regexPrix.test(prix.toString()) || prix <= 0) {
        Swal.fire({
            icon: "error",
            title: "Prix invalide",
            text: "Le prix doit être un nombre strictement positif."
        });
        return;
    }

    if (image !== "" && !/^https?:\/\/.+/.test(image)) {
        Swal.fire({
            icon: "error",
            title: "URL invalide",
            text: "Veuillez saisir une URL d'image valide."
        });
        return;
    }

    const nouvellePlante = {
        id: crypto.randomUUID(),
        name: nom,
        category: categorie,
        exposition: exposition,
        quantity: quantite,
        price: prix,
        image: image
    };

    Plantes.push(nouvellePlante);
    ListePlantes.innerHTML = "";
    AffichagePlantes(Plantes);

    FormPlante.reset();

    totalPlantes.textContent = CalculetotalPlantes(Plantes);
    quantitéTotal.textContent = calculeTotaleQuantité(Plantes);
    ValeurStock.textContent = calculeValeurStock(Plantes) + " DH";
});


// La suppression :

function Supprimer(id) {
    Plantes = Plantes.filter(plante => plante.id !== id);
    ListePlantes.innerHTML = "";
    AffichagePlantes(Plantes);
    totalPlantes.textContent = CalculetotalPlantes(Plantes);

    quantitéTotal.textContent = calculeTotaleQuantité(Plantes);

    ValeurStock.textContent = calculeValeurStock(Plantes) + " DH";
}

// Recherche et Filtrage : 
const Recherche = document.querySelector("#nom");

const Categorie = document.querySelector("#categorie");


function filtrerPlantes() {
    const recherche = Recherche.value.toLowerCase().trim();

    const plantesFiltrees = Plantes.filter(plante =>
        (plante.name.toLowerCase().includes(recherche) ||
            plante.scientificName.toLowerCase().includes(recherche)) &&
        (Categorie.value === "" || plante.category === Categorie.value)
    );

    ListePlantes.innerHTML = "";
    AffichagePlantes(plantesFiltrees);
}

Recherche.addEventListener("input", function () {
    filtrerPlantes();
});

Categorie.addEventListener("change", function () {
    filtrerPlantes();
});

// Tri des plantes : 

const Tri = document.querySelector("#Tri");
Tri.addEventListener("change", () => {
    const choixTri = Tri.value;
    if (choixTri === "stock-croissant") {
        Plantes.sort((a, b) => a.quantity - b.quantity);
    } else if (choixTri === "stock-décroissant") {
        Plantes.sort((a, b) => b.quantity - a.quantity);

    }
    else if (choixTri === "prix-croissant") {
        Plantes.sort((a, b) => a.price - b.price);
    } else if (choixTri === "prix-décroissant") {
        Plantes.sort((a, b) => b.price - a.price);
    }
    ListePlantes.innerHTML = "";
    AffichagePlantes(Plantes);
})




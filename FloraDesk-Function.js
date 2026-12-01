import { chargerPlantes } from "./API.js";


const Plantes = await chargerPlantes();

const ListePlantes = document.querySelector("#liste-plantes")
ListePlantes.className = "d-flex flex-wrap gap-3 mt-3";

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
            console.log(plante.name, plante.quantity);

            const badge = document.createElement("span");
            badge.textContent = "Stock critique";
            badge.className = "badge bg-danger";

            contenu.appendChild(badge);
        }

        const exposition = document.createElement('span')
        exposition.textContent = "exposition : " + plante.exposition
        exposition.className = "d-block text-secondary";

        const prix = document.createElement('span')
        prix.textContent = "price : " + plante.price + "DH"
        prix.className = "fw-bold text-success fs-5 mt-2 d-block fw-bold";


        contenu.append(Nom, NomSientifique, categorie, quantité, exposition, prix);
        Card.append(image, contenu);
        ListePlantes.appendChild(Card)
    });
}
AffichagePlantes(Plantes);

const totalPlantes = document.querySelector("#total-plantes")
const quantitéTotal = document.querySelector("#total-quantité")
const ValeurStock = document.querySelector("#valeur-stock")


totalPlantes.textContent = CalculetotalPlantes(Plantes);
quantitéTotal.textContent = calculeTotaleQuantité(Plantes);
ValeurStock.textContent = calculeValeurStock(Plantes)

function CalculetotalPlantes(plantes) {
    return plantes.length;
}

function calculeTotaleQuantité(plantes) {
    return plantes.reduce((totale, Plante) => totale + Plante.quantity, 0)
}

function calculeValeurStock(plantes) {
    return plantes.reduce((totale, plante) => totale + (plante.quantity * plante.price), 0)
}

const FormPlante = document.querySelector("#form-plante");
const ModalPlante = document.querySelector("#modal-plante");


const ajouterButton = document.querySelector('#btn-ajouter')
ajouterButton.addEventListener('click' , ouvrirModal)

const enregister = document.querySelector('#enregister')
enregister.addEventListener('click' , FermerModal )


function ouvrirModal() {
    const modal = new bootstrap.Modal(ModalPlante);
    modal.show();
}

function FermerModal(){
    const modal = bootstrap.Modal.getInstance(ModalPlante);
  modal.hide();
}
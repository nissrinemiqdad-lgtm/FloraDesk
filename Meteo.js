import { villesMaroc } from "./villeMaroc.js";

const villeMeteo = document.querySelector("#ville-meteo");
const chargementMeteo = document.querySelector("#chargement-meteo");
const erreurMeteo = document.querySelector("#erreur-meteo");

const temperature = document.querySelector('#temperature')
const vent = document.querySelector('#vent')
const precipitation = document.querySelector('#precipitations')
const conseil = document.querySelector('#conseil-meteo')
const ConsulteMeteo = document.querySelector("#btn-meteo");

villesMaroc.forEach(ville => {
    const option = document.createElement("option");

    option.value = ville.id;
    option.textContent = ville.name;

    villeMeteo.appendChild(option);
});

async function fetchVille(ville) {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max,temperature_2m_max&timezone=auto&forecast_days=1`)
        if (!response.ok) {
            throw new Error("erreur lors du chargement");
        }

        return response.json()
    }
    catch (error) {
        console.log("Erreur : ", error)
        throw error
    }
}

function donnerConseil(data) {
    const pluie = data.daily.precipitation_probability_max[0];
    const temperature = data.current.temperature_2m;
    const vent = data.current.wind_speed_10m;

    if (pluie >= 60) {
        return "Risque de pluie élevé : évitez l'arrosage.";
    } else if (temperature >= 35) {
        return "Forte chaleur : surveillez l'arrosage des plantes.";
    } else if (vent >= 40) {
        return "Vent fort : protégez les plantes fragiles.";
    } else {
        return "Conditions météo favorables : continuez l'entretien habituel.";
    }
}

let meteoville = null
ConsulteMeteo.addEventListener("click", async (e) => {
    
    let id = villeMeteo.value
    meteoville = villesMaroc.find(ville => ville.id == id);
     chargementMeteo.classList.remove("d-none");
     erreurMeteo.classList.add("d-none");
     
    try{
    let data = await fetchVille(meteoville)
    console.log(data);

    temperature.textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m}`;
    vent.textContent = `${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`;
    precipitation.textContent = `${data.current.precipitation} ${data.current_units.precipitation}`;
    conseil.textContent = donnerConseil(data);
    }catch (error) {
        console.error("Erreur météo :", error);

        erreurMeteo.classList.remove("d-none");
    }
    finally {
        
        chargementMeteo.classList.add("d-none");
    }
})





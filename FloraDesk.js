
let Plantes = [];

async function chargerPlantes(){
    try{
    const response = await fetch("plantes.json")
    const data = await response.json()
    
    // console.log(data);

    Plantes = data.plants
    console.log(Plantes);
    }
    catch(error){
        console.error("erreur lors du chargement des plantes" , error);
        
    }
}
chargerPlantes()
let Plantes = [];114

export async function chargerPlantes(){
    try{
    const response = await fetch("plantes.json")
    if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

    const data = await response.json()

    Plantes = data.plants
    return Plantes;
    }
    catch(error){
        console.error("erreur lors du chargement des plantes" , error);
        throw error
        
    }
}


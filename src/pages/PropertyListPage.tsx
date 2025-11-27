import { useFetch } from "../hooks/useFetch"
import Card from "../components/Card"
import { useState } from "react";
import Autocomplete from "../components/Autocomplete";

export default function PropertyListPage () {
    const [search, setSearch] = useState("")
    const [ville, setVille] = useState("")
    const { data, loading, errors } = useFetch(
        "http://192.168.41.56/TEMP/biens/index.json"
    );

    if (loading) {
        return <div>Chargement...</div>;
    }

    // Si il y a des erreurs lors de la récupération des données
    if (errors) {
      return <div>Erreur de chargement : {errors}</div>;
    }

    const properties =  data.filter((property) => {
    // Filtrage par recherche de titre
        const isTitleMatch = property.title
        .toLowerCase()
        .includes(search.toLowerCase());

        const isVilleMatch = property.city
        .toLowerCase()
        .includes(ville.toLowerCase());
        
        return isTitleMatch && isVilleMatch;
    });

    const villes = [
        "Paris",
        "Lyon",
        "Marseille",
        "Toulouse",
        "Nice",
        "Nantes",
        "Montpellier"
    ];
    
    return (
        <>
        <div className="container">
            <div className="form-row mb-1 bg-white p-3 border rounded mb-3">
                <div className="">
                    <label className="form-label">Titre du bien </label>
                    <input className="form-control" type="text" value={search} onChange={(e) => setSearch(e.target.value)}/>
                </div> 
                
                <Autocomplete list={villes} onSelect={(city) => setVille(city)}/>
                
                
            </div>
            <div className="d-flex justify-content-evenly flex-wrap">
                {properties.map((property) => <Card  key={property.id}  property={property} source="liste" />)}
            </div>
            
        </div>
        </>
      
    );
}
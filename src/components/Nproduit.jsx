import produits from "../data/produits.json";

export default function Nproduit() {
    return(
        <ul>
            {produits.map((produit) =>(
                <li key={produit.id}>{produit.nom}</li>
            ))}

            
        </ul>
    );

}
// Déclarer un prix unitaire et une quantité
let prixUnitaire = 5000;
let quantite = 3;

// Calculer le total et ajouter une taxe de 10%
let total = prixUnitaire * quantite;
let taxe = 0.10 * total;
let totalT = taxe + total;

// Afficher le résultat avec deux décimales
console.log(`Prix unitaire : ${prixUnitaire.toFixed(2)} Gourdes`);
console.log(`Quantité : ${quantite}`);
console.log(`Total : ${total.toFixed(2)} Gourdes`);
console.log(`Taxe : ${taxe.toFixed(2)} Gourdes`);
console.log(`TotalT : ${totalT.toFixed(2)} Gourdes`);

// Indiquer true ou false si le total dépasse 1000 Gourdes
let depasse1000 = totalT > 1000;

console.log(`Le total dépasse 1000 Gourdes : ${depasse1000}`);
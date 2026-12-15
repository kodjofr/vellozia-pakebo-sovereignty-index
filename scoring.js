// Logique de calcul, indépendante des composants d'affichage.

/**
 * Détermine le verdict (tag, tonalité, texte) pour une dimension notée.
 * <= 2 : point faible -> renvoie aussi la clause contractuelle associée
 * == 3 : à surveiller
 * >= 4 : conforme
 */
export function verdictFor(dim, rating) {
  if (rating <= 2) {
    return { tag: "Point faible", tone: "weak", text: `${dim.weak} → ${dim.clause}` };
  }
  if (rating === 3) {
    return { tag: "À surveiller", tone: "medium", text: dim.medium };
  }
  return { tag: "Conforme", tone: "strong", text: dim.strong };
}

/**
 * Calcule l'Indice de Souveraineté (0-100) à partir des notes (1-5) et des
 * poids (%) par dimension. Normalise automatiquement même si la somme des
 * poids n'est pas exactement 100.
 */
export function computeScore(dimensions, weights, ratings) {
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  if (totalWeight <= 0) return 0;

  const weighted = dimensions.reduce((sum, dim) => {
    const rating = ratings[dim.id];
    const normalizedRating = ((rating - 1) / 4) * 100; // 1 -> 0, 5 -> 100
    return sum + (weights[dim.id] / totalWeight) * normalizedRating;
  }, 0);

  return Math.round(weighted);
}

export function scoreQualifier(score) {
  if (score >= 70) return "Souveraineté forte — dépendance résiduelle limitée";
  if (score >= 40) return "Souveraineté partielle — plusieurs points à négocier";
  return "Souveraineté faible — dépendance forte au fournisseur";
}


// TODO : revoir la logique de scoring
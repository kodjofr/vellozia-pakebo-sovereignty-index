// Pondération contextuelle selon la sensibilité des données (Beyond Cost, section "Pondération contextuelle")
export const PRESETS = {
  haute: {
    label: "Haute sensibilité",
    sub: "Fiscalité, douanes, identité, santé",
    weights: { portabilite: 15, hebergement: 25, competences: 25, maturite: 10, reversibilite: 15, cout: 10 },
  },
  moderee: {
    label: "Sensibilité modérée",
    sub: "RH, finances publiques, données nominatives",
    weights: { portabilite: 15, hebergement: 15, competences: 15, maturite: 10, reversibilite: 15, cout: 30 },
  },
  standard: {
    label: "Non critique",
    sub: "Gestion interne",
    weights: { portabilite: 10, hebergement: 10, competences: 10, maturite: 10, reversibilite: 10, cout: 50 },
  },
};

// Les six dimensions du framework "Beyond Cost" (Venus)
export const DIMENSIONS = [
  {
    id: "portabilite",
    name: "Portabilité des données",
    desc: "Capacité à extraire et réutiliser les données hors du système : formats ouverts vs propriétaires, API d'export documentée.",
    weak: "Formats fermés ou API d'export absente/non documentée.",
    medium: "Export possible mais partiel, non testé en conditions réelles, ou soumis à des frais non précisés.",
    strong: "Export intégral en formats ouverts, testé et validé en environnement réel.",
    clause:
      "Clause de portabilité : export intégral sous 30 jours calendaires, en format ouvert (Parquet, CSV, SQL standard), métadonnées incluses, sans coût additionnel non prévu au marché.",
  },
  {
    id: "hebergement",
    name: "Indépendance d'hébergement",
    desc: "Exposition à une juridiction ou à un fournisseur cloud unique ; conformité aux lois locales de résidence des données.",
    weak: "Hébergement imposé chez un fournisseur unique, hors juridiction nationale, sans alternative documentée.",
    medium: "Hébergement régional envisageable mais non contractualisé, ou clause de résidence incomplète.",
    strong: "Hébergement local ou régional vérifié, aligné sur le niveau de sensibilité des données traitées.",
    clause:
      "Clause de résidence : hébergement exclusif sur le territoire national ou régional CEDEAO, sans transfert vers un pays tiers sans accord écrit préalable. Pour les données critiques, exiger un déploiement on-premise.",
  },
  {
    id: "competences",
    name: "Transfert de compétences",
    desc: "Capacité de l'équipe locale à opérer et faire évoluer le système sans le fournisseur.",
    weak: "Aucune documentation en français, aucune formation prévue, système opérable uniquement par le prestataire.",
    medium: "Documentation partielle ou formation limitée, sans certification ni test d'autonomie.",
    strong: "Documentation complète en français, formation certifiante, équipe capable de redémarrer le système sans support.",
    clause:
      "Clause de transfert de compétences : documentation technique complète en français (exploitation, sauvegarde, restauration) et formation certifiante d'au moins X jours pour N agents désignés.",
  },
  {
    id: "maturite",
    name: "Maturité et gouvernance open-source",
    desc: "Pérennité du projet indépendamment d'un seul acteur commercial, le cas échéant.",
    weak: "Composant propriétaire à alternative unique, ou projet open-source capté par un seul fournisseur commercial.",
    medium: "Composant open-source viable mais communauté restreinte ou gouvernance peu documentée.",
    strong: "Composant à gouvernance non captée, communauté active, licence permissive.",
    clause:
      "Exiger dans l'offre une pile construite sur des briques dont la gouvernance n'est pas captée par un seul fournisseur (communauté active, licence permissive), plutôt qu'un moteur propriétaire sans alternative.",
  },
  {
    id: "reversibilite",
    name: "Coût de réversibilité",
    desc: "Coût estimé pour changer de solution dans le futur.",
    weak: "Aucune clause de réversibilité ; coût de migration non estimé.",
    medium: "Réversibilité mentionnée mais sans délai ferme ni chiffrage.",
    strong: "Clause de réversibilité chiffrée, avec délai contractuel et absence de frais de sortie cachés.",
    clause:
      "Clause de réversibilité chiffrée : période de réversibilité de 90 jours minimum à la résiliation, système opérationnel pour permettre la migration, sans dégradation de service ni frais de sortie non prévus.",
  },
  {
    id: "cout",
    name: "Coût total réel",
    desc: "TCO financier classique sur 5 ans : licence, infrastructure, maintenance, support.",
    weak: "TCO non actualisé sur 5 ans, ou coûts cachés identifiés (support, montée en charge, add-ons).",
    medium: "TCO documenté mais non mis en regard du coût de réversibilité (dimension 5).",
    strong: "TCO actualisé sur 5 ans, cohérent avec le coût de réversibilité estimé.",
    clause:
      "Pas de clause type ici : exiger un TCO actualisé sur 5 ans dans l'offre, et le confronter systématiquement au coût de réversibilité (dimension 5) avant décision.",
  },
];

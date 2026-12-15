import React, { useState, useMemo } from "react";
import { DIMENSIONS } from "../data/dimensions";
import { PRESETS } from "../data/presets";
import { computeScore } from "../utils/scoring";
import PresetSelector from "./PresetSelector";
import ScoreSummary from "./ScoreSummary";
import DimensionCard from "./DimensionCard";
import "./IndiceSouverainete.css";

export default function IndiceSouverainete() {
  const [presetKey, setPresetKey] = useState("haute");
  const [weights, setWeights] = useState({ ...PRESETS.haute.weights });
  const [ratings, setRatings] = useState(
    Object.fromEntries(DIMENSIONS.map((d) => [d.id, 3]))
  );

  function applyPreset(key) {
    setPresetKey(key);
    setWeights({ ...PRESETS[key].weights });
  }

  function setWeight(id, value) {
    const num = Number.isNaN(parseInt(value, 10)) ? 0 : parseInt(value, 10);
    setWeights((w) => ({ ...w, [id]: num }));
  }

  function setRating(id, value) {
    setRatings((r) => ({ ...r, [id]: value }));
  }

  const totalWeight = useMemo(
    () => Object.values(weights).reduce((a, b) => a + b, 0),
    [weights]
  );

  const score = useMemo(
    () => computeScore(DIMENSIONS, weights, ratings),
    [weights, ratings]
  );

  return (
    <div className="is-wrap">
      <header className="is-header">
        <div className="is-kicker">Venus — Beyond Cost</div>
        <h1 className="is-h1">Indice de Souveraineté</h1>
        <p className="is-subtitle">
          Notez une offre ou un système existant sur les six dimensions du framework, ajustez la
          pondération selon la sensibilité des données, et obtenez un diagnostic actionnable.
        </p>
      </header>

      <section className="is-section">
        <h2 className="is-h2">1 — Contexte de sensibilité</h2>
        <PresetSelector activeKey={presetKey} onSelect={applyPreset} />
      </section>

      <section className="is-section">
        <h2 className="is-h2">2 — Score global</h2>
        <ScoreSummary score={score} totalWeight={totalWeight} />
      </section>

      <section className="is-section">
        <h2 className="is-h2">3 — Notation par dimension</h2>
        {DIMENSIONS.map((dim, i) => (
          <DimensionCard
            key={dim.id}
            index={i}
            dim={dim}
            rating={ratings[dim.id]}
            weight={weights[dim.id]}
            onRatingChange={setRating}
            onWeightChange={setWeight}
          />
        ))}
      </section>

      <footer className="is-footer">
        Méthodologie : grille à six dimensions, Beyond Cost — A Sovereignty-First Framework for
        Public-Sector Data Infrastructure Procurement in West Africa. À utiliser en complément,
        jamais en remplacement, de l'évaluation technique et financière classique.
      </footer>
    </div>
  );
}

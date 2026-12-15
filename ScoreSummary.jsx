import React from "react";
import { scoreQualifier } from "../utils/scoring";

export default function ScoreSummary({ score, totalWeight }) {
  return (
    <div>
      <div className="is-score-num">
        {score}
        <span className="is-score-of100">/100</span>
      </div>
      <div className="is-score-label">{scoreQualifier(score)}</div>
      {Math.round(totalWeight) !== 100 && (
        <div className="is-weight-warning">
          Somme des poids : {totalWeight}% (le score est normalisé automatiquement, mais visez
          100% pour une lecture directe).
        </div>
      )}
    </div>
  );
}

import React from "react";
import { verdictFor } from "../utils/scoring";

export default function DimensionCard({ index, dim, rating, weight, onRatingChange, onWeightChange }) {
  const v = verdictFor(dim, rating);

  return (
    <div className="is-dim-row">
      <div className="is-dim-name">
        <span className="is-dim-num">{String(index + 1).padStart(2, "0")}</span>
        {dim.name}
      </div>
      <div className="is-dim-desc">{dim.desc}</div>

      <div className="is-controls-row">
        <div className="is-rating-control">
          <label className="is-small-label">Note (1–5)</label>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={rating}
            onChange={(e) => onRatingChange(dim.id, parseInt(e.target.value, 10))}
            className="is-range"
          />
          <span className="is-rating-value">{rating}</span>
        </div>
        <div className="is-weight-control">
          <label className="is-small-label">Poids</label>
          <input
            type="number"
            min="0"
            max="100"
            step="1"
            value={weight}
            onChange={(e) => onWeightChange(dim.id, e.target.value)}
            className="is-weight-input"
          />
          <span>%</span>
        </div>
      </div>

      <div className={`is-verdict ${v.tone}`}>
        <span className="is-verdict-tag">{v.tag}</span>
        {v.text}
      </div>
    </div>
  );
}

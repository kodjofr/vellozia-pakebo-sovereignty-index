import React from "react";
import { PRESETS } from "../data/presets";

export default function PresetSelector({ activeKey, onSelect }) {
  return (
    <div className="is-preset-grid">
      {Object.entries(PRESETS).map(([key, p]) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`is-preset-btn${activeKey === key ? " active" : ""}`}
        >
          <div className="is-preset-name">{p.label}</div>
          <div className="is-preset-sub">{p.sub}</div>
        </button>
      ))}
    </div>
  );
}
